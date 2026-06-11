from sqlalchemy import func, cast, Date
from sqlalchemy.orm import Session
from app.models.user import User
from app.models.document import Document
from app.models.conversation import Conversation


def get_overview(db: Session) -> dict:
    total_documents = db.query(func.count(Document.id)).scalar() or 0
    total_questions = db.query(func.count(Conversation.id)).scalar() or 0
    total_users = db.query(func.count(User.id)).scalar() or 0

    return {
        "documents": total_documents,
        "questions": total_questions,
        "users": total_users,
    }


def get_questions_timeseries(db: Session, days: int = 30) -> list:
    from datetime import datetime, timedelta

    results = (
        db.query(
            cast(Conversation.created_at, Date).label("date"),
            func.count(Conversation.id).label("count"),
        )
        .filter(
            Conversation.created_at
            >= datetime.utcnow() - timedelta(days=days)
        )
        .group_by(cast(Conversation.created_at, Date))
        .order_by(cast(Conversation.created_at, Date))
        .all()
    )

    # Fill missing dates with 0
    from datetime import date
    start_date = datetime.utcnow().date() - timedelta(days=days - 1)
    date_map = {str(r.date): r.count for r in results}

    timeseries = []
    for i in range(days):
        d = str(start_date + timedelta(days=i))
        timeseries.append({
            "date": d,
            "count": date_map.get(d, 0),
        })

    return timeseries


def get_document_types(db: Session) -> dict:
    results = (
        db.query(
            Document.file_type,
            func.count(Document.id).label("count"),
        )
        .group_by(Document.file_type)
        .all()
    )

    type_map = {"pdf": 0, "docx": 0, "txt": 0}
    for row in results:
        if row.file_type in type_map:
            type_map[row.file_type] = row.count

    return type_map


def get_top_users(db: Session, limit: int = 10) -> list:
    results = (
        db.query(
            User.email,
            func.count(Conversation.id).label("question_count"),
        )
        .join(Conversation, Conversation.user_id == User.id)
        .group_by(User.email)
        .order_by(func.count(Conversation.id).desc())
        .limit(limit)
        .all()
    )

    return [
        {"email": row.email, "question_count": row.question_count}
        for row in results
    ]