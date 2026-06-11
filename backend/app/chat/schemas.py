from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
from typing import List, Optional


class SourceSchema(BaseModel):
    document_id: str
    filename: str
    snippet: str


class AskRequest(BaseModel):
    question: str


class AskResponse(BaseModel):
    answer: str
    sources: List[SourceSchema]


class ConversationResponse(BaseModel):
    id: UUID
    question: str
    answer: str
    sources: List[SourceSchema]
    created_at: datetime

    class Config:
        from_attributes = True


class DeleteHistoryResponse(BaseModel):
    message: str