# AI Knowledge Assistant

A full-stack AI-powered document Q&A system. Upload PDF, DOCX, or TXT files and ask questions — the AI answers using only your uploaded documents via RAG (Retrieval-Augmented Generation).

---

## Tech Stack

**Backend**
- Python 3.11, FastAPI, Uvicorn

**Database**
- PostgreSQL, SQLAlchemy, Alembic

**Auth**
- JWT via python-jose, bcrypt via passlib

**AI**
- Google Gemini (gemini-2.5-flash)

**Vector DB**
- ChromaDB (file-based, no extra server needed)

**Embeddings**
- sentence-transformers (all-MiniLM-L6-v2)

**Parsing**
- PyPDF2, python-docx, pytesseract (OCR)

**Frontend**
- React 18, Vite, Tailwind CSS, Zustand, Recharts, SSE streaming

---

## Project Structure

```
ai-knowledge-assistant/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── dependencies.py
│   │   ├── exceptions.py
│   │   ├── auth/
│   │   │   ├── __init__.py
│   │   │   ├── router.py
│   │   │   ├── schemas.py
│   │   │   ├── service.py
│   │   │   └── utils.py
│   │   ├── chat/
│   │   │   ├── __init__.py
│   │   │   ├── router.py
│   │   │   ├── schemas.py
│   │   │   ├── service.py
│   │   │   └── streaming.py
│   │   ├── documents/
│   │   │   ├── __init__.py
│   │   │   ├── parser.py
│   │   │   ├── router.py
│   │   │   ├── schemas.py
│   │   │   ├── service.py
│   │   │   └── storage.py
│   │   ├── analytics/
│   │   │   ├── __init__.py
│   │   │   ├── router.py
│   │   │   ├── schemas.py
│   │   │   └── service.py
│   │   ├── rag/
│   │   │   ├── __init__.py
│   │   │   ├── chunker.py
│   │   │   ├── embedder.py
│   │   │   ├── retriever.py
│   │   │   └── vector_store.py
│   │   ├── llm/
│   │   │   ├── __init__.py
│   │   │   ├── client.py
│   │   │   ├── gemini_provider.py
│   │   │   └── prompts.py
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── conversation.py
│   │   │   ├── document.py
│   │   │   └── user.py
│   │   └── db/
│   │       ├── __init__.py
│   │       └── session.py
│   ├── alembic/
│   │   ├── env.py
│   │   └── versions/
│   ├── alembic.ini
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── api/
│   │   │   ├── analytics.js
│   │   │   ├── auth.js
│   │   │   ├── chat.js
│   │   │   ├── client.js
│   │   │   └── documents.js
│   │   ├── components/
│   │   │   ├── analytics/
│   │   │   │   ├── ActivityChart.jsx
│   │   │   │   ├── DonutChart.jsx
│   │   │   │   ├── StatCard.jsx
│   │   │   │   ├── TopUsersTable.jsx
│   │   │   │   └── index.js
│   │   │   ├── auth/
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   ├── RegisterForm.jsx
│   │   │   │   └── index.js
│   │   │   ├── chat/
│   │   │   │   ├── ChatInput.jsx
│   │   │   │   ├── EmptyChat.jsx
│   │   │   │   ├── HistorySidebar.jsx
│   │   │   │   ├── MessageBubble.jsx
│   │   │   │   ├── SourceChip.jsx
│   │   │   │   ├── StreamingBubble.jsx
│   │   │   │   ├── TypingIndicator.jsx
│   │   │   │   └── index.js
│   │   │   ├── documents/
│   │   │   │   ├── DocumentCard.jsx
│   │   │   │   ├── DocumentGrid.jsx
│   │   │   │   ├── FileTypeIcon.jsx
│   │   │   │   ├── UploadZone.jsx
│   │   │   │   └── index.js
│   │   │   ├── layout/
│   │   │   │   ├── AppShell.jsx
│   │   │   │   ├── ProtectedRoute.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   ├── TopBar.jsx
│   │   │   │   └── index.js
│   │   │   └── ui/
│   │   │       ├── Badge.jsx
│   │   │       ├── Button.jsx
│   │   │       ├── EmptyState.jsx
│   │   │       ├── ErrorAlert.jsx
│   │   │       ├── Input.jsx
│   │   │       ├── Modal.jsx
│   │   │       ├── ProgressBar.jsx
│   │   │       ├── Spinner.jsx
│   │   │       └── index.js
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useChat.js
│   │   │   └── useDocuments.js
│   │   ├── pages/
│   │   │   ├── AnalyticsPage.jsx
│   │   │   ├── AuthPage.jsx
│   │   │   ├── ChatPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   └── DocumentsPage.jsx
│   │   ├── store/
│   │   │   ├── analyticsStore.js
│   │   │   ├── authStore.js
│   │   │   ├── chatStore.js
│   │   │   └── documentStore.js
│   │   ├── utils/
│   │   │   ├── cn.js
│   │   │   └── formatters.js
│   │   ├── App.jsx
│   │   ├── globals.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── .env
├── docker-compose.yml
├── project_context.md
├── tasks.md
├── api_contracts.md
├── database_schema.md
└── README.md
```

