from typing import Generator, List
from app.llm.prompts import (
    build_qa_prompt,
    build_summary_prompt,
    build_no_documents_response,
    build_no_context_response,
)
from app.llm.gemini_provider import generate_answer, generate_answer_stream
from app.rag.retriever import retrieve_relevant_chunks, format_context, extract_sources


def ask_question(
    user_id: str,
    question: str,
    has_documents: bool,
) -> dict:
    """
    Full RAG + LLM pipeline for a single question.
    Returns {answer, sources}
    """
    if not has_documents:
        return {
            "answer": build_no_documents_response(),
            "sources": [],
        }

    # Retrieve relevant chunks
    chunks = retrieve_relevant_chunks(
        user_id=user_id,
        question=question,
    )

    if not chunks:
        return {
            "answer": build_no_context_response(),
            "sources": [],
        }

    # Build context and prompt
    context = format_context(chunks)
    prompt = build_qa_prompt(question, context)

    # Generate answer
    answer = generate_answer(prompt)
    sources = extract_sources(chunks)

    return {
        "answer": answer,
        "sources": sources,
    }


def ask_question_stream(
    user_id: str,
    question: str,
    has_documents: bool,
) -> tuple[Generator[str, None, None], List[dict]]:
    """
    Streaming version of ask_question.
    Returns (token_generator, sources)
    Sources are computed before streaming starts.
    """
    if not has_documents:
        def no_docs_gen():
            yield build_no_documents_response()
        return no_docs_gen(), []

    # Retrieve relevant chunks
    chunks = retrieve_relevant_chunks(
        user_id=user_id,
        question=question,
    )

    if not chunks:
        def no_context_gen():
            yield build_no_context_response()
        return no_context_gen(), []

    context = format_context(chunks)
    prompt = build_qa_prompt(question, context)
    sources = extract_sources(chunks)

    return generate_answer_stream(prompt), sources


def summarize_document(text: str, filename: str) -> str:
    """
    Summarize a single document's content.
    """
    prompt = build_summary_prompt(text, filename)
    return generate_answer(prompt)