"""Evaluates generated specs (v1 in specs/, v2 in specs_v2/, v3 in specs_v3/) with the same metrics.

Static metrics (per spec):
  cypress     - has describe/it and cy.* commands
  sintaxe     - `node --check` passes
  recall      - expected elements of the requirement used in cy.get (knowledge_base.ELEMENTOS_ESPERADOS)
  fora_mapa   - distinct cy.get selectors that are not in the knowledge base
  passos      - .click/.type calls; assercoes - .should calls
  oraculo     - a .should checks the outcome of the acceptance criterion (ORACULO)
  copia_exemplo - spec copied from the prompt examples (diagnostic)
Execution (Cypress against saucedemo.com, see e2e/):
  executou    - all tests of the spec passed (and it has at least one test)
  correto     - executou AND recall == 1 AND oraculo

Usage:
    python -m src.avaliar                 # static + execution, all specs
    python -m src.avaliar --sem-execucao  # static only
Writes results/avaliacao.csv and prints the summary per (versão, modelo, modo).
"""
import argparse
import csv
import glob
import json
import os
import re
import subprocess
from collections import defaultdict

from src.knowledge_base import ELEMENTOS_ESPERADOS, seletores_da_base
from src.validacao import seletores_usados, sintaxe_ok

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
RESULTADOS = os.path.join(RAIZ, "results")
CACHE_EXEC = os.path.join(RESULTADOS, "execucao_cypress.json")

# v1 KB had no executable selector for these; accept the usual equivalents as "in the map"
EQUIVALENTES = {
    "[data-test=\"error\"]": ".error-message-container", "[data-test='error']": ".error-message-container",
    "h3[data-test=\"error\"]": ".error-message-container", ".error-message-container.error": ".error-message-container",
    "[data-test=\"complete-header\"]": ".complete-header",
}
# Requirement oracle: some .should line must check the outcome stated in the acceptance criterion.
# Combined with "the spec passes on the real site", this means the behavior was actually exercised
# (e.g. the locked-out message only appears if locked_out_user was really used).
ORACULO = {
    "RF1": r"inventory|Products",
    "RF2": r"Username and password do not match",
    "RF3": r"Username and password do not match",
    "RF4": r"locked out",
    "RF5": r"complete-header|complete-text|Thank you for your order|checkout-complete",
}
for _i in range(1, 6):
    ORACULO[f"HU{_i}"] = ORACULO[f"RF{_i}"]
# Spec copied from the prompt examples (src/prompts.py): example title or example-only selector
RE_COPIA = re.compile(r"RF9: Logout|HU8: Valida|#react-burger-menu-btn|#logout_sidebar_link|"
                      r"#add-to-cart-sauce-labs-bike-light|First Name is required")
RE_NOME = re.compile(r"^(?P<req>(?:RF|HU)\d)_(?P<modelo>[\w-]+?)(?:_(?P<modo>livre|estruturado))?_exec(?P<ex>\d+)\.cy\.js$")


def metricas_estaticas(codigo: str, chave: str) -> dict:
    base = seletores_da_base()
    usados = {EQUIVALENTES.get(s, s) for s in seletores_usados(codigo)}
    esperados = set(ELEMENTOS_ESPERADOS[chave])
    sem_coment = "\n".join(l for l in codigo.splitlines() if not l.strip().startswith("//"))
    return {
        "cypress": int("cy." in sem_coment and "describe(" in sem_coment and "it(" in sem_coment),
        "sintaxe": int(sintaxe_ok(codigo)[0]),
        "recall": round(len(usados & esperados) / len(esperados), 3),
        "fora_mapa": len(usados - base),
        "passos": len(re.findall(r"\.(click|type)\(", sem_coment)),
        "assercoes": len(re.findall(r"\.should\(", sem_coment)),
        "oraculo": int(any(re.search(ORACULO[chave], l) for l in sem_coment.splitlines() if ".should(" in l)),
        "copia_exemplo": int(bool(RE_COPIA.search(sem_coment))),
        "linhas": len(codigo.splitlines()),
    }


