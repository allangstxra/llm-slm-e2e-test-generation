"""Builds the delivery folder for the advisor from the evaluation results:
results spreadsheet (formulas over the per-spec sheet), generated Cypress specs and pipeline code.

Usage: env_langgraph/bin/python scripts/montar_entrega.py [destination]
       (default: ~/Desktop/Entrega_Orientadora)
Run after `python -m src.avaliar` (reads results/avaliacao.csv).
"""
import csv
import glob
import json
import os
import shutil
import subprocess
import sys
import zipfile

from openpyxl import Workbook
from openpyxl.comments import Comment
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.formula import ArrayFormula

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
DESTINO = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser("~/Desktop/Entrega_Orientadora")

NOMES = {"openai": "GPT-4.1", "llama": "Llama 4 Maverick", "qwen": "Qwen2.5 0.5B",
         "qwen-coder": "Qwen2.5-Coder 0.5B", "gemma": "Gemma 3 270M",
         "qwen-ft": "Qwen2.5 0.5B (fine-tuned)", "qwen-coder-ft": "Qwen2.5-Coder 0.5B (fine-tuned)",
         "gemma-ft": "Gemma 3 270M (fine-tuned)",
         "qwen-zs": "Qwen2.5 0.5B (base, sem exemplos)", "qwen-coder-zs": "Qwen2.5-Coder 0.5B (base, sem exemplos)"}
ORDEM_MODELOS = list(NOMES)
ORDEM_VERSOES = ["v1", "v2", "v3-pre", "v3"]
PASTAS = {"v1": "specs", "v2": "specs_v2", "v3-pre": "specs_v3_pre", "v3": "specs_v3"}
SUBPASTAS = {"v1": "v1", "v2": "v2", "v3-pre": "v3_antes_do_reparo", "v3": "v3"}

FONTE = "Arial"
CAB = Font(name=FONTE, bold=True, color="FFFFFF")
CAB_FUNDO = PatternFill("solid", fgColor="305496")
NORMAL = Font(name=FONTE)
NEGRITO = Font(name=FONTE, bold=True)
AZUL = Font(name=FONTE, color="0000FF")  # hardcoded values copied from the logs


def ler_jsonl(caminho):
    return [json.loads(l) for l in open(caminho, encoding="utf-8")] if os.path.exists(caminho) else []


def cabecalho(ws, colunas, larguras=None):
    ws.append(colunas)
    for i, c in enumerate(ws[1], 1):
        c.font, c.fill = CAB, CAB_FUNDO
        c.alignment = Alignment(wrap_text=True, vertical="center")
        ws.column_dimensions[get_column_letter(i)].width = (larguras or {}).get(colunas[i - 1], 14)
    ws.freeze_panes = "A2"


def carregar_specs():
    linhas = list(csv.DictReader(open(os.path.join(RAIZ, "results", "avaliacao.csv"), encoding="utf-8")))
    tempos, reparos = {}, {}
    for v in ("v2", "v3"):
        for r in ler_jsonl(os.path.join(RAIZ, "results", f"{v}_execucoes.jsonl")):
            tempos[os.path.join(RAIZ, r["spec"])] = r["tempo"]
    for r in ler_jsonl(os.path.join(RAIZ, "results", "v3_reparo_execucao.jsonl")):
        reparos[os.path.join(RAIZ, r["spec"])] = r
    for l in linhas:
        l["tempo"] = tempos.get(l["spec"]) if l["versao"] != "v3-pre" else tempos.get(
            l["spec"].replace("specs_v3_pre", "specs_v3"))
        rep = reparos.get(l["spec"]) if l["versao"] == "v3" else None
        if rep and rep.get("reparado"):
            l["tempo"] = (l["tempo"] or 0) + rep.get("tempo", 0)
        l["reparado"] = int(bool(rep and rep.get("reparado") and rep.get("aceito")))
    chave = lambda l: (ORDEM_VERSOES.index(l["versao"]), ORDEM_MODELOS.index(l["modelo"]) if l["modelo"] in NOMES else 99,
                       l["modo"], l["requisito"], int(l["execucao"]))
    return sorted(linhas, key=chave)


