"""Runs the v2/v3 experiment: 10 requirements x N executions x models x modes.

Specs go to specs_{versao}/{REQ}_{modelo}_{modo}_exec{n}.cy.js, one JSON line per run (context,
raw answer, errors, attempts, time) to results/{versao}_execucoes.jsonl and a summary row to the
"LangGraph_{versao}" sheet. Runs already in the JSONL are skipped, so it can be resumed.

v3 = v2 + test data per situation in the context + one repair driven by the Cypress run: after
each (model, mode) group, all its specs are copied to specs_v3_pre/ (v3 without the execution
repair, for the ablation), run on Cypress, and the failing ones get one repair
(graph_v2.reparar_por_execucao); log in results/v3_reparo_execucao.jsonl.

Usage:
    python -m src.main_v2 --modelos qwen qwen-coder gemma --modos livre estruturado
    python -m src.main_v2 --versao v3 --modelos openai qwen qwen-coder gemma
    python -m src.main_v2 --modelos qwen-ft qwen-coder-ft gemma-ft --sem-exemplos
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import warnings

import openpyxl

from src.database import inicializar_banco_v2
from src.graph_v2 import gerar, reparar_por_execucao
from src.knowledge_base import TELAS
from src.main import EXCEL_PATH, COL_DESCRICAO

warnings.filterwarnings("ignore", category=UserWarning)

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
HEADER = ["Requisito", "LLM", "Modo", "Nº da execução", "Tentativas", "Erros iniciais", "Erros finais",
          "Linhas", "Tempo (s)", "Spec"]


def requisitos_do_experimento() -> dict[str, str]:
    """{'RF1': description, ...} from the original LangGraph sheet."""
    wb = openpyxl.load_workbook(EXCEL_PATH, read_only=True)
    reqs = {}
    for row in wb["LangGraph"].iter_rows(min_row=2, values_only=True):
        desc = row[COL_DESCRICAO - 1]
        m = re.match(r"^((?:RF|HU)\d+)", (desc or "").strip())
        if m:
            reqs.setdefault(m.group(1), desc)
    return dict(sorted(reqs.items()))


def ler_jsonl(caminho: str) -> list[dict]:
    if not os.path.exists(caminho):
        return []
    with open(caminho, encoding="utf-8") as f:
        return [json.loads(l) for l in f]


def salvar_planilha(sheet: str, header: list, linha: list):
    wb = openpyxl.load_workbook(EXCEL_PATH)
    if sheet not in wb.sheetnames:
        wb.create_sheet(sheet).append(header)
    wb[sheet].append(linha)
    wb.save(EXCEL_PATH)


def rodar_cypress(specs: list[str]) -> dict:
    """{spec path: {testes, passou, falhou, erro}} (see e2e/executar.js)."""
    saida = os.path.join(RAIZ, "results", "_cypress_reparo.json")
    env = {k: v for k, v in os.environ.items() if k != "ELECTRON_RUN_AS_NODE"}
    subprocess.run(["node", "executar.js", saida, *specs], cwd=os.path.join(RAIZ, "e2e"),
                   env=env, capture_output=True, timeout=3600)
    res = json.load(open(saida))
    if "__erro__" in res:
        raise RuntimeError(f"Cypress failed: {res['__erro__']}")
    return res


def reparar_grupo(versao: str, modelo: str, modo: str, reqs: dict, exemplos: bool):
    """v3: Cypress run of the group's specs and one execution-driven repair of the failing ones."""
    log_reparo = os.path.join(RAIZ, "results", f"{versao}_reparo_execucao.jsonl")
    feitos = {r["spec"] for r in ler_jsonl(log_reparo)}
    registros = [r for r in ler_jsonl(os.path.join(RAIZ, "results", f"{versao}_execucoes.jsonl"))
                 if r["modelo"] == modelo and r["modo"] == modo and r["spec"] not in feitos]
    if not registros:
        return
    pasta_pre = os.path.join(RAIZ, f"specs_{versao}_pre")
    os.makedirs(pasta_pre, exist_ok=True)
    for r in registros:  # spec before the execution repair (ablation "v3 without execution")
        shutil.copy2(os.path.join(RAIZ, r["spec"]), pasta_pre)
    print(f"\n### Cypress run of {len(registros)} specs ({modelo}/{modo})...")
    res = rodar_cypress([os.path.join(RAIZ, r["spec"]) for r in registros])

    for r in registros:
        caminho = os.path.join(RAIZ, r["spec"])
        exec_ = res.get(caminho, {"testes": 0, "passou": 0, "falhou": 0, "erro": "no tests found"})
        passou = exec_["testes"] > 0 and exec_["falhou"] == 0 and exec_["passou"] == exec_["testes"]
        registro = {"spec": r["spec"], "requisito": r["requisito"], "modelo": modelo, "modo": modo,
                    "execucao": r["execucao"], "cypress_antes": exec_, "reparado": False}
        if not passou and r["resposta_bruta"]:
            erro = exec_["erro"] or "no test ran"
            print(f"=== repair {os.path.basename(caminho)}: {erro[:120]}")
            try:
                novo = reparar_por_execucao(reqs[r["requisito"]], modelo, modo, r["resposta_bruta"], erro,
                                            exemplos=exemplos, dados_teste=True)
                registro.update({"aceito": novo["aceito"], "erros_estaticos": novo["erros"],
                                 "tempo": round(novo["tempo"], 2), "resposta_bruta": novo["resposta_bruta"]})
                if novo["aceito"]:
                    with open(caminho, "w", encoding="utf-8") as f:
                        f.write(novo["script_cypress"] + "\n")
                    registro["reparado"] = True
                print(f"   {novo['tempo']:.1f}s | accepted: {novo['aceito']}")
            except Exception as e:  # server down, timeout... keep the original spec
                print(f"   ERROR: {e}")
                registro["erro"] = str(e)[:300]
        with open(log_reparo, "a", encoding="utf-8") as f:
            f.write(json.dumps(registro, ensure_ascii=False) + "\n")


