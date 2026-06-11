import chromadb
from chromadb.config import Settings as ChromaSettings
from typing import List, Optional
from functools import lru_cache
from app.config import settings


@lru_cache(maxsize=1)
def get_chroma_client() -> chromadb.Client:
    """
    Initialize ChromaDB persistent client (file-based, no server needed).
    """
    client = chromadb.PersistentClient(
        path=settings.CHROMA_PATH,
        settings=ChromaSettings(anonymized_telemetry=False),
    )
    return client


def get_collection(user_id: str):
    """
    Get or create a ChromaDB collection per user.
    Each user gets their own isolated collection.
    """
    client = get_chroma_client()
    collection_name = f"user_{user_id.replace('-', '_')}"
    collection = client.get_or_create_collection(
        name=collection_name,
        metadata={"hnsw:space": "cosine"},
    )
    return collection


def add_chunks(
    user_id: str,
    chunks: List[dict],
    embeddings: List[List[float]],
) -> None:
    """
    Add chunks with embeddings to ChromaDB.
    chunks: list of {id, text, metadata}
    """
    if not chunks:
        return

    collection = get_collection(user_id)

    ids = [c["id"] for c in chunks]
    documents = [c["text"] for c in chunks]
    metadatas = [c["metadata"] for c in chunks]

    collection.add(
        ids=ids,
        documents=documents,
        embeddings=embeddings,
        metadatas=metadatas,
    )


def query_chunks(
    user_id: str,
    query_embedding: List[float],
    top_k: int,
    document_ids: Optional[List[str]] = None,
) -> List[dict]:
    """
    Query ChromaDB for top_k most relevant chunks.
    Optionally filter by specific document_ids.
    Returns list of {id, text, metadata, distance}.
    """
    collection = get_collection(user_id)

    # Check if collection has any documents
    count = collection.count()
    if count == 0:
        return []

    where_filter = None
    if document_ids:
        if len(document_ids) == 1:
            where_filter = {"document_id": {"$eq": document_ids[0]}}
        else:
            where_filter = {"document_id": {"$in": document_ids}}

    query_params = {
        "query_embeddings": [query_embedding],
        "n_results": min(top_k, count),
        "include": ["documents", "metadatas", "distances"],
    }

    if where_filter:
        query_params["where"] = where_filter

    results = collection.query(**query_params)

    chunks = []
    if results and results["ids"] and results["ids"][0]:
        for i, chunk_id in enumerate(results["ids"][0]):
            chunks.append({
                "id": chunk_id,
                "text": results["documents"][0][i],
                "metadata": results["metadatas"][0][i],
                "distance": results["distances"][0][i],
            })

    return chunks


def delete_document_chunks(user_id: str, document_id: str) -> None:
    """
    Delete all chunks belonging to a specific document.
    Called when a document is deleted.
    """
    collection = get_collection(user_id)
    count = collection.count()
    if count == 0:
        return

    collection.delete(
        where={"document_id": {"$eq": document_id}}
    )


def get_document_chunk_count(user_id: str, document_id: str) -> int:
    """
    Count how many chunks exist for a document.
    """
    collection = get_collection(user_id)
    results = collection.get(
        where={"document_id": {"$eq": document_id}},
        include=[],
    )
    return len(results["ids"]) if results["ids"] else 0