def aba_specs(wb, linhas):
    ws = wb.create_sheet("Specs")
    cols = ["versao", "modelo", "modelo_nome", "modo", "requisito", "execucao", "arquivo", "cypress", "sintaxe",
            "recall", "fora_mapa", "oraculo", "copia_exemplo", "executou", "correto", "reparado_v3", "tempo_s",
            "erro_execucao"]
    cabecalho(ws, cols, {"modelo_nome": 30, "arquivo": 42, "erro_execucao": 80})
    for l in linhas:
        ws.append([l["versao"], l["modelo"], NOMES.get(l["modelo"], l["modelo"]), l["modo"], l["requisito"],
                   int(l["execucao"]), os.path.basename(l["spec"]), int(l["cypress"]), int(l["sintaxe"]),
                   float(l["recall"]), int(l["fora_mapa"]), int(l["oraculo"]), int(l["copia_exemplo"]),
                   int(l.get("executou") or 0), int(l.get("correto") or 0), l["reparado"],
                   l["tempo"], (l.get("erro_execucao") or "")[:300]])
    for linha in ws.iter_rows(min_row=2):
        for c in linha:
            c.font = NORMAL
    ws.auto_filter.ref = ws.dimensions
    return ws.max_row


def faixa(col, n):
    return f"Specs!${col}$2:${col}${n}"


def aba_resumo(wb, n, grupos):
    ws = wb.create_sheet("Resumo", 1)
    cols = ["versão", "modelo", "modo", "n", "recall", "fora do mapa (média)", "cópia do exemplo", "oráculo",
            "executa no Cypress", "correto", "tempo mediano (s)"]
    cabecalho(ws, cols, {"modelo": 30, "versão": 9, "modo": 12})
    V, M, MO = faixa("A", n), faixa("C", n), faixa("D", n)
    metricas = {"E": "J", "F": "K", "G": "M", "H": "L", "I": "N", "J": "O"}
    for i, (v, m, modo) in enumerate(grupos, 2):
        ws.append([v, NOMES.get(m, m), modo])
        crit = f'{V},$A{i},{M},$B{i},{MO},$C{i}'
        ws[f"D{i}"] = f"=COUNTIFS({crit})"
        for dest, orig in metricas.items():
            ws[f"{dest}{i}"] = f"=IF($D{i}=0,\"-\",AVERAGEIFS({faixa(orig, n)},{crit}))"
        q = faixa("Q", n)
        ws[f"K{i}"] = ArrayFormula(f"K{i}", f'=IFERROR(MEDIAN(IF(({V}=$A{i})*({M}=$B{i})*({MO}=$C{i})*({q}<>""),{q})),"-")')
        for c in ws[i]:
            c.font = NORMAL
        for c in "EGHIJ":
            ws[f"{c}{i}"].number_format = "0%"
        ws[f"F{i}"].number_format = "0.00"
        ws[f"K{i}"].number_format = "0.0"
    ws["A1"].comment = Comment("v3-pre = specs v3 antes do reparo guiado pela execução no Cypress (ablação).", "pipeline")
    ws["J1"].comment = Comment("correto = executa no Cypress E recall = 1 E oráculo do critério de aceitação.", "pipeline")


def aba_comparacao(wb, n, linhas):
    ws = wb.create_sheet("Comparação", 0)
    colunas = [("v1", "livre"), ("v2", "livre"), ("v2", "estruturado"), ("v3", "livre"), ("v3", "estruturado")]
    cabecalho(ws, ["% de scripts corretos"] + [f"{v} {m}" for v, m in colunas] + ["melhor"],
              {"% de scripts corretos": 32})
    V, M, MO, C = faixa("A", n), faixa("C", n), faixa("D", n), faixa("O", n)
    presentes = {l["modelo"] for l in linhas}
    modelos = [m for m in ORDEM_MODELOS if m in presentes]
    for i, m in enumerate(modelos, 2):
        ws.append([NOMES[m]])
        for j, (v, modo) in enumerate(colunas, 2):
            col = get_column_letter(j)
            crit = f'{V},"{v}",{M},$A{i},{MO},"{modo}"'
            ws[f"{col}{i}"] = f'=IF(COUNTIFS({crit})=0,"-",AVERAGEIFS({C},{crit}))'
            ws[f"{col}{i}"].number_format = "0%"
            ws[f"{col}{i}"].alignment = Alignment(horizontal="center")
        ultima = get_column_letter(len(colunas) + 1)
        ws[f"{get_column_letter(len(colunas) + 2)}{i}"] = f"=IF(COUNT(B{i}:{ultima}{i})=0,\"-\",MAX(B{i}:{ultima}{i}))"
        ws[f"{get_column_letter(len(colunas) + 2)}{i}"].number_format = "0%"
        for c in ws[i]:
            c.font = NORMAL
        ws[f"A{i}"].font = NEGRITO
    fim = len(modelos) + 3
    notas = [
        "correto = o script executa no Cypress contra saucedemo.com, usa todos os elementos esperados (recall = 1) "
        "e verifica o resultado do critério de aceitação (oráculo). 10 requisitos × 3 execuções = 30 scripts por célula.",
        "v1 = pipeline original; v2 = novo prompt + RAG por tela + modo estruturado (JSON); "
        "v3 = v2 + dados de teste recuperados para o requisito + 1 reparo guiado pelo erro do Cypress.",
        "Modelos fine-tuned: avaliados no v3 sem exemplos no prompt (zero-shot), pois o formato foi aprendido no treino. "
        "'base, sem exemplos' = mesmo modelo base com esse mesmo prompt (ablação: efeito isolado do fine-tuning; 1 execução, 10 scripts por célula).",
        "'-' = configuração não avaliada.",
    ]
    for k, t in enumerate(notas):
        ws[f"A{fim + k}"] = t
        ws[f"A{fim + k}"].font = Font(name=FONTE, italic=True, size=9)


