import os
import re
import time
import openpyxl
from src.database import inicializar_banco_ids
from src.graph import app

SPECS_DIR = os.path.join(os.path.dirname(__file__), "..", "specs")
EXCEL_PATH = os.getenv(
    "EXCEL_PATH",
    os.path.join(os.path.dirname(__file__), "..", "data", "Execucao_Experimento.xlsx"),
)

# Column indices in the LangGraph sheet (1-based)
COL_DESCRICAO   = 3
COL_EXEC        = 5
COL_LLM         = 6
COL_CORRETUDE   = 7
COL_COMPLETUDE  = 8
COL_TEMPO       = 9
COL_INTERVENCAO = 10

SAUCEDEMO_MAPPING = [
    {"tela": "Login",       "elemento": "username field",                    "seletor": "id: user-name"},
    {"tela": "Login",       "elemento": "password field",                    "seletor": "id: password"},
    {"tela": "Login",       "elemento": "login button",                      "seletor": "id: login-button"},
    {"tela": "Login",       "elemento": "wrong credentials error message",   "seletor": "error-message-container error: Epic sadface: Username and password do not match any user in this service"},
    {"tela": "Login",       "elemento": "locked user error message",         "seletor": "error-message-container error: Epic sadface: Sorry, this user has been locked out."},
    {"tela": "Products",    "elemento": "add backpack to cart button",       "seletor": "id: add-to-cart-sauce-labs-backpack"},
    {"tela": "Products",    "elemento": "shopping cart icon",                "seletor": "id: shopping_cart_container"},
    {"tela": "Your Cart",   "elemento": "checkout button",                   "seletor": "id: checkout"},
    {"tela": "Checkout: Your Information", "elemento": "first name field",   "seletor": "id: first-name"},
    {"tela": "Checkout: Your Information", "elemento": "last name field",    "seletor": "id: last-name"},
    {"tela": "Checkout: Your Information", "elemento": "postal code field",  "seletor": "id: postal-code"},
    {"tela": "Checkout: Your Information", "elemento": "continue button",    "seletor": "id: continue"},
    {"tela": "Checkout: Overview",         "elemento": "finish button",      "seletor": "id: finish"},
    {"tela": "Checkout: Complete!",        "elemento": "success header",     "seletor": "Complete-Header: Thank you for your order!"},
    {"tela": "Checkout: Complete!",        "elemento": "dispatch text",      "seletor": "Complete-Text: Your order has been dispatched, and will arrive just as fast as the pony can get there!"},
    {"tela": "Checkout: Complete!",        "elemento": "back to home button","seletor": "id: back-to-products"},
]


def preparar_banco_saucedemo():
    print("Indexing SauceDemo element ID mapping in ChromaDB...")
    inicializar_banco_ids(SAUCEDEMO_MAPPING)


def extrair_spec(resposta: str) -> str:
    """Extracts only the code block from the LLM response."""
    match = re.search(r"```(?:javascript|js)?\n(.*?)```", resposta, re.DOTALL)
    if match:
        return match.group(1).strip()

    linhas = resposta.splitlines()
    idx_inicio = next((i for i, l in enumerate(linhas) if l.strip().startswith("describe")), None)
    idx_fim = next((i for i, l in reversed(list(enumerate(linhas))) if l.strip() == "})"), None)
    if idx_inicio is not None and idx_fim is not None:
        return "\n".join(linhas[idx_inicio:idx_fim + 1])

    return resposta


def salvar_spec(spec: str, nome: str) -> str:
    """Saves the spec to a .cy.js file and returns its path."""
    os.makedirs(SPECS_DIR, exist_ok=True)
    caminho = os.path.join(SPECS_DIR, f"{nome}.cy.js")
    with open(caminho, "w", encoding="utf-8") as f:
        f.write(spec)
    return caminho


def calcular_metricas(spec: str) -> dict:
    """Calculates metrics from the generated spec content."""
    linhas = spec.splitlines()
    num_linhas = len(linhas)

    linhas_codigo = [l for l in linhas if not l.strip().startswith("//")]
    codigo = "\n".join(linhas_codigo)

    ids_encontrados = set(re.findall(r"cy\.get\(['\"]#([\w-]+)['\"]", codigo))
    num_ids = len(ids_encontrados)
    num_passos = sum(1 for l in linhas_codigo if ".click(" in l or ".type(" in l)

    return {"linhas": num_linhas, "ids": num_ids, "passos": num_passos}


