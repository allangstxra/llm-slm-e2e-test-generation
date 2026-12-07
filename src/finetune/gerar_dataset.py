"""Builds the fine-tuning dataset (chat format) from the scenarios in cenarios.py.

Stages (each one cached in finetune/data/, rerun only what is missing):
  1. validar    - renders each scenario plan to Cypress and runs it on saucedemo.com;
                  only passing scenarios are used
  2. requisitos - GPT-4.1 writes requirement texts (RF and HU, in Portuguese) per scenario
  3. montar     - for each requirement, retrieves the context with the v2 retriever over the
                  training knowledge base and writes the same messages used at inference
                  (zero-shot prompt v3: test data retrieved for the requirement + REGRA_DADOS),
                  with targets for both modes (code and JSON plan)

Usage:
    python -m src.finetune.gerar_dataset            # all stages
    python -m src.finetune.gerar_dataset --estrito  # drop scenarios tagged proximo=True
"""
import argparse
import json
import os
import random
import subprocess
import warnings

from langchain_openai import ChatOpenAI

from src.database import _abrir_colecao, buscar_telas_v2, com_telas_anteriores, inicializar_banco_v2
from src.estruturado import renderizar
from src.finetune.cenarios import CENARIOS, TELAS_TREINO
from src.knowledge_base import BASE_URL
from src.prompts import formatar_contexto, montar_mensagens, resposta_exemplo

warnings.filterwarnings("ignore", category=UserWarning)

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DADOS = os.path.join(RAIZ, "finetune", "data")
COLECAO = "saucedemo_treino"
VARIANTES_POR_FORMATO = 2   # x2 formats (RF, HU) = 4 requirements per scenario
CENARIOS_VALIDACAO = {"ordenar_hilo", "detalhes_sauce-labs-onesie", "erro_cep", "menu_todos_itens",
                      "carrinho_sauce-labs-fleece-jacket"}


def validar_cenarios() -> dict[str, dict]:
    """Stage 1. Returns {scenario id: Cypress result}; cached in cenarios_validados.json."""
    destino = os.path.join(DADOS, "cenarios_validados.json")
    if os.path.exists(destino):
        return json.load(open(destino))
    pasta = os.path.join(DADOS, "ouro")
    os.makedirs(pasta, exist_ok=True)
    caminhos = {}
    for c in CENARIOS:
        caminho = os.path.join(pasta, f"{c['id']}.cy.js")
        with open(caminho, "w", encoding="utf-8") as f:
            f.write(renderizar(c["plano"], BASE_URL) + "\n")
        caminhos[c["id"]] = caminho
    saida = os.path.join(DADOS, "_cypress.json")
    env = {k: v for k, v in os.environ.items() if k != "ELECTRON_RUN_AS_NODE"}
    print(f"Running {len(caminhos)} gold specs on Cypress...")
    subprocess.run(["node", "executar.js", saida, *caminhos.values()], cwd=os.path.join(RAIZ, "e2e"),
                   env=env, capture_output=True, timeout=3600)
    res = json.load(open(saida))
    resultado = {cid: res.get(p, {"passou": 0, "testes": 0, "erro": "not run"}) for cid, p in caminhos.items()}
    json.dump(resultado, open(destino, "w"), indent=1, ensure_ascii=False)
    return resultado


PROMPT_REQUISITOS = """Você escreve requisitos de software em português do Brasil para a loja de demonstração SauceDemo.
Dado um cenário de teste, escreva {n} requisitos no formato {formato}, cada um descrevendo o mesmo cenário com palavras diferentes.

Formato RF:
RF<n>: O sistema deverá <comportamento>.
CA<n>: <critério de aceitação verificável>.

Formato HU:
HU<n>: COMO UM <papel>, DESEJO <ação> PARA <benefício>.
CA<n>: <critério de aceitação verificável>.

Regras:
- Use números entre 6 e 60 (o mesmo número no requisito e no CA).
- Mantenha exatamente os textos entre aspas do cenário (mensagens, nomes de produtos, valores).
- Não cite seletores CSS, ids de elementos nem dados de teste que não estejam no cenário.
- Varie o vocabulário e o nível de detalhe entre as versões.

Responda em JSON: {{"requisitos": [{{"texto": "<requisito com CA>", "titulo": "<RF/HU><n>: <título curto>", "teste": "CA<n>: deve <resultado esperado>"}}]}}

Cenário: {semente}"""


