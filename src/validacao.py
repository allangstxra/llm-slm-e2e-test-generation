"""Static checks on a generated Cypress spec. Used by the repair loop (graph_v2) and by
the evaluation script (avaliar.py)."""
import os
import re
import subprocess
import tempfile

PADROES_PROIBIDOS = {
    r"\brequire\s*\(": "do not use require()",
    r"^\s*import\s": "do not use import",
    r"\bawait\b|\basync\b": "do not use async/await, Cypress commands are chained",
    r"\bbrowser\.|\bpage\.|playwright|puppeteer": "use Cypress (cy.*), not Playwright/Puppeteer/WebdriverIO",
}

RE_CY_GET = re.compile(r"cy\.get\(\s*(['\"`])(.+?)\1")
RE_VISIT = re.compile(r"cy\.visit\(\s*(['\"`])(.*?)\1")


def extrair_codigo(resposta: str) -> str:
    """Code from the first fenced block; falls back to describe(...) .. last '})'."""
    m = re.search(r"```(?:javascript|js)?[^\n]*\n(.*?)(?:```|$)", resposta, re.DOTALL)
    if m:
        return m.group(1).strip()
    linhas = resposta.splitlines()
    ini = next((i for i, l in enumerate(linhas) if l.strip().startswith("describe")), None)
    fim = next((i for i, l in reversed(list(enumerate(linhas))) if l.strip().startswith("})")), None)
    if ini is not None and fim is not None and fim >= ini:
        return "\n".join(linhas[ini:fim + 1])
    return resposta.strip()


def seletores_usados(codigo: str) -> list[str]:
    sem_comentarios = "\n".join(l for l in codigo.splitlines() if not l.strip().startswith("//"))
    return [m.group(2).strip() for m in RE_CY_GET.finditer(sem_comentarios)]


def sintaxe_ok(codigo: str) -> tuple[bool, str]:
    """Runs `node --check`; returns (ok, first error line)."""
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False) as f:
        f.write(codigo)
        caminho = f.name
    try:
        r = subprocess.run(["node", "--check", caminho], capture_output=True, text=True, timeout=20)
    finally:
        os.unlink(caminho)
    if r.returncode == 0:
        return True, ""
    erro = next((l for l in r.stderr.splitlines() if "Error" in l), r.stderr.strip()[:200])
    return False, erro


def validar_script(codigo: str, seletores_permitidos: set[str], base_url: str) -> list[str]:
    """Returns the list of problems found (empty = valid)."""
    erros = []
    if "describe(" not in codigo or "it(" not in codigo:
        erros.append("the test must be a describe(...) block containing it(...) blocks")
    if "cy." not in codigo:
        erros.append("the test must use Cypress commands (cy.visit, cy.get, ...)")
    for padrao, msg in PADROES_PROIBIDOS.items():
        if re.search(padrao, codigo, re.MULTILINE):
            erros.append(msg)
    fora = sorted({s for s in seletores_usados(codigo) if s not in seletores_permitidos})
    if fora:
        erros.append(f"these selectors are not in CONTEXT, replace them: {', '.join(fora)}")
    visitas = [m.group(2) for m in RE_VISIT.finditer(codigo)]
    if not visitas:
        erros.append(f"each test must start with cy.visit('{base_url}')")
    elif any(v.startswith("http") and not v.startswith(base_url) for v in visitas):
        erros.append(f"the application URL is {base_url}")
    ok, msg = sintaxe_ok(codigo)
    if not ok:
        erros.append(f"JavaScript syntax error: {msg}")
    return erros
