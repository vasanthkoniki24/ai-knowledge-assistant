import google.generativeai as genai
from typing import Generator, Optional
from app.config import settings

# Configure Gemini on import
genai.configure(api_key=settings.GEMINI_API_KEY)

MODEL_NAME = "gemini-2.5-flash"


def get_gemini_model():
    return genai.GenerativeModel(
        model_name=MODEL_NAME,
        generation_config=genai.GenerationConfig(
            temperature=0.2,
            top_p=0.95,
            top_k=40,
            max_output_tokens=2048,
        ),
        safety_settings=[
            {
                "category": "HARM_CATEGORY_HARASSMENT",
                "threshold": "BLOCK_NONE",
            },
            {
                "category": "HARM_CATEGORY_HATE_SPEECH",
                "threshold": "BLOCK_NONE",
            },
            {
                "category": "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                "threshold": "BLOCK_NONE",
            },
            {
                "category": "HARM_CATEGORY_DANGEROUS_CONTENT",
                "threshold": "BLOCK_NONE",
            },
        ],
    )


def generate_answer(prompt: str) -> str:
    """
    Generate a complete (non-streaming) answer from Gemini.
    """
    try:
        model = get_gemini_model()
        response = model.generate_content(prompt)

        if not response or not response.text:
            return "I was unable to generate a response. Please try again."

        return response.text.strip()

    except Exception as e:
        error_msg = str(e).lower()
        if "api_key" in error_msg or "invalid" in error_msg:
            raise ValueError("Invalid Gemini API key. Check your .env file.")
        if "quota" in error_msg or "limit" in error_msg:
            raise ValueError("Gemini API quota exceeded. Try again later.")
        raise ValueError(f"Gemini error: {str(e)}")


def generate_answer_stream(prompt: str) -> Generator[str, None, None]:
    """
    Generate a streaming answer from Gemini.
    Yields text tokens one by one.
    """
    try:
        model = get_gemini_model()
        response = model.generate_content(prompt, stream=True)

        for chunk in response:
            if chunk.text:
                yield chunk.text

    except Exception as e:
        error_msg = str(e).lower()
        if "api_key" in error_msg or "invalid" in error_msg:
            raise ValueError("Invalid Gemini API key. Check your .env file.")
        if "quota" in error_msg or "limit" in error_msg:
            raise ValueError("Gemini API quota exceeded. Try again later.")
        raise ValueError(f"Gemini streaming error: {str(e)}")