def rodar_experimento(requisito_teste: str, provedor: str, nome_spec: str = None):
    print(f"\n[LLM: {provedor.upper()}] Generating script...")

    dados_iniciais = {
        "requisito": requisito_teste,
        "provedor_llm": provedor,
        "erros_encontrados": [],
        "contexto_rag": "",
        "script_cypress": "",
    }

    inicio = time.time()
    resultado_final = app.invoke(dados_iniciais)
    tempo_total = time.time() - inicio

    spec = extrair_spec(resultado_final["script_cypress"])
    nome = nome_spec or provedor.lower()
    caminho = salvar_spec(spec, nome)
    metricas = calcular_metricas(spec)

    print(f"   Spec: {caminho}")
    print(f"   Time: {tempo_total:.2f}s | Lines: {metricas['linhas']} | IDs: {metricas['ids']} | Steps: {metricas['passos']}")

    return {"provedor": provedor.upper(), "tempo": tempo_total, **metricas}


def rodar_planilha():
    wb = openpyxl.load_workbook(EXCEL_PATH)
    ws = wb["LangGraph"]

    linhas = [
        row for row in ws.iter_rows(min_row=2)
        if row[COL_DESCRICAO - 1].value and row[COL_LLM - 1].value
    ]

    print(f"\n{len(linhas)} experiments found in LangGraph sheet")

    for idx, row in enumerate(linhas, start=1):
        descricao     = row[COL_DESCRICAO - 1].value or ""
        num_exec      = row[COL_EXEC - 1].value
        llm_raw       = str(row[COL_LLM - 1].value).strip()
        corretude_ex  = row[COL_CORRETUDE - 1].value or ""
        completude_ex = row[COL_COMPLETUDE - 1].value or ""

        provedor = "openai" if "open" in llm_raw.lower() else "llama"

        key_match = re.match(r"^((?:RF|HU)\d+)", descricao.strip())
        spec_key  = key_match.group(1) if key_match else f"exp{idx}"
        nome_spec = f"{spec_key}_{provedor}_exec{int(num_exec)}"

        print(f"\n[{idx:02d}/{len(linhas)}] {nome_spec} ({llm_raw})")

        resultado = rodar_experimento(descricao, provedor, nome_spec=nome_spec)

        m_ids = re.search(r"Total de elementos na tela que compõe o requisito:\s*(\d+)", corretude_ex)
        total_ids_esp = m_ids.group(1) if m_ids else ""

        m_passos = re.search(r"Quantidade total de passos esperados:\s*(\d+)", completude_ex)
        total_passos_esp = m_passos.group(1) if m_passos else ""

        row_num = row[0].row
        ws.cell(row=row_num, column=COL_CORRETUDE).value = (
            f"IDs dos elementos incluídos corretamente no script: {resultado['ids']}\n"
            f"Total de elementos na tela que compõe o requisito: {total_ids_esp}"
        )
        ws.cell(row=row_num, column=COL_COMPLETUDE).value = (
            f"Quantidade de passos gerados corretamente: {resultado['passos']}\n"
            f"Quantidade total de passos esperados: {total_passos_esp}"
        )
        ws.cell(row=row_num, column=COL_TEMPO).value = round(resultado["tempo"], 2)
        ws.cell(row=row_num, column=COL_INTERVENCAO).value = (
            f"Total de linhas alteradas manualmente: \n"
            f"Total de linhas geradas: {resultado['linhas']}"
        )

        wb.save(EXCEL_PATH)
        print(f"   Spreadsheet saved (row {row_num})")

    print(f"\n{len(linhas)} experiments completed.")
    print(f"Spreadsheet: {EXCEL_PATH}")
    print(f"Specs: {os.path.abspath(SPECS_DIR)}")


if __name__ == "__main__":
    preparar_banco_saucedemo()
    rodar_planilha()
