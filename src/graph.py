import os
from typing import TypedDict, List
from dotenv import load_dotenv

from langgraph.graph import StateGraph, START, END
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

from src.database import buscar_contexto_id

load_dotenv()


class AgentState(TypedDict):
    requisito: str
    provedor_llm: str
    contexto_rag: str
    script_cypress: str
    erros_encontrados: List[str]


llm_openai = ChatOpenAI(
    model="gpt-4.1",
    temperature=0.7,
    top_p=1.0,
    frequency_penalty=0.1,
    presence_penalty=0.0,
)

llm_llama = ChatOpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY"),
    model="meta-llama/llama-4-maverick",
    temperature=0.7,
    top_p=1.0,
)

# Local SLMs served by llama.cpp (llama-server, OpenAI-compatible API), one port per model
SLM_PORTS = {"gemma": 8081, "qwen": 8082}


def _llm_local(porta: int):
    return ChatOpenAI(
        base_url=f"http://127.0.0.1:{porta}/v1",
        api_key="sk-no-key-required",
        model="local",
        temperature=0.7,
        top_p=1.0,
        max_tokens=1500,
    )


llm_gemma = _llm_local(SLM_PORTS["gemma"])  # Gemma 3 270M-it
llm_qwen = _llm_local(SLM_PORTS["qwen"])    # Qwen2.5 0.5B-instruct

# Prompt structure as described in Listing 1 of the paper
PROMPT_TEMPLATE = ChatPromptTemplate.from_messages([
    ("system", (
        "You are a QA Engineer specialized in Cypress. "
        "Generate E2E test scripts in JavaScript for the provided requirement.\n"
        "MANDATORY RULE: Use EXCLUSIVELY the selectors listed below, retrieved from "
        "the application knowledge base. Do not use alternative selectors such as "
        "[data-test], .class or others not listed.\n\n"
        "Retrieved RAG context:\n{contexto_rag}"
    )),
    ("user", "Requirement: {requisito}"),
])


def no_recuperar_rag(state: AgentState):
    """Retrieves the k=3 most relevant RAG fragments for the requirement."""
    print("\n[RAG Node] Searching for matching interface selectors...")
    contexto = buscar_contexto_id(state["requisito"], k=3)
    return {"contexto_rag": contexto}


def no_gerar_script(state: AgentState):
    """Invokes the selected LLM with the RAG context and generates the Cypress script."""
    print(f"\n[LLM Node] Generating script with: {state['provedor_llm'].upper()}")

    if state["provedor_llm"].lower() == "openai":
        llm = llm_openai
    elif state["provedor_llm"].lower() == "llama":
        llm = llm_llama
    elif state["provedor_llm"].lower() == "gemma":
        llm = llm_gemma
    elif state["provedor_llm"].lower() == "qwen":
        llm = llm_qwen
    else:
        raise ValueError("Invalid LLM provider. Choose 'openai', 'llama', 'gemma' or 'qwen'.")

    chain = PROMPT_TEMPLATE | llm
    resposta = chain.invoke({
        "contexto_rag": state["contexto_rag"],
        "requisito": state["requisito"],
    })
    return {"script_cypress": resposta.content}


workflow = StateGraph(AgentState)
workflow.add_node("recuperar_rag", no_recuperar_rag)
workflow.add_node("gerar_script", no_gerar_script)
workflow.add_edge(START, "recuperar_rag")
workflow.add_edge("recuperar_rag", "gerar_script")
workflow.add_edge("gerar_script", END)

app = workflow.compile()
