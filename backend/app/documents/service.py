from sqlalchemy.orm import Session
from fastapi import UploadFile, HTTPException, status
from uuid import UUID
from app.models.document import Document
from app.documents.storage import validate_file, save_file, delete_file_from_disk
from app.documents.parser import parse_document
from app.rag.chunker import chunk_document
from app.rag.embedder import embed_texts
from app.rag.vector_store import add_chunks, delete_document_chunks


async def upload_document(
    db: Session,
    file: UploadFile,
    user_id: UUID,
) -> Document:
    if not file.filename:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="No file provided",
        )

    file_type = validate_file(file.filename, file.content_type or "")
    stored_filename, file_path, file_size = await save_file(file, str(user_id))

    doc = Document(
        user_id=user_id,
        filename=stored_filename,
        original_filename=file.filename,
        file_type=file_type,
        file_size=file_size,
        file_path=file_path,
        chunk_count=0,
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)

    # Parse → Chunk → Embed → Store in ChromaDB
    try:
        text = parse_document(file_path, file_type)
        chunks = chunk_document(text, str(doc.id), file.filename)

        if chunks:
            texts = [c["text"] for c in chunks]
            embeddings = embed_texts(texts)
            add_chunks(str(user_id), chunks, embeddings)

            # Update chunk count in DB
            doc.chunk_count = len(chunks)
            db.commit()
            db.refresh(doc)

    except Exception as e:
        print(f"Warning: RAG indexing failed for {file.filename}: {e}")

    return doc


def get_user_documents(db: Session, user_id: UUID) -> list[Document]:
    return (
        db.query(Document)
        .filter(Document.user_id == user_id)
        .order_by(Document.uploaded_at.desc())
        .all()
    )


def get_document_by_id(db: Session, document_id: UUID, user_id: UUID) -> Document:
    doc = (
        db.query(Document)
        .filter(Document.id == document_id, Document.user_id == user_id)
        .first()
    )
    if not doc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Document not found",
        )
    return doc


def delete_document(db: Session, document_id: UUID, user_id: UUID) -> None:
    doc = get_document_by_id(db, document_id, user_id)

    # Delete from ChromaDB first
    delete_document_chunks(str(user_id), str(document_id))

    # Delete file from disk
    delete_file_from_disk(doc.file_path)

    # Delete from DB
    db.delete(doc)
    db.commit()