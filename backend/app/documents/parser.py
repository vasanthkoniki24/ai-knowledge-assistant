import os
import io
from typing import Optional

# PDF
try:
    import PyPDF2
    PYPDF2_AVAILABLE = True
except ImportError:
    PYPDF2_AVAILABLE = False

# DOCX
try:
    from docx import Document as DocxDocument
    DOCX_AVAILABLE = True
except ImportError:
    DOCX_AVAILABLE = False

# OCR
try:
    import pytesseract
    from PIL import Image
    OCR_AVAILABLE = True
except ImportError:
    OCR_AVAILABLE = False


def parse_txt(file_path: str) -> str:
    encodings = ["utf-8", "latin-1", "cp1252"]
    for enc in encodings:
        try:
            with open(file_path, "r", encoding=enc) as f:
                return f.read()
        except UnicodeDecodeError:
            continue
    raise ValueError(f"Could not decode text file: {file_path}")


def parse_pdf(file_path: str) -> str:
    if not PYPDF2_AVAILABLE:
        raise ImportError("PyPDF2 not installed")

    text_parts = []

    with open(file_path, "rb") as f:
        reader = PyPDF2.PdfReader(f)
        for page_num, page in enumerate(reader.pages):
            text = page.extract_text()
            if text and text.strip():
                text_parts.append(text)
            elif OCR_AVAILABLE:
                # Try OCR on this page
                try:
                    from pdf2image import convert_from_path
                    images = convert_from_path(file_path, first_page=page_num + 1, last_page=page_num + 1)
                    for img in images:
                        ocr_text = pytesseract.image_to_string(img)
                        if ocr_text.strip():
                            text_parts.append(ocr_text)
                except Exception:
                    pass

    return "\n\n".join(text_parts)


def parse_docx(file_path: str) -> str:
    if not DOCX_AVAILABLE:
        raise ImportError("python-docx not installed")

    doc = DocxDocument(file_path)
    paragraphs = []

    for para in doc.paragraphs:
        if para.text.strip():
            paragraphs.append(para.text)

    # Also extract tables
    for table in doc.tables:
        for row in table.rows:
            row_text = " | ".join(
                cell.text.strip() for cell in row.cells if cell.text.strip()
            )
            if row_text:
                paragraphs.append(row_text)

    return "\n\n".join(paragraphs)


def parse_document(file_path: str, file_type: str) -> str:
    """
    Parse document based on file type.
    Returns extracted text content.
    """
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"File not found: {file_path}")

    parsers = {
        "txt": parse_txt,
        "pdf": parse_pdf,
        "docx": parse_docx,
    }

    parser = parsers.get(file_type)
    if not parser:
        raise ValueError(f"Unsupported file type: {file_type}")

    text = parser(file_path)

    if not text or not text.strip():
        raise ValueError("No text content could be extracted from the document")

    return text.strip()