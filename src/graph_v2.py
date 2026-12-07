"""LangGraph pipeline v2.

    recuperar_rag -> gerar_script -> validar --(errors, attempts left)--> gerar_script
                                           \\-> END

- recuperar_rag: screen-level retrieval + navigation-flow expansion (database.buscar_telas_v2)
- gerar_script: prompt v2 (prompts.py), in 'livre' (code) or 'estruturado' (JSON plan) mode
- validar: static checks (validacao.py); in 'livre' mode the errors go back to the model
  as a repair message, up to `max_reparos` times

v3 (dados_teste=True): test data retrieved for the requirement (knowledge_base.selecionar_dados_teste)
and, after generation, one repair driven by the Cypress run on the real site
(reparar_por_execucao, called in batch by main_v2).

The v1 pipeline (src/graph.py) is kept unchanged to reproduce the original experiment.
"""
import json
import os
import time
from typing import TypedDict

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, START, END

from src.database import buscar_telas_v2
from src.estruturado import montar_schema, renderizar
from src.knowledge_base import BASE_URL
from src.prompts import formatar_contexto, montar_mensagens, mensagem_reparo, mensagem_reparo_execucao
from src.validacao import extrair_codigo, validar_script

load_dotenv()

# Local models served by llama-server (scripts/iniciar_slms.sh), one port per model.
# *-ft are the fine-tuned versions exported by finetune/finetune_colab.ipynb.
PORTAS_LOCAIS = {
    "gemma": 8081,          # Gemma 3 270M-it
    "qwen": 8082,           # Qwen2.5 0.5B-Instruct
    "qwen-coder": 8083,     # Qwen2.5-Coder 0.5B-Instruct
    "gemma-ft": 8084,
    "qwen-ft": 8085,
    "qwen-coder-ft": 8086,
    # base models under another name, for the zero-shot ablation (same prompt as the *-ft models)
    "qwen-zs": 8087,
    "qwen-coder-zs": 8088,
}

# Same decoding for every model in v2. Low temperature + mild repeat penalty to avoid
# the repetition loops seen with the SLMs in v1.
GERACAO = {"temperature": 0.2, "top_p": 0.9, "max_tokens": 1200}
REPEAT_PENALTY = 1.1


def obter_llm(provedor: str, schema: dict | None = None) -> ChatOpenAI:
    if provedor == "openai":
        kwargs = {}
        if schema:
            kwargs["model_kwargs"] = {"response_format": {
                "type": "json_schema", "json_schema": {"name": "plano", "schema": schema, "strict": False}}}
        return ChatOpenAI(model="gpt-4.1", **GERACAO, **kwargs)
    if provedor == "llama":
        return ChatOpenAI(base_url="https://openrouter.ai/api/v1", api_key=os.getenv("OPENROUTER_API_KEY"),
                          model="meta-llama/llama-4-maverick", **GERACAO)
    if provedor in PORTAS_LOCAIS:
        extra = {"repeat_penalty": REPEAT_PENALTY}
        if schema:
            extra["json_schema"] = schema  # llama-server converts it to a GBNF grammar
        return ChatOpenAI(base_url=f"http://127.0.0.1:{PORTAS_LOCAIS[provedor]}/v1",
                          api_key="sk-no-key-required", model="local", extra_body=extra, **GERACAO)
    raise ValueError(f"Unknown provider: {provedor}")


class EstadoV2(TypedDict, total=False):
    requisito: str
    provedor_llm: str
    modo: str               # "livre" | "estruturado"
    max_reparos: int
    exemplos: bool
    dados_teste: bool
    telas: list
    contexto_rag: str
    resposta_bruta: str
    script_cypress: str
    erros: list
    erros_iniciais: list
    tentativas: int
    erro_execucao: str      # Cypress failure fed back by reparar_por_execucao


def no_recuperar_rag(state: EstadoV2):
    telas = buscar_telas_v2(state["requisito"])
    return {"telas": telas, "contexto_rag": formatar_contexto(telas, state["requisito"] if state.get("dados_teste") else None),
            "tentativas": 0}