def aba_finetuning(wb):
    ws = wb.create_sheet("Fine-tuning")
    cols = ["modelo", "base (Hugging Face)", "parâmetros treináveis (LoRA)", "eval_loss época 1", "eval_loss época 2",
            "eval_loss época 3", "melhor época", "validação livre (passos idênticos)",
            "validação estruturado (passos idênticos)", "batch × acumulação", "tempo de treino (min)"]
    cabecalho(ws, cols, {"modelo": 30, "base (Hugging Face)": 34})
    params = {"qwen-coder-ft": 8798208, "qwen-ft": 8798208, "gemma-ft": 3796992}  # from the Colab training logs
    for i, f in enumerate(sorted(glob.glob(os.path.join(RAIZ, "results", "finetune", "treino_info_*.json"))), 2):
        nome = os.path.basename(f)[len("treino_info_"):-5]
        d = json.load(open(f))
        hist = d.get("historico", [])
        evals = [h["eval_loss"] for h in hist if "eval_loss" in h]
        tempo = next((h["train_runtime"] for h in hist if "train_runtime" in h), None)
        a = d["args"]
        ws.append([NOMES.get(nome, nome), d["base"], params.get(nome)] + (evals + [None] * 3)[:3] + [None] +
                  [d["validacao"].get("livre"), d["validacao"].get("estruturado"),
                   f'{a["batch"]} × {a["acumulacao"]}', round(tempo / 60, 1) if tempo else None])
        ws[f"G{i}"] = f"=MATCH(MIN(D{i}:F{i}),D{i}:F{i},0)"
        for c in ws[i]:
            c.font = AZUL
        ws[f"G{i}"].font = NORMAL
        for c in "DEF":
            ws[f"{c}{i}"].number_format = "0.000"
        ws[f"C{i}"].number_format = "#,##0"
    fim = ws.max_row + 2
    notas = ["Valores em azul copiados dos logs de treino (results/finetune/treino_info_*.json, Colab T4).",
             "LoRA r=16, alpha=32, dropout=0.05 em todas as camadas lineares; lr 2e-4 cosseno; 3 épocas; "
             "lote efetivo 16; loss só na resposta. 344 exemplos de treino / 40 de validação, separados por cenário.",
             "Validação = geração gulosa em 10 exemplos por modo; conta acerto só se a sequência de passos for "
             "idêntica à resposta de referência (critério rígido; a métrica principal é a execução no Cypress).",
             "Gemma treinado a partir de unsloth/gemma-3-270m-it (cópia não restrita dos pesos do google/gemma-3-270m-it), "
             "com batch 1 × acumulação 16 por falta de memória na T4 (vocabulário de 262 mil tokens)."]
    for k, t in enumerate(notas):
        ws[f"A{fim + k}"] = t
        ws[f"A{fim + k}"].font = Font(name=FONTE, italic=True, size=9)


def aba_leiame(wb):
    ws = wb.active
    ws.title = "Leia-me"
    textos = [
        ("Resultados do experimento: geração de scripts Cypress com LLMs e SLMs (v1, v2, v3 e fine-tuning)", NEGRITO),
        ("", NORMAL),
        ("Comparação: % de scripts corretos por modelo e versão do pipeline (resumo para apresentação).", NORMAL),
        ("Resumo: todas as métricas por versão × modelo × modo (fórmulas sobre a aba Specs).", NORMAL),
        ("Specs: uma linha por script gerado (métricas estáticas + resultado da execução no Cypress).", NORMAL),
        ("Fine-tuning: configuração e curvas de validação do treino LoRA dos SLMs.", NORMAL),
        ("", NORMAL),
        ("Métricas", NEGRITO),
        ("recall: fração dos elementos esperados do requisito usados no script (cy.get).", NORMAL),
        ("fora do mapa: seletores inexistentes na base de conhecimento (alucinação de seletor).", NORMAL),
        ("cópia do exemplo: o script copiou o exemplo do prompt em vez de testar o requisito (diagnóstico).", NORMAL),
        ("oráculo: alguma asserção .should verifica o resultado descrito no critério de aceitação.", NORMAL),
        ("executa no Cypress: todos os testes do script passam contra https://www.saucedemo.com.", NORMAL),
        ("correto: executa no Cypress E recall = 1 E oráculo.", NORMAL),
        ("tempo: segundos de geração por script (inclui reparos; no v3 inclui o reparo guiado pela execução).", NORMAL),
        ("", NORMAL),
        ("Versões", NEGRITO),
        ("v1: pipeline original (baseline).", NORMAL),
        ("v2: prompt reestruturado com exemplos, RAG por tela + fluxo de navegação, modo estruturado (JSON com gramática).", NORMAL),
        ("v3-pre: v3 antes do reparo por execução (ablação).", NORMAL),
        ("v3: v2 + dados de teste recuperados para o requisito + 1 reparo guiado pelo erro real do Cypress.", NORMAL),
    ]
    for t, f in textos:
        ws.append([t])
        ws.cell(ws.max_row, 1).font = f
    ws.column_dimensions["A"].width = 120


