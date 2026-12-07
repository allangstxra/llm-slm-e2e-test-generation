"""Prompts v2 (free generation and structured plan).

Changes from Listing 1 (src/graph.py), aimed at small models:
- short numbered rules and a fixed output skeleton;
- two examples as previous user/assistant turns (a navigation flow and an error message
  check) for features that are NOT part of the experiment, each with its own context.
  Examples are written as plans and rendered with the structured-mode template, so the
  code and JSON examples are always consistent;
- context split into application data (URL, users, page URLs) and screens/selectors.
"""
import json

from src.estruturado import renderizar
from src.knowledge_base import BASE_URL, formatar_app_info, formatar_tela

REGRAS_LIVRE = (
    "You write Cypress end-to-end tests in JavaScript.\n"
    "Rules:\n"
    "1. Answer with a single ```javascript code block and nothing else.\n"
    "2. Use describe(...) with one it(...) per acceptance criterion (CA).\n"
    "3. Start every it(...) with cy.visit() on the application URL.\n"
    "4. Use only cy.visit, cy.get, .type, .click, .select, .should and cy.url. "
    "No imports, no require, no async/await, no helper functions.\n"
    "5. Use only the selectors listed in CONTEXT, copied exactly.\n"
    "6. End every it(...) checking the expected result with .should(...)."
)

REGRAS_ESTRUTURADO = (
    "You plan Cypress end-to-end tests.\n"
    "Answer with a JSON object: a describe title and one test per acceptance criterion (CA). "
    "Each test is the ordered list of steps a user performs after opening the application, "
    "followed by the checks of the expected result.\n"
    "Step actions: type (selector, text), click (selector), select (selector, option text), "
    "should_contain (selector, text), should_be_visible (selector), should_not_exist (selector), "
    "url_include (text).\n"
    "Use only the selectors listed in CONTEXT and the users and passwords from CONTEXT."
)

# v3: extra rule pointing to the "Test data" list of the context (knowledge_base.DADOS_TESTE)
REGRA_DADOS = "Type exactly the values listed in 'Test data' in CONTEXT."

_LOGIN = {"tela": "Login", "url": "/", "ordem": 0, "elementos": [
    {"elemento": "username field", "pt": "campo de usuário", "seletor": "#user-name", "tipo": "input"},
    {"elemento": "password field", "pt": "campo de senha", "seletor": "#password", "tipo": "input"},
    {"elemento": "login button", "pt": "botão de login", "seletor": "#login-button", "tipo": "button"},
]}

