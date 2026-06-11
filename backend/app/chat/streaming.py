import json
from typing import Generator, List
from fastapi.responses import StreamingResponse


def make_sse_event(data: dict) -> str:
    """
    Format a single SSE event string.
    """
    return f"data: {json.dumps(data)}\n\n"


def stream_response(
    token_generator: Generator[str, None, None],
    sources: List[dict],
) -> StreamingResponse:
    """
    Wrap a token generator into a FastAPI StreamingResponse (SSE).
    Streams tokens one by one, then sends done event with sources.
    """

    def event_generator():
        try:
            for token in token_generator:
                if token:
                    yield make_sse_event({"token": token})
        except Exception as e:
            yield make_sse_event({"error": str(e)})
            return

        # Final event with sources
        yield make_sse_event({"done": True, "sources": sources})

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )