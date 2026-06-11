from typing import List
from app.rag.embedder import embed_query
from app.rag.vector_store import query_chunks
from app.config import settings


def retrieve_relevant_chunks(
    user_id: str,
    question: str,
    top_k: int = None,
    document_ids: List[str] = None,
) -> List[dict]:
    """
    Full RAG retrieval pipeline:
    1. Embed the question
    2. Query ChromaDB for top_k similar chunks
    3. Return chunks with metadata
    """
    if top_k is None:
        top_k = settings.RETRIEVAL_TOP_K

    query_embedding = embed_query(question)

    chunks = query_chunks(
        user_id=user_id,
        query_embedding=query_embedding,
        top_k=top_k,
        document_ids=document_ids,
    )

    return chunks


def format_context(chunks: List[dict]) -> str:
    """
    Format retrieved chunks into a single context string for the LLM.
    """
    if not chunks:
        return ""

    parts = []
    for i, chunk in enumerate(chunks):
        filename = chunk["metadata"].get("filename", "Unknown")
        parts.append(f"[Source {i+1}: {filename}]\n{chunk['text']}")

    return "\n\n---\n\n".join(parts)


def extract_sources(chunks: List[dict]) -> List[dict]:
    """
    Extract unique source references from retrieved chunks.
    Returns list of {document_id, filename, snippet}.
    """
    seen = set()
    sources = []

    for chunk in chunks:
        doc_id = chunk["metadata"].get("document_id", "")
        filename = chunk["metadata"].get("filename", "")
        snippet = chunk["text"][:200].strip()

        if doc_id not in seen:
            seen.add(doc_id)
            sources.append({
                "document_id": doc_id,
                "filename": filename,
                "snippet": snippet,
            })

    return sources