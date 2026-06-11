from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.chat import service
from app.chat.schemas import (
    AskRequest,
    AskResponse,
    ConversationResponse,
    DeleteHistoryResponse,
)
from app.chat.streaming import stream_response

router = APIRouter(prefix="/chat", tags=["Chat"])


@router.post("/ask", response_model=AskResponse)
def ask(
    payload: AskRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = service.process_question(
        db=db,
        user_id=current_user.id,
        question=payload.question,
    )
    return AskResponse(
        answer=result["answer"],
        sources=result["sources"],
    )


@router.post("/ask/stream")
def ask_stream(
    payload: AskRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    token_gen, sources = service.process_question_stream(
        db=db,
        user_id=current_user.id,
        question=payload.question,
    )
    return stream_response(token_gen, sources)


@router.get("/history", response_model=list[ConversationResponse])
def get_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    conversations = service.get_chat_history(db, current_user.id)
    return [
        ConversationResponse(
            id=c.id,
            question=c.question,
            answer=c.answer,
            sources=c.sources or [],
            created_at=c.created_at,
        )
        for c in conversations
    ]


@router.delete("/history", response_model=DeleteHistoryResponse)
def clear_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service.clear_chat_history(db, current_user.id)
    return DeleteHistoryResponse(message="History cleared")