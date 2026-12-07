"""Training knowledge base and test scenarios for the fine-tuning dataset.

TELAS_TREINO extends the experiment base (knowledge_base.TELAS) with real SauceDemo
elements that the experiment does not use. CENARIOS are written as plans (same format as
the structured mode); the gold Cypress code is rendered from them and only kept if it
passes on saucedemo.com (see gerar_dataset.py).

Leakage control: no scenario reproduces an experiment requirement (valid login, wrong
password, wrong user, locked user, complete purchase). Scenarios that share most of their
steps with one of them are tagged proximo=True and can be dropped with --estrito.
"""
import copy

from src.knowledge_base import TELAS

PRODUTOS = [
    # slug, name, title link id, price, total with 8% tax
    ("sauce-labs-backpack", "Sauce Labs Backpack", "item_4_title_link", "29.99", "32.39"),
    ("sauce-labs-bike-light", "Sauce Labs Bike Light", "item_0_title_link", "9.99", "10.79"),
    ("sauce-labs-bolt-t-shirt", "Sauce Labs Bolt T-Shirt", "item_1_title_link", "15.99", "17.27"),
    ("sauce-labs-fleece-jacket", "Sauce Labs Fleece Jacket", "item_5_title_link", "49.99", "53.99"),
    ("sauce-labs-onesie", "Sauce Labs Onesie", "item_2_title_link", "7.99", "8.63"),
]
PT_PRODUTO = {
    "sauce-labs-backpack": "mochila", "sauce-labs-bike-light": "lanterna de bicicleta",
    "sauce-labs-bolt-t-shirt": "camiseta Bolt", "sauce-labs-fleece-jacket": "jaqueta de fleece",
    "sauce-labs-onesie": "macacão infantil",
}


def _el(elemento, pt, seletor, tipo, texto=None):
    e = {"elemento": elemento, "pt": pt, "seletor": seletor, "tipo": tipo}
    if texto:
        e["texto"] = texto
    return e