def planilha(destino, linhas):
    wb = Workbook()
    aba_leiame(wb)
    n = aba_specs(wb, linhas)
    grupos = []
    for l in linhas:
        g = (l["versao"], l["modelo"], l["modo"])
        if g not in grupos:
            grupos.append(g)
    aba_resumo(wb, n, grupos)
    aba_comparacao(wb, n, linhas)
    aba_finetuning(wb)
    wb.move_sheet("Leia-me", -(len(wb.sheetnames) - 1))
    wb.active = wb.sheetnames.index("Comparação")
    caminho = os.path.join(destino, "Resultados_Experimento.xlsx")
    wb.save(caminho)
    return caminho


def copiar_specs(destino):
    base = os.path.join(destino, "scripts_gerados")
    shutil.rmtree(base, ignore_errors=True)
    for v, pasta in PASTAS.items():
        origem = os.path.join(RAIZ, pasta)
        if os.path.isdir(origem):
            shutil.copytree(origem, os.path.join(base, SUBPASTAS[v]), ignore=shutil.ignore_patterns(".*"))
    with open(os.path.join(base, "LEIA-ME.txt"), "w", encoding="utf-8") as f:
        f.write("Scripts Cypress gerados pelo pipeline.\n"
                "Nome: <requisito>_<modelo>[_<modo>]_exec<n>.cy.js  (modo livre = código; estruturado = plano JSON renderizado)\n"
                "v1/ = pipeline original; v2/ = prompt + RAG novos; v3_antes_do_reparo/ e v3/ = com dados de teste,\n"
                "antes e depois do reparo guiado pela execução. Modelos *-ft = SLMs com fine-tuning.\n"
                "Resultado de cada script: aba Specs de Resultados_Experimento.xlsx.\n"
                "Para executar: cd e2e && npx cypress run --spec <arquivo>\n")


def zipar_codigo(destino):
    caminho = os.path.join(destino, "codigo_pipeline.zip")
    incluir = ["README.md", "requirements.txt", "src", "scripts", "finetune/finetune_colab.ipynb",
               "e2e/executar.js", "e2e/cypress.config.js", "e2e/package.json", "e2e/cypress"]
    with zipfile.ZipFile(caminho, "w", zipfile.ZIP_DEFLATED) as z:
        for item in incluir:
            p = os.path.join(RAIZ, item)
            arquivos = [p] if os.path.isfile(p) else [os.path.join(d, a) for d, _, fs in os.walk(p) for a in fs]
            for a in arquivos:
                if "__pycache__" in a or os.path.basename(a).startswith(".") or a.endswith(".pyc"):
                    continue
                z.write(a, os.path.relpath(a, RAIZ))
    return caminho


if __name__ == "__main__":
    os.makedirs(DESTINO, exist_ok=True)
    linhas = carregar_specs()
    xlsx = planilha(DESTINO, linhas)
    print(xlsx)
    # cached formula values (openpyxl writes none), so previews and pandas see the numbers
    recalc = os.getenv("RECALC_XLSX", os.path.expanduser(
        "~/.claude/skills/synced/9c15f88d-99ca-49f9-bb6c-786d210e0c6e_f794fbd1-2a8f-42d9-baaf-69b21543fdfb/xlsx/scripts/recalc.py"))
    if os.path.exists(recalc):
        subprocess.run([sys.executable, recalc, xlsx, "120"])
    copiar_specs(DESTINO)
    shutil.copy(os.path.join(RAIZ, "data", "Execucao_Experimento.xlsx"),
                os.path.join(DESTINO, "Execucao_Experimento_planilha_original.xlsx"))
    print(zipar_codigo(DESTINO))
