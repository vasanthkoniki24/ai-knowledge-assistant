import os
import uuid
import aiofiles
from fastapi import UploadFile, HTTPException, status
from app.config import settings

ALLOWED_TYPES = {
    "application/pdf": "pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
    "text/plain": "txt",
}

ALLOWED_EXTENSIONS = {".pdf", ".docx", ".txt"}
MAX_FILE_SIZE = 20 * 1024 * 1024  # 20MB


def get_file_extension(filename: str) -> str:
    return os.path.splitext(filename)[1].lower()


def validate_file(filename: str, content_type: str) -> str:
    ext = get_file_extension(filename)

    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported file type. Allowed: pdf, docx, txt",
        )

    file_type = ALLOWED_TYPES.get(content_type)
    if not file_type:
        # fallback to extension
        file_type = ext.lstrip(".")

    return file_type


async def save_file(file: UploadFile, user_id: str) -> tuple[str, str, int]:
    """
    Saves uploaded file to disk.
    Returns (stored_filename, file_path, file_size)
    """
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)

    ext = get_file_extension(file.filename)
    stored_filename = f"{user_id}_{uuid.uuid4().hex}{ext}"
    file_path = os.path.join(settings.UPLOAD_DIR, stored_filename)

    contents = await file.read()
    file_size = len(contents)

    if file_size > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File too large. Maximum size is 20MB",
        )

    if file_size == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File is empty",
        )

    async with aiofiles.open(file_path, "wb") as f:
        await f.write(contents)

    return stored_filename, file_path, file_size


def delete_file_from_disk(file_path: str) -> None:
    if os.path.exists(file_path):
        os.remove(file_path)