---

## Prerequisites

- Python 3.11
- Node.js 18 or higher
- PostgreSQL 14 or higher running locally
- Google Gemini API key — get one free at https://aistudio.google.com

---

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-knowledge-assistant.git
cd ai-knowledge-assistant
```

---

### 2. Backend setup

```bash
cd backend

# Create virtual environment
python3.11 -m venv venv

# Activate — Mac/Linux
source venv/bin/activate

# Activate — Windows
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
cp .env.example .env
```

Edit `backend/.env` with your values:

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/knowledgedb
JWT_SECRET=your-secret-key-minimum-32-characters-long
JWT_ALGORITHM=HS256
JWT_EXPIRE_MINUTES=10080
GEMINI_API_KEY=your-gemini-api-key-here
UPLOAD_DIR=uploads
CHROMA_PATH=chroma_db
CHUNK_SIZE=512
CHUNK_OVERLAP=50
RETRIEVAL_TOP_K=5
```

```bash
# Create the PostgreSQL database
psql -U postgres -c "CREATE DATABASE knowledgedb;"

# Run migrations
alembic upgrade head

# Start the backend server
uvicorn app.main:app --reload --port 9000
```

Backend runs at: `http://localhost:9000`
API docs at: `http://localhost:9000/docs`

---

### 3. Frontend setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
echo "VITE_API_BASE_URL=http://localhost:9000/api" > .env

# Start the dev server
npm run dev
```

Frontend runs at: `http://localhost:3000`

---

### 4. Create admin user

```bash
cd backend
source venv/bin/activate    # or venv\Scripts\activate on Windows

python3 - <<'EOF'
import sys
sys.path.insert(0, ".")
from app.db.session import SessionLocal
from app.models.user import User
from app.auth.utils import hash_password

db = SessionLocal()
existing = db.query(User).filter(User.email == "admin@example.com").first()
if existing:
    existing.role = "admin"
    db.commit()
    print("Updated to admin:", existing.email)
else:
    admin = User(
        email="admin@example.com",
        password=hash_password("admin123"),
        role="admin",
    )
    db.add(admin)
    db.commit()
    print("Admin created: admin@example.com / admin123")
db.close()
EOF
```

---

## Docker Setup

Runs PostgreSQL and the backend together. No manual DB setup needed.

```bash
# Copy and configure env
cp backend/.env.example backend/.env
# Edit backend/.env and set your GEMINI_API_KEY

# Build and start all services
docker-compose up --build

# First time only — run migrations inside container
docker exec knowledge_backend alembic upgrade head
```

Services:

```
Backend API   →  http://localhost:9000
API Docs      →  http://localhost:9000/docs
PostgreSQL    →  localhost:5432
Frontend      →  run separately with: npm run dev
```

Stop services:

```bash
docker-compose down
```

Stop and delete all data:

```bash
docker-compose down -v
```

---

## API Reference

### Auth endpoints

```
POST  /api/auth/register     Register a new user
POST  /api/auth/login        Login and receive JWT token
```

Register request body:

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

Login response:

```json
{
  "access_token": "eyJ...",
  "token_type": "bearer"
}
```

All protected routes require the header:

```
Authorization: Bearer <your_token>
```

---

### Document endpoints

```
POST    /api/documents/upload      Upload a file (multipart/form-data)
GET     /api/documents             List all your documents
GET     /api/documents/{id}        Get a single document
DELETE  /api/documents/{id}        Delete a document
```

Upload response:

```json
{
  "id": "uuid",
  "filename": "stored_name.pdf",
  "original_filename": "policy.pdf",
  "file_type": "pdf",
  "file_size": 102400,
  "chunk_count": 12,
  "uploaded_at": "2026-06-11T10:00:00"
}
```

---

### Chat endpoints

```
POST    /api/chat/ask              Ask a question (full response)
POST    /api/chat/ask/stream       Ask a question (SSE streaming)
GET     /api/chat/history          Get all past conversations
DELETE  /api/chat/history          Clear all history
```

