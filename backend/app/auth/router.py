from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.auth.schemas import RegisterRequest, LoginRequest, TokenResponse, UserResponse
from app.auth import service

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    user = service.register_user(db, payload)
    return UserResponse(
        id=user.id,
        email=user.email,
        message="User created successfully",
    )


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    token = service.authenticate_user(db, payload)
    return TokenResponse(access_token=token)