def no_gerar_script(state: EstadoV2):
    modo = state.get("modo", "livre")
    tentativa = state.get("tentativas", 0)
    print(f"[LLM v2] {state['provedor_llm']} / {modo} / attempt {tentativa + 1}")

    mensagens = montar_mensagens(modo, state["contexto_rag"], state["requisito"], state.get("exemplos", True),
                                 state.get("dados_teste", False))
    if state.get("erro_execucao"):
        mensagens += [("assistant", state["resposta_bruta"]),
                      ("user", mensagem_reparo_execucao(state["erro_execucao"], modo))]
    elif tentativa > 0 and modo == "livre":
        mensagens += [("assistant", state["resposta_bruta"]), ("user", mensagem_reparo(state["erros"]))]

    schema = montar_schema(state["telas"]) if modo == "estruturado" else None
    resposta = obter_llm(state["provedor_llm"], schema).invoke(mensagens).content

    if modo == "estruturado":
        try:
            script = renderizar(json.loads(extrair_json(resposta)), BASE_URL)
        except (json.JSONDecodeError, KeyError, TypeError) as e:
            script = f"// invalid plan: {e}\n// {resposta[:500]}"
    else:
        script = extrair_codigo(resposta)
    return {"resposta_bruta": resposta, "script_cypress": script, "tentativas": tentativa + 1}


def extrair_json(texto: str) -> str:
    ini, fim = texto.find("{"), texto.rfind("}")
    return texto[ini:fim + 1] if ini >= 0 and fim > ini else texto


def no_validar(state: EstadoV2):
    permitidos = {e["seletor"] for t in state["telas"] for e in t["elementos"]}
    erros = validar_script(state["script_cypress"], permitidos, BASE_URL)
    saida = {"erros": erros}
    if state["tentativas"] == 1:
        saida["erros_iniciais"] = erros
    return saida


def decidir_reparo(state: EstadoV2):
    if state["erros"] and state["tentativas"] <= state.get("max_reparos", 1):
        return "gerar_script"
    return END


workflow = StateGraph(EstadoV2)
workflow.add_node("recuperar_rag", no_recuperar_rag)
workflow.add_node("gerar_script", no_gerar_script)
workflow.add_node("validar", no_validar)
workflow.add_edge(START, "recuperar_rag")
workflow.add_edge("recuperar_rag", "gerar_script")
workflow.add_edge("gerar_script", "validar")
workflow.add_conditional_edges("validar", decidir_reparo, ["gerar_script", END])

app_v2 = workflow.compile()


def gerar(requisito: str, provedor: str, modo: str = "livre", max_reparos: int = 1,
          exemplos: bool = True, dados_teste: bool = False) -> dict:
    inicio = time.time()
    estado = app_v2.invoke({"requisito": requisito, "provedor_llm": provedor, "modo": modo,
                            "max_reparos": max_reparos, "exemplos": exemplos, "dados_teste": dados_teste})
    estado["tempo"] = time.time() - inicio
    return estado


def reparar_por_execucao(requisito: str, provedor: str, modo: str, resposta_bruta: str, erro_cypress: str,
                         exemplos: bool = True, dados_teste: bool = True) -> dict:
    """One repair of a spec that failed on Cypress: the failure goes back to the model together
    with its previous answer. The new spec is kept only if it passes the static checks
    (aceito=False otherwise, and the caller keeps the original spec)."""
    inicio = time.time()
    estado = {"requisito": requisito, "provedor_llm": provedor, "modo": modo, "exemplos": exemplos,
              "dados_teste": dados_teste, "resposta_bruta": resposta_bruta, "erro_execucao": erro_cypress}
    estado.update(no_recuperar_rag(estado))
    estado["tentativas"] = 1
    estado.update(no_gerar_script(estado))
    estado.update(no_validar(estado))
    estado["aceito"] = not estado["erros"]
    estado["tempo"] = time.time() - inicio
    return estado
