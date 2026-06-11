from typing import List


def build_qa_prompt(question: str, context: str) -> str:
    """
    Build the main QA prompt for Gemini.
    Instructs model to answer ONLY from provided context.
    """
    return f"""You are a helpful assistant that answers questions strictly based on the provided document context.

RULES:
- Answer ONLY using the information in the context below.
- If the answer is not found in the context, say exactly: "I could not find information about this in the uploaded documents."
- Do not make up information or use outside knowledge.
- Be concise and clear.
- If quoting from documents, mention the source filename.

CONTEXT:
{context}

QUESTION:
{question}

ANSWER:"""


def build_summary_prompt(text: str, filename: str) -> str:
    """
    Build a summarization prompt for a document.
    """
    return f"""Summarize the following document clearly and concisely.
Document name: {filename}

Provide:
1. A 2-3 sentence overview
2. Key topics covered
3. Important facts or figures mentioned

DOCUMENT CONTENT:
{text[:6000]}

SUMMARY:"""


def build_no_documents_response() -> str:
    return (
        "You have not uploaded any documents yet. "
        "Please upload a PDF, DOCX, or TXT file first, "
        "then ask your question."
    )


def build_no_context_response() -> str:
    return (
        "I could not find information about this in the uploaded documents."
    )