Ask request body:

```json
{
  "question": "What is the leave policy?"
}
```

Ask response:

```json
{
  "answer": "Employees are entitled to 12 paid leaves per year...",
  "sources": [
    {
      "document_id": "uuid",
      "filename": "hr_policy.pdf",
      "snippet": "12 paid leaves per year..."
    }
  ]
}
```

Stream events:

```
data: {"token": "Employees "}
data: {"token": "are "}
data: {"token": "entitled "}
data: {"done": true, "sources": [...]}
```

---

### Analytics endpoints — admin only

```
GET  /api/analytics/overview                  Total docs, questions, users
GET  /api/analytics/questions/timeseries      Questions per day (last N days)
GET  /api/analytics/documents/types           File count by format
GET  /api/analytics/top-users                 Most active users by question count
```

Overview response:

```json
{
  "documents": 12,
  "questions": 120,
  "users": 5
}
```

---

### System

```
GET  /api/health    Returns {"status": "ok"}
```

---

## Architecture Overview

```
Browser (React 18 + Vite)
         |
         |  HTTP / SSE (fetch + axios)
         v
FastAPI Backend  (port 9000)
         |                  |
         v                  v
   PostgreSQL            ChromaDB
   - users               - embeddings
   - documents           - chunks
   - conversations       - cosine index
         |
         v
   Google Gemini
   gemini-2.5-flash
```

### Per-user isolation

Every user gets their own ChromaDB collection named `user_{id}`. All document queries and vector searches filter by `user_id`. No user can read another user's documents or conversations.

---

## AI Workflow (RAG Pipeline)

```
Step 1   User uploads document
         |
Step 2   Parse text from file
         PDF  →  PyPDF2 + pytesseract OCR for scanned pages
         DOCX →  python-docx (paragraphs + tables)
         TXT  →  plain read with encoding fallback
         |
Step 3   Split into chunks
         512 characters per chunk
         50 character overlap
         Sentence boundary detection
         |
Step 4   Embed each chunk
         Model: all-MiniLM-L6-v2
         Output: 384-dimensional float vector
         |
Step 5   Store in ChromaDB
         Per-user collection
         Cosine similarity index
         |
Step 6   User asks a question
         |
Step 7   Embed the question
         Same model as Step 4
         |
Step 8   Retrieve top 5 similar chunks
         ChromaDB cosine search
         Filtered by user_id
         |
Step 9   Build prompt
         System: answer ONLY from context
         Context: retrieved chunks with source labels
         Question: user's input
         |
Step 10  Stream answer from Gemini
         gemini-2.5-flash
         temperature 0.2 for factual accuracy
         |
Step 11  Return to frontend
         Full answer text
         Source references with filename and snippet
```

---

## Environment Variables

### Backend — `backend/.env`

```
DATABASE_URL         PostgreSQL connection string               (required)
JWT_SECRET           Secret key min 32 chars for JWT signing   (required)
JWT_ALGORITHM        Algorithm for JWT — use HS256              (default: HS256)
JWT_EXPIRE_MINUTES   Token lifetime in minutes                  (default: 10080)
GEMINI_API_KEY       Google Gemini API key                      (required)
UPLOAD_DIR           Folder for uploaded files                  (default: uploads)
CHROMA_PATH          Folder for ChromaDB storage               (default: chroma_db)
CHUNK_SIZE           Characters per text chunk                  (default: 512)
CHUNK_OVERLAP        Overlap between consecutive chunks         (default: 50)
RETRIEVAL_TOP_K      Chunks retrieved per question              (default: 5)
```

### Frontend — `frontend/.env`

```
VITE_API_BASE_URL    Backend API URL    (default: http://localhost:9000/api)
```

---

## Supported File Types

```
PDF   .pdf    Max 20MB    Text extraction + OCR for scanned pages
DOCX  .docx   Max 20MB    Paragraphs and tables extracted
TXT   .txt    Max 20MB    UTF-8, Latin-1, CP1252 encoding supported
```

---

## My Credentials

```
Role   Email                                    Password
Admin  vasanthkoniki20@gmail.com                ########
user   surendrareddy@gmail.com                  ########
```

Change these immediately in any non-local environment.

---

## Routes

```
/auth          Login and Register page         Public
/dashboard     Overview and quick stats        Protected
/documents     Upload and manage files         Protected
/chat          Ask questions via AI            Protected
/analytics     Usage charts and statistics     Admin only
```

---