# AI Knowledge Assistant — Project Context

## What We're Building
A SaaS web app where users upload documents (PDF, DOCX, TXT)
and ask AI questions about their contents.
AI answers using only the uploaded documents as context (RAG).


## Tech Stack

### Backend
- Language:   Python 3.11
- Framework:  FastAPI
- Database:   PostgreSQL
- ORM:        SQLAlchemy + Alembic
- Auth:       JWT (python-jose + passlib bcrypt)
- AI:         Google Gemini (gemini-1.5-flash)
- Vector DB:  ChromaDB
- Embeddings: sentence-transformers (all-MiniLM-L6-v2)
- Parsing:    pypdf2, python-docx, pytesseract
- Server:     Uvicorn port 9000

### Frontend
- Framework:  React 18 + Vite
- Routing:    react-router-dom v6
- State:      Zustand
- HTTP:       Axios
- UI:         Tailwind CSS + CSS variables (dark theme)
- Charts:     Recharts
- Icons:      lucide-react
- Upload:     react-dropzone
- Port:       3000

## Base URLs
- Backend API: http://localhost:9000/api
- Frontend:    http://localhost:3000

## Key Decisions
- Gemini ONLY for LLM (no OpenAI, no Ollama)
- ChromaDB for vector storage (file-based, no extra server)
- JWT in Authorization header (Bearer token)
- Per-user document isolation (user_id filter on all queries)
- No toast notifications — inline errors only
- Streaming chat via SSE (POST /chat/ask/stream)

## Environment Variables (backend .env)
DATABASE_URL=postgresql://user:password@localhost:5432/knowledgedb
JWT_SECRET=your-secret-32-chars-minimum
JWT_ALGORITHM=HS256
JWT_EXPIRE_MINUTES=10080
GEMINI_API_KEY=your-gemini-api-key
UPLOAD_DIR=uploads
CHROMA_PATH=chroma_db
CHUNK_SIZE=512
CHUNK_OVERLAP=50
RETRIEVAL_TOP_K=5

## Folder Structure
```
ai-knowledge-assistant/
├── backend/
│   └── app/
│       ├── main.py
│       ├── config.py
│       ├── dependencies.py
│       ├── exceptions.py
│       ├── models/
│       ├── auth/
│       ├── documents/
│       ├── chat/
│       ├── analytics/
│       ├── rag/
│       ├── llm/
│       └── db/
├── frontend/
│   └── src/
│       ├── api/
│       ├── store/
│       ├── hooks/
│       ├── pages/
│       ├── components/
│       └── utils/
├── project_context.md
├── tasks.md
├── api_contracts.md
├── database_schema.md
└── README.md
```