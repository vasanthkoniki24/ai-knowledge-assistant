from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from uuid import UUID
from typing import List, Generator

from app.models.conversation import Conversation
from app.models.document import Document
from app.llm.client import ask_question, ask_question_stream


def get_has_documents(db: Session, user_id: UUID) -> bool:
    count = (
        db.query(Document)
        .filter(Document.user_id == user_id)
        .count()
    )
    return count > 0


def process_question(
    db: Session,
    user_id: UUID,
    question: str,
) -> dict:
    """
    Non-streaming: retrieve answer, save to DB, return result.
    """
    if not question or not question.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Question cannot be empty",
        )

    has_documents = get_has_documents(db, user_id)

    result = ask_question(
        user_id=str(user_id),
        question=question,
        has_documents=has_documents,
    )

    # Save to conversations table
    conversation = Conversation(
        user_id=user_id,
        question=question,
        answer=result["answer"],
        sources=result["sources"],
    )
    db.add(conversation)
    db.commit()
    db.refresh(conversation)

    return result


def process_question_stream(
    db: Session,
    user_id: UUID,
    question: str,
) -> tuple[Generator, List[dict], UUID]:
    """
    Streaming: get token generator + sources.
    Returns (generator, sources, conversation_id).
    Saves conversation to DB after streaming completes.
    """
    if not question or not question.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Question cannot be empty",
        )

    has_documents = get_has_documents(db, user_id)

    token_gen, sources = ask_question_stream(
        user_id=str(user_id),
        question=question,
        has_documents=has_documents,
    )

    # Collect full answer while streaming for DB save
    def collecting_generator():
        full_answer = []
        for token in token_gen:
            full_answer.append(token)
            yield token

        # Save to DB after stream ends
        answer_text = "".join(full_answer)
        conversation = Conversation(
            user_id=user_id,
            question=question,
            answer=answer_text,
            sources=sources,
        )
        db.add(conversation)
        db.commit()

    return collecting_generator(), sources


def get_chat_history(db: Session, user_id: UUID) -> List[Conversation]:
    return (
        db.query(Conversation)
        .filter(Conversation.user_id == user_id)
        .order_by(Conversation.created_at.desc())
        .all()
    )


def clear_chat_history(db: Session, user_id: UUID) -> None:
    db.query(Conversation).filter(Conversation.user_id == user_id).delete()
    db.commit()