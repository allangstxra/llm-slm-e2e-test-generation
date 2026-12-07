"""Runs the same experiment with two local SLMs (Gemma 3 270M and Qwen2.5 0.5B).

Reuses the 10 requirements x 3 executions of the original LangGraph sheet and writes
results to a separate sheet ("LangGraph_SLM"), leaving the original results untouched.
Requires llama-server running on ports 8081 (gemma) and 8082 (qwen); see README.
"""
import re
import sys
import openpyxl
from src.main import (
    EXCEL_PATH, COL_DESCRICAO, COL_EXEC, preparar_banco_saucedemo, rodar_experimento,
)

SLMS = ["gemma", "qwen"]
SHEET = "LangGraph_SLM"
HEADER = ["Requisito", "Descrição", "Nº da execução", "LLM", "Linhas", "IDs corretos (regex)",
          "Passos", "Tempo (s)", "Erro"]


def rodar_slm(modelos=SLMS, recriar_banco=True):
    if recriar_banco:
        preparar_banco_saucedemo()

    wb = openpyxl.load_workbook(EXCEL_PATH)
    origem = wb["LangGraph"]
    combos, vistos = [], set()
    for row in origem.iter_rows(min_row=2):
        desc, ex = row[COL_DESCRICAO - 1].value, row[COL_EXEC - 1].value
        if not desc or not ex or (desc, ex) in vistos:
            continue
        vistos.add((desc, ex))
        combos.append((desc, int(ex)))

    if SHEET not in wb.sheetnames:
        wb.create_sheet(SHEET).append(HEADER)
    ws = wb[SHEET]
    feitos = {(r[1].value, r[2].value, r[3].value) for r in ws.iter_rows(min_row=2)}

    for modelo in modelos:
        for desc, ex in combos:
            if (desc, ex, modelo) in feitos:
                continue
            chave = re.match(r"^((?:RF|HU)\d+)", desc.strip()).group(1)
            nome = f"{chave}_{modelo}_exec{ex}"
            print(f"\n=== {nome}")
            try:
                r = rodar_experimento(desc, modelo, nome_spec=nome)
                ws.append([chave, desc, ex, modelo, r["linhas"], r["ids"], r["passos"],
                           round(r["tempo"], 2), ""])
            except Exception as e:
                print(f"   ERROR: {e}")
                ws.append([chave, desc, ex, modelo, "", "", "", "", str(e)[:200]])
            wb.save(EXCEL_PATH)


if __name__ == "__main__":
    rodar_slm(sys.argv[1:] or SLMS, recriar_banco=False)