def _montar_telas_treino() -> list[dict]:
    telas = {t["tela"]: copy.deepcopy(t) for t in TELAS}

    login = telas["Login"]
    login["elementos"] += [
        _el("empty username error message", "mensagem de erro de usuário obrigatório",
            ".error-message-container", "text", "Epic sadface: Username is required"),
        _el("empty password error message", "mensagem de erro de senha obrigatória",
            ".error-message-container", "text", "Epic sadface: Password is required"),
        _el("close error button", "botão fechar mensagem de erro", ".error-button", "button"),
    ]

    produtos = telas["Products"]
    produtos["elementos"] = [
        _el("page title", "título da página", ".title", "text", "Products"),
        _el("sort dropdown", "seletor de ordenação", ".product_sort_container", "select"),
        _el("selected sort option", "ordenação selecionada", ".active_option", "text"),
        _el("cart badge (number of items)", "contador do carrinho", ".shopping_cart_badge", "text"),
        _el("shopping cart icon", "ícone do carrinho", "#shopping_cart_container", "button"),
        _el("menu button", "botão de menu", "#react-burger-menu-btn", "button"),
    ]
    for slug, nome, link, _, _ in PRODUTOS:
        pt = PT_PRODUTO[slug]
        produtos["elementos"] += [
            _el(f"add {nome} to cart button", f"botão adicionar {pt} ao carrinho", f"#add-to-cart-{slug}", "button"),
            _el(f"remove {nome} button", f"botão remover {pt}", f"#remove-{slug}", "button"),
            _el(f"{nome} title link", f"link do nome do produto {pt}", f"#{link}", "button"),
        ]
    produtos["nomes"] += ["inventário", "catálogo", "ordenar produtos"]

    telas["Menu"] = {
        "tela": "Menu", "anterior": "Products", "ordem": 1, "url": "/inventory.html",
        "nomes": ["Menu", "menu lateral", "side menu", "Logout", "Reset App State", "All Items"],
        "elementos": [
            _el("all items link", "link todos os produtos", "#inventory_sidebar_link", "button"),
            _el("logout link", "link de logout", "#logout_sidebar_link", "button"),
            _el("reset app state link", "link reiniciar estado da aplicação", "#reset_sidebar_link", "button"),
        ],
    }
    telas["Product Details"] = {
        "tela": "Product Details", "anterior": "Products", "ordem": 2, "url": "/inventory-item.html",
        "nomes": ["Product Details", "detalhes do produto", "página do produto"],
        "elementos": [
            _el("product name", "nome do produto", ".inventory_details_name", "text"),
            _el("product price", "preço do produto", ".inventory_details_price", "text"),
            _el("add to cart button", "botão adicionar ao carrinho", "#add-to-cart", "button"),
            _el("remove button", "botão remover", "#remove", "button"),
            _el("back to products button", "botão voltar para produtos", "#back-to-products", "button"),
        ],
    }

    carrinho = telas["Your Cart"]
    carrinho["elementos"] += [
        _el("continue shopping button", "botão continuar comprando", "#continue-shopping", "button"),
        _el("cart item", "item do carrinho", ".cart_item", "text"),
        _el("cart item name", "nome do item no carrinho", ".inventory_item_name", "text"),
        _el("remove backpack button", "botão remover mochila", "#remove-sauce-labs-backpack", "button"),
        _el("remove bike light button", "botão remover lanterna", "#remove-sauce-labs-bike-light", "button"),
    ]

    info = telas["Checkout: Your Information"]
    info["elementos"] += [
        _el("cancel button", "botão cancelar", "#cancel", "button"),
        _el("first name required error", "erro primeiro nome obrigatório", ".error-message-container", "text",
            "Error: First Name is required"),
        _el("last name required error", "erro último nome obrigatório", ".error-message-container", "text",
            "Error: Last Name is required"),
        _el("postal code required error", "erro CEP obrigatório", ".error-message-container", "text",
            "Error: Postal Code is required"),
    ]

    resumo = telas["Checkout: Overview"]
    resumo["elementos"] += [
        _el("cancel button", "botão cancelar", "#cancel", "button"),
        _el("item name", "nome do item", ".inventory_item_name", "text"),
        _el("item total", "subtotal dos itens", ".summary_subtotal_label", "text"),
        _el("tax", "imposto", ".summary_tax_label", "text"),
        _el("total", "total do pedido", ".summary_total_label", "text"),
    ]
    return list(telas.values())


TELAS_TREINO = _montar_telas_treino()

# --- plan helpers ------------------------------------------------------------
LOGIN = [
    {"action": "type", "selector": "#user-name", "text": "standard_user"},
    {"action": "type", "selector": "#password", "text": "secret_sauce"},
    {"action": "click", "selector": "#login-button"},
]
type_ = lambda s, t: {"action": "type", "selector": s, "text": t}
click = lambda s: {"action": "click", "selector": s}
contem = lambda s, t: {"action": "should_contain", "selector": s, "text": t}
visivel = lambda s: {"action": "should_be_visible", "selector": s}
nao_existe = lambda s: {"action": "should_not_exist", "selector": s}
url = lambda t: {"action": "url_include", "text": t}
select = lambda s, t: {"action": "select", "selector": s, "text": t}
ate_checkout = lambda slug: LOGIN + [click(f"#add-to-cart-{slug}"), click("#shopping_cart_container"), click("#checkout")]


def _c(id_, semente, it, passos, proximo=False):
    """Scenario: id, seed description (PT, used to write requirements), test name, steps."""
    return {"id": id_, "semente": semente, "proximo": proximo,
            "plano": {"describe": semente, "tests": [{"it": it, "steps": passos}]}}


