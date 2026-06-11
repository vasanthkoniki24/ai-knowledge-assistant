# Tasks

### Phase 1 — Foundation
- [x] app/config.py — Settings with Gemini key
- [x] app/db/session.py — SQLAlchemy engine + SessionLocal
- [x] app/models/user.py
- [x] app/models/document.py
- [x] app/models/conversation.py
- [x] app/models/__init__.py
- [x] alembic init + first migration

### Phase 2 — Auth
- [x] app/auth/utils.py — hash, verify, JWT
- [x] app/auth/schemas.py
- [x] app/auth/service.py
- [x] app/auth/router.py — POST /auth/register, /auth/login
- [x] app/dependencies.py — get_db, get_current_user

### Phase 3 — Documents
- [x] app/documents/storage.py
- [x] app/documents/parser.py — PDF, DOCX, TXT + OCR
- [x] app/documents/schemas.py
- [x] app/documents/service.py
- [x] app/documents/router.py

### Phase 4 — RAG
- [x] app/rag/chunker.py
- [x] app/rag/embedder.py
- [x] app/rag/vector_store.py — ChromaDB
- [x] app/rag/retriever.py

### Phase 5 — LLM (Gemini)
- [x] app/llm/prompts.py
- [x] app/llm/gemini_provider.py
- [x] app/llm/client.py

### Phase 6 — Chat
- [x] app/chat/schemas.py
- [x] app/chat/streaming.py — SSE
- [x] app/chat/service.py
- [x] app/chat/router.py

### Phase 7 — Analytics
- [x] app/analytics/schemas.py
- [x] app/analytics/service.py
- [x] app/analytics/router.py

### Phase 8 — Entry Point
- [ ] app/main.py — CORS, routers, startup
- [ ] requirements.txt
- [ ] Dockerfile
- [ ] .env.example

---

## FRONTEND (Account 2 — branch: frontend)

### Phase 1 — Setup
- [ ] package.json, vite.config.js, tailwind, postcss
- [ ] index.html, .env
- [ ] src/globals.css

### Phase 2 — Core
- [ ] src/main.jsx + App.jsx
- [ ] src/utils/cn.js + formatters.js
- [ ] src/api/client.js + auth.js + documents.js + chat.js + analytics.js
- [ ] src/store — auth, document, chat, analytics
- [ ] src/hooks — useAuth, useDocuments, useChat, useCountUp

### Phase 3 — UI Primitives
- [ ] Button, Spinner, Input, Badge, EmptyState, Avatar

### Phase 4 — Layout
- [ ] AppShell, Sidebar, TopBar

### Phase 5 — Pages
- [ ] AuthPage (Login + Register)
- [ ] DashboardPage
- [ ] DocumentsPage
- [ ] ChatPage
- [ ] AnalyticsPage

### Phase 6 — Components
- [ ] auth: LoginForm, RegisterForm
- [ ] documents: UploadZone, DocumentCard, DocumentGrid, FileTypeIcon
- [ ] chat: ChatInput, MessageBubble, HistorySidebar, TypingIndicator, SourceChip, EmptyChat
- [ ] analytics: StatCard, ActivityChart, DonutChart

---

## SHARED / INTEGRATION
- [ ] Test auth flow end to end
- [ ] Test document upload + RAG pipeline
- [ ] Test chat ask + streaming
- [ ] Test analytics APIs
- [ ] README.md complete
- [ ] Docker compose working