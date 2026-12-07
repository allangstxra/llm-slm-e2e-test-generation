"""SauceDemo knowledge base, v2 format.

Same 16 elements as SAUCEDEMO_MAPPING (src/main.py), but:
- selectors are ready-to-use Cypress selectors (`#user-name`, `.error-message-container`);
- elements are grouped by screen, with Portuguese and English names, so that a
  requirement written in Portuguese matches the screen it refers to;
- each screen points to the previous one in the navigation flow, so the retriever can add
  the screens a test must go through to reach the target screen;
- application data (base URL, users, page URLs) lives in a separate document that is
  always sent to the model.

SAUCEDEMO_TREINO extends the base with elements that are NOT part of the experiment, and
is used only to build the fine-tuning dataset (see src/finetune/).
"""

import re

BASE_URL = "https://www.saucedemo.com"

APP_INFO = {
    "base_url": BASE_URL,
    "usuarios": {
        "standard_user": "valid user / usuário válido",
        "locked_out_user": "locked user / usuário bloqueado",
    },
    "senha_valida": "secret_sauce",
    "exemplo_usuario_invalido": "invalid_user",
    "exemplo_senha_invalida": "wrong_password",
}

# v3: test data are retrieved too. Each value has a regex (over the accent-free, lowercase
# requirement) with the usual ways of naming it; per field, a special value (locked/invalid...) wins
# over the default valid one, which is used when the requirement mentions none. Only the selected
# values go to the context.
DADOS_TESTE = [
    {"campo": "username / usuário", "valor": "standard_user", "descricao": "valid username / usuário válido",
     "padrao": True, "termos": r"usuario (valido|cadastrado|correto)|valid user"},
    {"campo": "username / usuário", "valor": "locked_out_user", "descricao": "locked out user / usuário bloqueado",
     "termos": r"bloque|locked"},
    {"campo": "username / usuário", "valor": "invalid_user", "descricao": "invalid user / usuário inválido",
     "termos": r"(usuario|conta|login|nome)\w* (invalid|inexistent|desconhecid|incorret|errad|inval)"
               r"|inexistente|desconhecid|nao (esta |seja |for )?(cadastrad|exist|reconhecid|const|registrad)"
               r"|invalid user|unknown user"},
    {"campo": "password / senha", "valor": "secret_sauce", "descricao": "valid password / senha válida",
     "padrao": True, "termos": r"senha (valida|correta)|valid password"},
    {"campo": "password / senha", "valor": "wrong_password", "descricao": "invalid password / senha inválida",
     "termos": r"senha (\w+ ){0,3}(invalid|incorret|errad|nao confer|nao corresp)|erro\w* (de digitacao )?na senha"
               r"|credenciais (invalid|incorret|errad)|nao (coincid|corresp)|wrong password|invalid password"},
]


def _sem_acento(texto: str) -> str:
    import unicodedata
    return "".join(c for c in unicodedata.normalize("NFKD", texto.lower()) if not unicodedata.combining(c))


def selecionar_dados_teste(requisito: str) -> list[dict]:
    """One value per field: the matched special value, else the matched/default valid one."""
    texto = " ".join(_sem_acento(requisito).split())
    selecionados = []
    for campo in dict.fromkeys(d["campo"] for d in DADOS_TESTE):
        opcoes = [d for d in DADOS_TESTE if d["campo"] == campo]
        achados = [d for d in opcoes if re.search(d["termos"], texto)]
        especiais = [d for d in achados if not d.get("padrao")]
        selecionados.append((especiais or achados or [d for d in opcoes if d.get("padrao")])[0])
    return selecionados

