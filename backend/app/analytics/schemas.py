from pydantic import BaseModel
from typing import List


class OverviewResponse(BaseModel):
    documents: int
    questions: int
    users: int


class TimeseriesPoint(BaseModel):
    date: str
    count: int


class DocumentTypesResponse(BaseModel):
    pdf: int
    docx: int
    txt: int


class TopUserItem(BaseModel):
    email: str
    question_count: int