def _montar_cenarios() -> list[dict]:
    c = [
        _c("login_usuario_vazio", "Login sem informar o nome de usuário exibe 'Epic sadface: Username is required'",
           "deve exigir o nome de usuário", [type_("#password", "secret_sauce"), click("#login-button"),
                                             contem(".error-message-container", "Epic sadface: Username is required")], True),
        _c("login_senha_vazia", "Login sem informar a senha exibe 'Epic sadface: Password is required'",
           "deve exigir a senha", [type_("#user-name", "standard_user"), click("#login-button"),
                                   contem(".error-message-container", "Epic sadface: Password is required")], True),
        _c("login_tudo_vazio", "Clicar em Login com usuário e senha vazios exibe 'Epic sadface: Username is required'",
           "deve exigir as credenciais", [click("#login-button"),
                                          contem(".error-message-container", "Epic sadface: Username is required")], True),
        _c("login_fechar_erro", "Fechar a mensagem de erro do login pelo botão X",
           "deve fechar a mensagem de erro", [click("#login-button"), visivel(".error-button"),
                                              click(".error-button"), nao_existe(".error-button")], True),
        _c("logout", "Sair do sistema pelo menu lateral (Logout) e voltar à tela de login",
           "deve encerrar a sessão", LOGIN + [click("#react-burger-menu-btn"), click("#logout_sidebar_link"),
                                              visivel("#login-button")]),
        _c("reset_estado", "Reiniciar o estado da aplicação (Reset App State) esvazia o carrinho",
           "deve esvaziar o carrinho ao reiniciar o estado", LOGIN + [
               click("#add-to-cart-sauce-labs-backpack"), contem(".shopping_cart_badge", "1"),
               click("#react-burger-menu-btn"), click("#reset_sidebar_link"), nao_existe(".shopping_cart_badge")]),
        _c("menu_todos_itens", "Voltar do carrinho para a lista de produtos pelo item 'All Items' do menu",
           "deve voltar para a lista de produtos", LOGIN + [
               click("#shopping_cart_container"), url("/cart.html"), click("#react-burger-menu-btn"),
               click("#inventory_sidebar_link"), url("/inventory.html")]),
        _c("carrinho_vazio", "Abrir o carrinho sem produtos adicionados mostra o carrinho vazio",
           "deve exibir o carrinho vazio", LOGIN + [click("#shopping_cart_container"), url("/cart.html"),
                                                    nao_existe(".cart_item")]),
        _c("continuar_comprando", "Voltar do carrinho para os produtos pelo botão Continue Shopping",
           "deve voltar para a lista de produtos", LOGIN + [click("#shopping_cart_container"),
                                                            click("#continue-shopping"), url("/inventory.html")]),
        _c("dois_produtos_contador", "Adicionar a mochila e a lanterna ao carrinho atualiza o contador para 2",
           "deve exibir 2 itens no contador", LOGIN + [
               click("#add-to-cart-sauce-labs-backpack"), click("#add-to-cart-sauce-labs-bike-light"),
               contem(".shopping_cart_badge", "2")]),
        _c("remover_do_carrinho", "Remover a mochila na tela do carrinho deixa o carrinho vazio",
           "deve remover o item do carrinho", LOGIN + [
               click("#add-to-cart-sauce-labs-backpack"), click("#shopping_cart_container"),
               click("#remove-sauce-labs-backpack"), nao_existe(".cart_item")]),
        _c("cancelar_informacoes", "Cancelar o checkout na tela Your Information volta para o carrinho",
           "deve voltar para o carrinho", ate_checkout("sauce-labs-backpack") + [click("#cancel"), url("/cart.html")]),
        _c("cancelar_resumo", "Cancelar o pedido na tela Checkout: Overview volta para a lista de produtos",
           "deve voltar para os produtos", ate_checkout("sauce-labs-bike-light") + [
               type_("#first-name", "Maria"), type_("#last-name", "Souza"), type_("#postal-code", "30130-000"),
               click("#continue"), click("#cancel"), url("/inventory.html")], True),
        _c("erro_sobrenome", "Continuar o checkout sem o último nome exibe 'Error: Last Name is required'",
           "deve exigir o último nome", ate_checkout("sauce-labs-onesie") + [
               type_("#first-name", "João"), type_("#postal-code", "70040-010"), click("#continue"),
               contem(".error-message-container", "Error: Last Name is required")]),
        _c("erro_cep", "Continuar o checkout sem o CEP exibe 'Error: Postal Code is required'",
           "deve exigir o CEP", ate_checkout("sauce-labs-bolt-t-shirt") + [
               type_("#first-name", "Ana"), type_("#last-name", "Lima"), click("#continue"),
               contem(".error-message-container", "Error: Postal Code is required")]),
        _c("erro_primeiro_nome", "Continuar o checkout sem o primeiro nome exibe 'Error: First Name is required'",
           "deve exigir o primeiro nome", ate_checkout("sauce-labs-fleece-jacket") + [
               type_("#last-name", "Costa"), type_("#postal-code", "40020-000"), click("#continue"),
               contem(".error-message-container", "Error: First Name is required")]),
        _c("voltar_inicio_pos_compra", "Após finalizar a compra, o botão Back Home volta para os produtos com o carrinho vazio",
           "deve voltar para os produtos com o carrinho vazio", ate_checkout("sauce-labs-onesie") + [
               type_("#first-name", "Pedro"), type_("#last-name", "Alves"), type_("#postal-code", "80010-000"),
               click("#continue"), click("#finish"), click("#back-to-products"), url("/inventory.html"),
               nao_existe(".shopping_cart_badge")], True),
    ]
    ordenacoes = [("az", "Name (A to Z)"), ("za", "Name (Z to A)"), ("lohi", "Price (low to high)"),
                  ("hilo", "Price (high to low)")]
    for valor, rotulo in ordenacoes:
        c.append(_c(f"ordenar_{valor}", f"Ordenar a lista de produtos por '{rotulo}'",
                    f"deve ordenar por {rotulo}", LOGIN + [select(".product_sort_container", rotulo),
                                                           contem(".active_option", rotulo)]))
    for slug, nome, link, preco, total in PRODUTOS:
        pt = PT_PRODUTO[slug]
        c += [
            _c(f"adicionar_{slug}", f"Adicionar o produto '{nome}' ({pt}) ao carrinho atualiza o contador para 1",
               "deve exibir 1 item no contador", LOGIN + [click(f"#add-to-cart-{slug}"), contem(".shopping_cart_badge", "1")]),
            _c(f"remover_lista_{slug}", f"Remover o produto '{nome}' ({pt}) na lista de produtos esvazia o contador",
               "deve remover o produto do carrinho", LOGIN + [click(f"#add-to-cart-{slug}"), click(f"#remove-{slug}"),
                                                             nao_existe(".shopping_cart_badge")]),
            _c(f"detalhes_{slug}", f"Abrir os detalhes do produto '{nome}' ({pt}) mostra o nome e o preço ${preco}",
               "deve exibir os detalhes do produto", LOGIN + [click(f"#{link}"), url("/inventory-item.html"),
                                                             contem(".inventory_details_name", nome),
                                                             contem(".inventory_details_price", preco)]),
            _c(f"carrinho_{slug}", f"O produto '{nome}' ({pt}) adicionado aparece na tela Your Cart",
               "deve exibir o produto no carrinho", LOGIN + [click(f"#add-to-cart-{slug}"), click("#shopping_cart_container"),
                                                            url("/cart.html"), contem(".inventory_item_name", nome)]),
            _c(f"resumo_{slug}", f"A tela Checkout: Overview mostra o total de ${total} para o produto '{nome}' ({pt})",
               "deve exibir o total do pedido", ate_checkout(slug) + [
                   type_("#first-name", "Carla"), type_("#last-name", "Dias"), type_("#postal-code", "01310-100"),
                   click("#continue"), url("/checkout-step-two.html"), contem(".inventory_item_name", nome),
                   contem(".summary_total_label", f"Total: ${total}")], True),
        ]
    c += [
        _c("detalhes_voltar", "Voltar da página de detalhes do produto para a lista pelo botão Back to products",
           "deve voltar para a lista de produtos", LOGIN + [click("#item_4_title_link"), click("#back-to-products"),
                                                            url("/inventory.html")]),
        _c("detalhes_adicionar", "Adicionar um produto ao carrinho a partir da página de detalhes",
           "deve adicionar o produto pela página de detalhes", LOGIN + [click("#item_0_title_link"), click("#add-to-cart"),
                                                                        contem(".shopping_cart_badge", "1"), visivel("#remove")]),
    ]
    return c


CENARIOS = _montar_cenarios()
