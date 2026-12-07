"""Structured mode: the model emits a JSON test plan constrained by a JSON Schema whose
selector fields are enums built from the retrieved screens (llama-server turns the schema
into a GBNF grammar), and the plan is rendered into Cypress code by a fixed template."""
import json

ACOES = ("type", "click", "select", "should_contain", "should_be_visible", "should_not_exist", "url_include")


def montar_schema(telas: list[dict]) -> dict:
    elementos = [e for t in telas for e in t["elementos"]]
    entradas = sorted({e["seletor"] for e in elementos if e["tipo"] == "input"})
    botoes = sorted({e["seletor"] for e in elementos if e["tipo"] == "button"})
    selects = sorted({e["seletor"] for e in elementos if e["tipo"] == "select"})
    todos = sorted({e["seletor"] for e in elementos})

    def passo(acao: str, props: dict) -> dict:
        return {
            "type": "object",
            "properties": {"action": {"const": acao}, **props},
            "required": ["action", *props],
            "additionalProperties": False,
        }

    texto = lambda n: {"type": "string", "maxLength": n}
    variantes = []
    if entradas:
        variantes.append(passo("type", {"selector": {"enum": entradas}, "text": texto(60)}))
    if botoes:
        variantes.append(passo("click", {"selector": {"enum": botoes}}))
    if selects:
        variantes.append(passo("select", {"selector": {"enum": selects}, "text": texto(60)}))
    variantes.append(passo("should_contain", {"selector": {"enum": todos}, "text": texto(120)}))
    variantes.append(passo("should_be_visible", {"selector": {"enum": todos}}))
    variantes.append(passo("should_not_exist", {"selector": {"enum": todos}}))
    variantes.append(passo("url_include", {"text": texto(60)}))

    return {
        "type": "object",
        "properties": {
            "describe": texto(150),
            "tests": {
                "type": "array", "minItems": 1, "maxItems": 3,
                "items": {
                    "type": "object",
                    "properties": {
                        "it": texto(150),
                        "steps": {"type": "array", "minItems": 1, "maxItems": 20, "items": {"anyOf": variantes}},
                    },
                    "required": ["it", "steps"],
                    "additionalProperties": False,
                },
            },
        },
        "required": ["describe", "tests"],
        "additionalProperties": False,
    }


def _js(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def renderizar(plano: dict, base_url: str) -> str:
    linhas = [f"describe({_js(plano['describe'])}, () => {{"]
    for teste in plano["tests"]:
        linhas.append(f"  it({_js(teste['it'])}, () => {{")
        linhas.append(f"    cy.visit({_js(base_url)})")
        for p in teste["steps"]:
            a = p["action"]
            if a == "type" and not p["text"]:
                linhas.append(f"    cy.get({_js(p['selector'])}).clear()")
            elif a == "type":
                linhas.append(f"    cy.get({_js(p['selector'])}).type({_js(p['text'])})")
            elif a == "click":
                linhas.append(f"    cy.get({_js(p['selector'])}).click()")
            elif a == "select":
                linhas.append(f"    cy.get({_js(p['selector'])}).select({_js(p['text'])})")
            elif a == "should_contain":
                linhas.append(f"    cy.get({_js(p['selector'])}).should(\"contain\", {_js(p['text'])})")
            elif a == "should_be_visible":
                linhas.append(f"    cy.get({_js(p['selector'])}).should(\"be.visible\")")
            elif a == "should_not_exist":
                linhas.append(f"    cy.get({_js(p['selector'])}).should(\"not.exist\")")
            elif a == "url_include":
                linhas.append(f"    cy.url().should(\"include\", {_js(p['text'])})")
        linhas.append("  })")
    linhas.append("})")
    return "\n".join(linhas)