# Examples cover features that are not in the experiment (logout; checkout form validation).
EXEMPLOS = [
    {
        "telas": [_LOGIN, {"tela": "Products", "url": "/inventory.html", "ordem": 1, "elementos": [
            {"elemento": "menu button", "pt": "botão de menu", "seletor": "#react-burger-menu-btn", "tipo": "button"},
            {"elemento": "logout link", "pt": "link de logout", "seletor": "#logout_sidebar_link", "tipo": "button"},
        ]}],
        "requisito": ("RF9: O sistema deverá permitir que o usuário autenticado saia do sistema pelo menu lateral.\n"
                      "CA9: Após clicar em Logout, o sistema exibirá novamente a tela de login."),
        "plano": {"describe": "RF9: Logout pelo menu lateral", "tests": [{
            "it": "CA9: deve sair do sistema e exibir a tela de login", "steps": [
                {"action": "type", "selector": "#user-name", "text": "standard_user"},
                {"action": "type", "selector": "#password", "text": "secret_sauce"},
                {"action": "click", "selector": "#login-button"},
                {"action": "url_include", "text": "/inventory.html"},
                {"action": "click", "selector": "#react-burger-menu-btn"},
                {"action": "click", "selector": "#logout_sidebar_link"},
                {"action": "should_be_visible", "selector": "#login-button"},
            ]}]},
    },
    {
        "telas": [_LOGIN,
                  {"tela": "Products", "url": "/inventory.html", "ordem": 1, "elementos": [
                      {"elemento": "add bike light to cart button", "pt": "botão adicionar lanterna ao carrinho",
                       "seletor": "#add-to-cart-sauce-labs-bike-light", "tipo": "button"},
                      {"elemento": "shopping cart icon", "pt": "ícone do carrinho", "seletor": "#shopping_cart_container", "tipo": "button"},
                  ]},
                  {"tela": "Your Cart", "url": "/cart.html", "ordem": 2, "elementos": [
                      {"elemento": "checkout button", "pt": "botão de checkout", "seletor": "#checkout", "tipo": "button"},
                  ]},
                  {"tela": "Checkout: Your Information", "url": "/checkout-step-one.html", "ordem": 3, "elementos": [
                      {"elemento": "last name field", "pt": "campo último nome", "seletor": "#last-name", "tipo": "input"},
                      {"elemento": "postal code field", "pt": "campo CEP", "seletor": "#postal-code", "tipo": "input"},
                      {"elemento": "continue button", "pt": "botão continuar", "seletor": "#continue", "tipo": "button"},
                      {"elemento": "required field error message", "pt": "mensagem de campo obrigatório",
                       "seletor": ".error-message-container", "tipo": "text", "texto": "Error: First Name is required"},
                  ]}],
        "requisito": ("HU8: COMO UM comprador, DESEJO ser avisado quando não informar meu primeiro nome no checkout "
                      "PARA corrigir meus dados antes de continuar.\n"
                      "CA8: Ao clicar em Continue sem o primeiro nome, o sistema exibirá a mensagem \"Error: First Name is required\"."),
        "plano": {"describe": "HU8: Validação do primeiro nome no checkout", "tests": [{
            "it": "CA8: deve exibir erro quando o primeiro nome não é informado", "steps": [
                {"action": "type", "selector": "#user-name", "text": "standard_user"},
                {"action": "type", "selector": "#password", "text": "secret_sauce"},
                {"action": "click", "selector": "#login-button"},
                {"action": "click", "selector": "#add-to-cart-sauce-labs-bike-light"},
                {"action": "click", "selector": "#shopping_cart_container"},
                {"action": "click", "selector": "#checkout"},
                {"action": "type", "selector": "#last-name", "text": "Silva"},
                {"action": "type", "selector": "#postal-code", "text": "01001-000"},
                {"action": "click", "selector": "#continue"},
                {"action": "should_contain", "selector": ".error-message-container", "text": "Error: First Name is required"},
            ]}]},
    },
]


def resposta_exemplo(modo: str, plano: dict) -> str:
    if modo == "livre":
        return f"```javascript\n{renderizar(plano, BASE_URL)}\n```"
    return json.dumps(plano, ensure_ascii=False)


def formatar_contexto(telas: list[dict], requisito: str | None = None) -> str:
    """requisito given (v3): context with the test data retrieved for it."""
    return (formatar_app_info(requisito=requisito) + "\n\n"
            + "\n\n".join(formatar_tela(t) for t in telas))


def mensagem_usuario(contexto: str, requisito: str) -> str:
    return f"CONTEXT:\n{contexto}\n\nREQUIREMENT:\n{requisito}"


def montar_mensagens(modo: str, contexto: str, requisito: str, exemplos: bool = True,
                     dados_teste: bool = False) -> list[tuple[str, str]]:
    """Returns the chat messages for 'livre' (free code) or 'estruturado' (JSON plan).
    dados_teste=True is the v3 prompt (retrieved test data in the context + REGRA_DADOS)."""
    regras = REGRAS_LIVRE if modo == "livre" else REGRAS_ESTRUTURADO
    if dados_teste:
        regras += ("\n7. " if modo == "livre" else "\n") + REGRA_DADOS
    msgs = [("system", regras)]
    for ex in (EXEMPLOS if exemplos else []):
        msgs += [
            ("user", mensagem_usuario(formatar_contexto(ex["telas"], ex["requisito"] if dados_teste else None),
                                     ex["requisito"])),
            ("assistant", resposta_exemplo(modo, ex["plano"])),
        ]
    msgs.append(("user", mensagem_usuario(contexto, requisito)))
    return msgs


def mensagem_reparo(erros: list[str]) -> str:
    itens = "\n".join(f"- {e}" for e in erros)
    return (f"The test has these problems:\n{itens}\n"
            "Rewrite the complete test fixing them. Answer with a single ```javascript code block.")


def mensagem_reparo_execucao(erro: str, modo: str) -> str:
    """v3: failure of the test run with Cypress on the real application."""
    formato = "a single ```javascript code block" if modo == "livre" else "the complete JSON plan"
    return (f"The test was run with Cypress on the application and failed:\n- {erro}\n"
            "Rewrite the complete test so that it checks the REQUIREMENT. Check that the typed test data match "
            "the REQUIREMENT and that every step needed to reach the expected screen is present. "
            f"Keep the checks of the acceptance criteria. Answer with {formato}.")