# anterior = screen a test must go through to reach this one (navigation flow);
# ordem = only used to sort screens in the prompt
TELAS = [
    {
        "tela": "Login",
        "anterior": None,
        "nomes": ["Login", "tela de login", "login page", "entrar no sistema"],
        "url": "/",
        "ordem": 0,
        "elementos": [
            {"elemento": "username field", "pt": "campo de usuário", "seletor": "#user-name", "tipo": "input"},
            {"elemento": "password field", "pt": "campo de senha", "seletor": "#password", "tipo": "input"},
            {"elemento": "login button", "pt": "botão de login", "seletor": "#login-button", "tipo": "button"},
            {"elemento": "wrong credentials error message", "pt": "mensagem de erro de credenciais inválidas",
             "seletor": ".error-message-container", "tipo": "text",
             "texto": "Epic sadface: Username and password do not match any user in this service"},
            {"elemento": "locked user error message", "pt": "mensagem de erro de usuário bloqueado",
             "seletor": ".error-message-container", "tipo": "text",
             "texto": "Epic sadface: Sorry, this user has been locked out."},
        ],
    },
    {
        "tela": "Products",
        "anterior": "Login",
        "nomes": ["Products", "tela de produtos", "lista de produtos", "selecionar produtos"],
        "url": "/inventory.html",
        "ordem": 1,
        "elementos": [
            {"elemento": "add backpack to cart button", "pt": "botão adicionar mochila ao carrinho",
             "seletor": "#add-to-cart-sauce-labs-backpack", "tipo": "button"},
            {"elemento": "shopping cart icon", "pt": "ícone do carrinho", "seletor": "#shopping_cart_container", "tipo": "button"},
        ],
    },
    {
        "tela": "Your Cart",
        "anterior": "Products",
        "nomes": ["Your Cart", "carrinho", "carrinho de compras", "cart"],
        "url": "/cart.html",
        "ordem": 2,
        "elementos": [
            {"elemento": "checkout button", "pt": "botão de checkout", "seletor": "#checkout", "tipo": "button"},
        ],
    },
    {
        "tela": "Checkout: Your Information",
        "anterior": "Your Cart",
        "nomes": ["Your Information", "Checkout: Your Information", "dados do comprador", "primeiro nome, último nome e CEP"],
        "url": "/checkout-step-one.html",
        "ordem": 3,
        "elementos": [
            {"elemento": "first name field", "pt": "campo primeiro nome", "seletor": "#first-name", "tipo": "input"},
            {"elemento": "last name field", "pt": "campo último nome", "seletor": "#last-name", "tipo": "input"},
            {"elemento": "postal code field", "pt": "campo CEP", "seletor": "#postal-code", "tipo": "input"},
            {"elemento": "continue button", "pt": "botão continuar", "seletor": "#continue", "tipo": "button"},
        ],
    },
    {
        "tela": "Checkout: Overview",
        "anterior": "Checkout: Your Information",
        "nomes": ["Checkout Overview", "Checkout: Overview", "revisar pedido", "resumo do pedido"],
        "url": "/checkout-step-two.html",
        "ordem": 4,
        "elementos": [
            {"elemento": "finish button", "pt": "botão finalizar", "seletor": "#finish", "tipo": "button"},
        ],
    },
    {
        "tela": "Checkout: Complete!",
        "anterior": "Checkout: Overview",
        "nomes": ["Checkout: Complete!", "compra finalizada", "Thank you for your order!", "pedido concluído"],
        "url": "/checkout-complete.html",
        "ordem": 5,
        "elementos": [
            {"elemento": "success header", "pt": "título de sucesso", "seletor": ".complete-header", "tipo": "text",
             "texto": "Thank you for your order!"},
            {"elemento": "dispatch text", "pt": "texto de envio", "seletor": ".complete-text", "tipo": "text",
             "texto": "Your order has been dispatched, and will arrive just as fast as the pony can get there!"},
            {"elemento": "back to home button", "pt": "botão voltar para produtos", "seletor": "#back-to-products", "tipo": "button"},
        ],
    },
]

# Elements each experiment requirement is expected to use (ground truth for recall).
ELEMENTOS_ESPERADOS = {
    "RF1": ["#user-name", "#password", "#login-button"],
    "RF2": ["#user-name", "#password", "#login-button", ".error-message-container"],
    "RF3": ["#user-name", "#password", "#login-button", ".error-message-container"],
    "RF4": ["#user-name", "#password", "#login-button", ".error-message-container"],
    "RF5": ["#user-name", "#password", "#login-button", "#add-to-cart-sauce-labs-backpack",
            "#shopping_cart_container", "#checkout", "#first-name", "#last-name", "#postal-code",
            "#continue", "#finish"],
}
for _i in range(1, 6):
    ELEMENTOS_ESPERADOS[f"HU{_i}"] = ELEMENTOS_ESPERADOS[f"RF{_i}"]


def seletores_da_base(telas=TELAS) -> set[str]:
    return {e["seletor"] for t in telas for e in t["elementos"]}


def formatar_app_info(info=APP_INFO, telas=TELAS, requisito: str | None = None) -> str:
    """requisito given (v3): test data selected for it (selecionar_dados_teste) instead of all users."""
    usuarios = "; ".join(f"{u} ({d})" for u, d in info["usuarios"].items())
    paginas = ", ".join(f"{t['tela']} = {t['url']}" for t in sorted(telas, key=lambda t: t["ordem"]))
    if requisito is not None:
        dados = "\n".join(f"- {d['campo']} ({d['descricao']}): {d['valor']}" for d in selecionar_dados_teste(requisito))
        return f"Application: {info['base_url']}\nPage URLs: {paginas}\nTest data:\n{dados}"
    return (
        f"Application: {info['base_url']}\n"
        f"Page URLs: {paginas}\n"
        f"Users: {usuarios}. Valid password: {info['senha_valida']}. "
        f"For invalid credentials use e.g. user '{info['exemplo_usuario_invalido']}' "
        f"or password '{info['exemplo_senha_invalida']}'."
    )


def formatar_tela(tela: dict) -> str:
    linhas = [f"Screen: {tela['tela']} (URL: {tela['url']})"]
    for e in tela["elementos"]:
        linha = f"- {e['elemento']} / {e['pt']}: cy.get('{e['seletor']}')"
        if e.get("texto"):
            linha += f" text: \"{e['texto']}\""
        linhas.append(linha)
    return "\n".join(linhas)


def texto_indexado(tela: dict) -> str:
    """Text used for the embedding: screen names in PT/EN plus element descriptions."""
    nomes = ", ".join(tela["nomes"])
    elementos = "; ".join(f"{e['elemento']} ({e['pt']})" + (f" {e['texto']}" if e.get("texto") else "")
                          for e in tela["elementos"])
    return f"{tela['tela']} - {nomes}. Elements: {elementos}"
