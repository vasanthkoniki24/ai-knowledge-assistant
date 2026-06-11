import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from sqlalchemy.exc import SQLAlchemyError

from app.auth.router import router as auth_router
from app.documents.router import router as documents_router
from app.chat.router import router as chat_router
from app.analytics.router import router as analytics_router
from app.exceptions import (
    validation_exception_handler,
    sqlalchemy_exception_handler,
    general_exception_handler,
)
from app.config import settings
from app.db.session import engine
from app.models import User, Document, Conversation  # noqa: F401


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    os.makedirs(settings.CHROMA_PATH, exist_ok=True)
    print(f"Upload directory ready: {settings.UPLOAD_DIR}")
    print(f"ChromaDB directory ready: {settings.CHROMA_PATH}")
    print("AI Knowledge Assistant started successfully.")
    yield
    # Shutdown
    print("AI Knowledge Assistant shutting down.")


app = FastAPI(
    title="AI Knowledge Assistant",
    description="Upload documents and ask AI questions about their contents.",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Exception handlers
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(SQLAlchemyError, sqlalchemy_exception_handler)
app.add_exception_handler(Exception, general_exception_handler)

# Routers
app.include_router(auth_router, prefix="/api")
app.include_router(documents_router, prefix="/api")
app.include_router(chat_router, prefix="/api")
app.include_router(analytics_router, prefix="/api")


@app.get("/api/health", tags=["System"])
def health():
    return {"status": "ok"}