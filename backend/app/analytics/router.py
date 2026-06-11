from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.dependencies import require_admin
from app.models.user import User
from app.analytics import service
from app.analytics.schemas import (
    OverviewResponse,
    TimeseriesPoint,
    DocumentTypesResponse,
    TopUserItem,
)

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/overview", response_model=OverviewResponse)
def overview(
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    return service.get_overview(db)


@router.get("/questions/timeseries", response_model=list[TimeseriesPoint])
def questions_timeseries(
    days: int = Query(default=30, ge=7, le=90),
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    return service.get_questions_timeseries(db, days)


@router.get("/documents/types", response_model=DocumentTypesResponse)
def document_types(
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    return service.get_document_types(db)


@router.get("/top-users", response_model=list[TopUserItem])
def top_users(
    limit: int = Query(default=10, ge=1, le=50),
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    return service.get_top_users(db, limit)