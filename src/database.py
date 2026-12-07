import os
import shutil
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain_core.documents import Document
from dotenv import load_dotenv

load_dotenv()

CHROMA_PATH = os.path.join(os.path.dirname(__file__), "..", "chroma_db")


def obter_embeddings():
    return OpenAIEmbeddings(model="text-embedding-3-small")


def inicializar_banco_ids(dados_mapeamento: list[dict]):
    """
    Receives a list of dicts with screen element mappings and saves them to ChromaDB.
    Clears the existing database before indexing to avoid duplicate IDs.
    """
    if os.path.exists(CHROMA_PATH):
        print("Clearing existing vector database...")
        shutil.rmtree(CHROMA_PATH)

    documentos = []
    for item in dados_mapeamento:
        conteudo = (
            f"Screen: {item['tela']} | "
            f"Element: {item['elemento']} -> "
            f"Cypress selector: {item['seletor']}"
        )
        doc = Document(
            page_content=conteudo,
            metadata={"tela": item["tela"], "elemento": item["elemento"]},
        )
        documentos.append(doc)

    db = Chroma.from_documents(
        documents=documentos,
        embedding=obter_embeddings(),
        persist_directory=CHROMA_PATH,
    )
    print(f"{len(documentos)} interface elements indexed in ChromaDB.")
    return db


def buscar_contexto_id(query: str, k: int = 3) -> str:
    """Retrieves the k most similar RAG fragments for the given query."""
    db = Chroma(
        persist_directory=CHROMA_PATH,
        embedding_function=obter_embeddings(),
    )
    resultados = db.similarity_search(query, k=k)
    return "\n".join([doc.page_content for doc in resultados])


# ---------------------------------------------------------------------------
# v2: screen-level chunks + navigation-flow expansion (see src/knowledge_base.py)
# ---------------------------------------------------------------------------
import unicodedata

CHROMA_PATH_V2 = os.path.join(os.path.dirname(__file__), "..", "chroma_db_v2")


def _normalizar(texto: str) -> str:
    texto = unicodedata.normalize("NFKD", texto.lower())
    return "".join(c for c in texto if not unicodedata.combining(c))


def _abrir_colecao(colecao: str) -> Chroma:
    return Chroma(collection_name=colecao, persist_directory=CHROMA_PATH_V2,
                  embedding_function=obter_embeddings(),
                  collection_metadata={"hnsw:space": "cosine"})


def inicializar_banco_v2(telas: list[dict], colecao: str = "saucedemo"):
    """Indexes one document per screen. Recreates only the given collection."""
    import json
    db = _abrir_colecao(colecao)
    db.delete_collection()
    db = _abrir_colecao(colecao)
    from src.knowledge_base import texto_indexado
    documentos = [
        Document(page_content=texto_indexado(t),
                 metadata={"tela": t["tela"], "ordem": t["ordem"], "json": json.dumps(t)})
        for t in telas
    ]
    db.add_documents(documentos, ids=[f"{colecao}:{t['tela']}" for t in telas])
    print(f"{len(documentos)} screens indexed in ChromaDB (collection '{colecao}').")
    return db


def buscar_telas_v2(query: str, colecao: str = "saucedemo", k: int = 4,
                    margem: float = 0.08, bonus_lexico: float = 0.15) -> list[dict]:
    """Returns the screens relevant to the requirement, ordered by navigation flow.

    1. Semantic score per screen, plus a bonus when one of the screen names appears
       literally in the requirement (requirements quote screen names, e.g. "Your Cart").
    2. Keeps the best screen and every screen within `margem` of it.
    3. Adds the screens on the navigation path to each selected one (`anterior` chain),
       since an E2E test has to go through them to get there.
    """
    import json
    db = _abrir_colecao(colecao)
    resultados = db.similarity_search_with_score(query, k=k)
    q = _normalizar(query)

    pontuados = []
    for doc, distancia in resultados:
        score = 1 - distancia
        tela = json.loads(doc.metadata["json"])
        if any(_normalizar(n) in q for n in tela["nomes"]):
            score += bonus_lexico
        pontuados.append((score, tela))
    pontuados.sort(key=lambda x: x[0], reverse=True)

    melhor = pontuados[0][0]
    selecionadas = {t["tela"]: t for s, t in pontuados if s >= melhor - margem}
    return com_telas_anteriores(selecionadas, db)


def com_telas_anteriores(selecionadas: dict, db: Chroma) -> list[dict]:
    """Adds the screens on the navigation path to each selected screen, ordered by flow."""
    import json
    todas = {t["tela"]: t for t in (json.loads(m["json"]) for m in db.get(include=["metadatas"])["metadatas"])}
    for tela in list(selecionadas.values()):
        anterior = tela.get("anterior")
        while anterior and anterior not in selecionadas:
            selecionadas[anterior] = todas[anterior]
            anterior = todas[anterior].get("anterior")
    return sorted(selecionadas.values(), key=lambda t: t["ordem"])