def rodar(modelos, modos, execucoes, requisitos=None, max_reparos=1, exemplos=True, versao="v2"):
    reqs = requisitos_do_experimento()
    if requisitos:
        reqs = {k: v for k, v in reqs.items() if k in requisitos}
    log = os.path.join(RAIZ, "results", f"{versao}_execucoes.jsonl")
    pasta_specs = os.path.join(RAIZ, f"specs_{versao}")
    sheet = f"LangGraph_{versao}"
    dados_teste = versao == "v3"
    feitos = {(r["requisito"], r["modelo"], r["modo"], r["execucao"]) for r in ler_jsonl(log)}
    os.makedirs(pasta_specs, exist_ok=True)
    os.makedirs(os.path.dirname(log), exist_ok=True)

    for modelo in modelos:
        for modo in modos:
            for ex in range(1, execucoes + 1):
                for chave, desc in reqs.items():
                    if (chave, modelo, modo, ex) in feitos:
                        continue
                    nome = f"{chave}_{modelo}_{modo}_exec{ex}"
                    print(f"\n=== {nome}")
                    try:
                        r = gerar(desc, modelo, modo, max_reparos=max_reparos, exemplos=exemplos,
                                  dados_teste=dados_teste)
                    except Exception as e:  # server down, timeout... keep going, log the error
                        print(f"   ERROR: {e}")
                        r = {"script_cypress": f"// generation error: {e}", "erros": [str(e)[:300]],
                             "erros_iniciais": [str(e)[:300]], "tentativas": 0, "tempo": 0,
                             "contexto_rag": "", "resposta_bruta": ""}
                    caminho = os.path.join(pasta_specs, f"{nome}.cy.js")
                    with open(caminho, "w", encoding="utf-8") as f:
                        f.write(r["script_cypress"] + "\n")

                    registro = {
                        "requisito": chave, "modelo": modelo, "modo": modo, "execucao": ex,
                        "tentativas": r["tentativas"], "erros_iniciais": r.get("erros_iniciais", []),
                        "erros_finais": r["erros"], "tempo": round(r["tempo"], 2),
                        "spec": os.path.relpath(caminho, RAIZ), "contexto_rag": r["contexto_rag"],
                        "resposta_bruta": r["resposta_bruta"], "exemplos": exemplos,
                    }
                    with open(log, "a", encoding="utf-8") as f:
                        f.write(json.dumps(registro, ensure_ascii=False) + "\n")
                    salvar_planilha(sheet, HEADER, [chave, modelo, modo, ex, r["tentativas"],
                                     "\n".join(registro["erros_iniciais"]), "\n".join(r["erros"]),
                                     len(r["script_cypress"].splitlines()), registro["tempo"],
                                     registro["spec"]])
                    print(f"   {r['tempo']:.1f}s | attempts {r['tentativas']} | final errors: {len(r['erros'])}")
            if versao == "v3":
                reparar_grupo(versao, modelo, modo, reqs, exemplos)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--modelos", nargs="+", default=["gemma", "qwen", "qwen-coder"])
    p.add_argument("--modos", nargs="+", default=["livre", "estruturado"], choices=["livre", "estruturado"])
    p.add_argument("--execucoes", type=int, default=3)
    p.add_argument("--requisitos", nargs="*", help="e.g. RF1 HU5 (default: all 10)")
    p.add_argument("--max-reparos", type=int, default=1)
    p.add_argument("--sem-exemplos", action="store_true", help="zero-shot prompt (ablation)")
    p.add_argument("--versao", default="v2", choices=["v2", "v3"],
                   help="v3 = test data in the context + repair driven by the Cypress run")
    a = p.parse_args()
    inicializar_banco_v2(TELAS)  # cheap (one embedding per screen); keeps the index in sync with TELAS
    rodar(a.modelos, a.modos, a.execucoes, a.requisitos, a.max_reparos, not a.sem_exemplos, a.versao)