def executar_cypress(caminhos: list[str], lote: int = 40) -> dict:
    cache = json.load(open(CACHE_EXEC)) if os.path.exists(CACHE_EXEC) else {}
    # key = path relative to the project + mtime, so the cache does not depend on where the repo lives
    chave = lambda c: f"{os.path.relpath(c, RAIZ)}:{os.path.getmtime(c)}"
    pendentes = [c for c in caminhos if chave(c) not in cache]
    env = {k: v for k, v in os.environ.items() if k != "ELECTRON_RUN_AS_NODE"}
    for i in range(0, len(pendentes), lote):
        parte = pendentes[i:i + lote]
        print(f"Cypress: specs {i + 1}-{i + len(parte)} of {len(pendentes)}...")
        saida = os.path.join(RESULTADOS, "_cypress_lote.json")
        subprocess.run(["node", "executar.js", saida, *parte], cwd=os.path.join(RAIZ, "e2e"),
                       env=env, capture_output=True, timeout=3600)
        res = json.load(open(saida))
        if "__erro__" in res:
            raise RuntimeError(f"Cypress failed: {res['__erro__']}")
        for c in parte:
            cache[chave(c)] = res.get(c, {"testes": 0, "passou": 0, "falhou": 0, "erro": "not run"})
        json.dump(cache, open(CACHE_EXEC, "w"), indent=1)
    return {c: cache[chave(c)] for c in caminhos}


def coletar() -> list[dict]:
    linhas = []
    # v3-pre = v3 specs before the repair driven by the Cypress run (ablation)
    for versao, pasta in (("v1", "specs"), ("v2", "specs_v2"), ("v3-pre", "specs_v3_pre"), ("v3", "specs_v3")):
        for caminho in sorted(glob.glob(os.path.join(RAIZ, pasta, "*.cy.js"))):
            m = RE_NOME.match(os.path.basename(caminho))
            if not m:
                continue
            linhas.append({"versao": versao, "requisito": m["req"], "modelo": m["modelo"],
                           "modo": m["modo"] or "livre", "execucao": int(m["ex"]), "spec": caminho})
    return linhas


def avaliar(executar: bool = True, filtro: str | None = None) -> list[dict]:
    os.makedirs(RESULTADOS, exist_ok=True)
    linhas = [l for l in coletar() if not filtro or re.search(filtro, os.path.basename(l["spec"]))]
    for l in linhas:
        l.update(metricas_estaticas(open(l["spec"], encoding="utf-8").read(), l["requisito"]))
    if executar:
        # specs without Cypress code would only produce "no tests found"
        exec_ = executar_cypress([l["spec"] for l in linhas if l["cypress"] and l["sintaxe"]])
        for l in linhas:
            r = exec_.get(l["spec"], {"testes": 0, "passou": 0, "falhou": 0, "erro": "not run"})
            l["executou"] = int(r["testes"] > 0 and r["falhou"] == 0 and r["passou"] == r["testes"])
            l["erro_execucao"] = r["erro"]
            l["correto"] = int(l["executou"] and l["recall"] == 1 and l["oraculo"])
    with open(os.path.join(RESULTADOS, "avaliacao.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(linhas[0].keys()))
        w.writeheader()
        w.writerows(linhas)
    return linhas


def resumir(linhas: list[dict]):
    grupos = defaultdict(list)
    for l in linhas:
        grupos[(l["versao"], l["modelo"], l["modo"])].append(l)
    cols = ["cypress", "sintaxe", "recall", "fora_mapa", "copia_exemplo", "oraculo", "executou", "correto"]
    cols = [c for c in cols if c in linhas[0]]
    print(f"\n{'versão/modelo/modo':38} {'n':>3} " + " ".join(f"{c:>9}" for c in cols))
    for (v, m, modo), ls in sorted(grupos.items()):
        medias = [sum(l[c] for l in ls) / len(ls) for c in cols]
        print(f"{v + '/' + m + '/' + modo:38} {len(ls):>3} " + " ".join(f"{x:>9.2f}" for x in medias))


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--sem-execucao", action="store_true")
    p.add_argument("--filtro", help="regex on the spec file name, e.g. '_qwen'")
    a = p.parse_args()
    resumir(avaliar(not a.sem_execucao, a.filtro))
