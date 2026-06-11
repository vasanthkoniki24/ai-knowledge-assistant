from typing import List
from app.config import settings


def chunk_text(text: str) -> List[str]:
    """
    Split text into overlapping chunks.
    Uses character-based sliding window.
    """
    chunk_size = settings.CHUNK_SIZE
    chunk_overlap = settings.CHUNK_OVERLAP

    if not text or not text.strip():
        return []

    # Clean text
    text = " ".join(text.split())

    chunks = []
    start = 0
    text_length = len(text)

    while start < text_length:
        end = start + chunk_size

        # If not at end, try to break at sentence or word boundary
        if end < text_length:
            # Try sentence boundary first
            sentence_break = max(
                text.rfind(". ", start, end),
                text.rfind("? ", start, end),
                text.rfind("! ", start, end),
                text.rfind("\n", start, end),
            )
            if sentence_break > start + (chunk_size // 2):
                end = sentence_break + 1
            else:
                # Fall back to word boundary
                word_break = text.rfind(" ", start, end)
                if word_break > start:
                    end = word_break

        chunk = text[start:end].strip()
        if chunk:
            chunks.append(chunk)

        start = end - chunk_overlap
        if start >= text_length:
            break

    return chunks


def chunk_document(text: str, document_id: str, filename: str) -> List[dict]:
    """
    Chunk text and attach metadata.
    Returns list of {id, text, metadata} dicts for ChromaDB.
    """
    chunks = chunk_text(text)

    result = []
    for i, chunk in enumerate(chunks):
        chunk_id = f"{document_id}_chunk_{i}"
        result.append({
            "id": chunk_id,
            "text": chunk,
            "metadata": {
                "document_id": document_id,
                "filename": filename,
                "chunk_index": i,
                "total_chunks": len(chunks),
            },
        })

    return result