def gerar_requisitos(ids_validos: list[str]) -> list[dict]:
    """Stage 2. One JSON line per requirement; scenarios already present are skipped."""
    destino = os.path.join(DADOS, "requisitos.jsonl")
    feitos = set()
    if os.path.exists(destino):
        feitos = {json.loads(l)["cenario"] for l in open(destino, encoding="utf-8")}
    llm = ChatOpenAI(model="gpt-4.1", temperature=1.0, model_kwargs={"response_format": {"type": "json_object"}})
    por_id = {c["id"]: c for c in CENARIOS}
    for cid in ids_validos:
        if cid in feitos:
            continue
        for formato in ("RF", "HU"):
            prompt = PROMPT_REQUISITOS.format(n=VARIANTES_POR_FORMATO, formato=formato, semente=por_id[cid]["semente"])
            reqs = json.loads(llm.invoke(prompt).content)["requisitos"][:VARIANTES_POR_FORMATO]
            with open(destino, "a", encoding="utf-8") as f:
                for r in reqs:
                    f.write(json.dumps({"cenario": cid, "formato": formato, **r}, ensure_ascii=False) + "\n")
        print(f"   requirements: {cid}")
    return [json.loads(l) for l in open(destino, encoding="utf-8")]


def contexto_para(requisito: str, plano: dict) -> tuple[list[dict], bool]:
    """Retrieved screens, plus any screen the gold plan needs that retrieval missed.
    Returns (screens, retrieval_was_complete)."""
    telas = buscar_telas_v2(requisito, colecao=COLECAO)
    necessarios = {p["selector"] for t in plano["tests"] for p in t["steps"] if "selector" in p}
    presentes = {e["seletor"] for t in telas for e in t["elementos"]}
    faltando = necessarios - presentes
    if not faltando:
        return telas, True
    selecionadas = {t["tela"]: t for t in telas}
    for t in TELAS_TREINO:
        if faltando & {e["seletor"] for e in t["elementos"]}:
            selecionadas.setdefault(t["tela"], t)
            faltando -= {e["seletor"] for e in t["elementos"]}
    return com_telas_anteriores(selecionadas, _abrir_colecao(COLECAO)), False


def montar(requisitos: list[dict], estrito: bool, seed: int = 42):
    """Stage 3. Writes train.jsonl / val.jsonl (split by scenario) and estatisticas.json."""
    por_id = {c["id"]: c for c in CENARIOS}
    treino, val, completos = [], [], 0
    for r in requisitos:
        cenario = por_id[r["cenario"]]
        if estrito and cenario["proximo"]:
            continue
        plano = json.loads(json.dumps(cenario["plano"]))
        plano["describe"] = r["titulo"]
        plano["tests"][0]["it"] = r["teste"]
        telas, completo = contexto_para(r["texto"], plano)
        completos += completo
        contexto = formatar_contexto(telas, r["texto"])
        for modo in ("livre", "estruturado"):
            prompt = montar_mensagens(modo, contexto, r["texto"], exemplos=False, dados_teste=True)
            exemplo = {"cenario": r["cenario"], "modo": modo, "messages": [
                *({"role": papel, "content": texto} for papel, texto in prompt),
                {"role": "assistant", "content": resposta_exemplo(modo, plano)},
            ]}
            (val if r["cenario"] in CENARIOS_VALIDACAO else treino).append(exemplo)

    random.Random(seed).shuffle(treino)
    sufixo = "_estrito" if estrito else ""
    for nome, dados in ((f"train{sufixo}", treino), (f"val{sufixo}", val)):
        with open(os.path.join(DADOS, f"{nome}.jsonl"), "w", encoding="utf-8") as f:
            for ex in dados:
                f.write(json.dumps(ex, ensure_ascii=False) + "\n")
    usados = len({(r["cenario"], r["texto"]) for r in requisitos if not (estrito and por_id[r["cenario"]]["proximo"])})
    stats = {"exemplos_treino": len(treino), "exemplos_val": len(val), "requisitos": usados,
             "cenarios": len({r["cenario"] for r in requisitos if not (estrito and por_id[r["cenario"]]["proximo"])}),
             "recuperacao_completa": f"{completos}/{usados}"}
    json.dump(stats, open(os.path.join(DADOS, f"estatisticas{sufixo}.json"), "w"), indent=1)
    print(stats)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--estrito", action="store_true", help="drop scenarios close to the experiment requirements")
    p.add_argument("--sem-reindexar", action="store_true", help="reuse the saucedemo_treino collection")
    a = p.parse_args()
    os.makedirs(DADOS, exist_ok=True)

    validacao = validar_cenarios()
    validos = [cid for cid, r in validacao.items() if r["testes"] > 0 and r["passou"] == r["testes"]]
    reprovados = sorted(set(validacao) - set(validos))
    print(f"Gold scenarios passing on Cypress: {len(validos)}/{len(validacao)}"
          + (f" (dropped: {', '.join(reprovados)})" if reprovados else ""))

    requisitos = [r for r in gerar_requisitos(validos) if r["cenario"] in validos]
    if not a.sem_reindexar:
        inicializar_banco_v2(TELAS_TREINO, colecao=COLECAO)
    montar(requisitos, a.estrito)
