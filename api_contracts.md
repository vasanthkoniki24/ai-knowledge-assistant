# API Contracts

## Base URL
http://localhost:9000/api

## Auth Header (all protected routes)
Authorization: Bearer <jwt_token>

---

## AUTH

### POST /auth/register
Request:
{
  "email": "john@example.com",
  "password": "123456"
}
Response 201:
{
  "id": "uuid",
  "email": "john@example.com",
  "message": "User created successfully"
}
Errors:
- 400: Email already registered
- 422: Validation error

### POST /auth/login
Request:
{
  "email": "john@example.com",
  "password": "123456"
}
Response 200:
{
  "access_token": "jwt_token",
  "token_type": "bearer"
}
Errors:
- 401: Invalid credentials

---

## DOCUMENTS

### POST /documents/upload
Auth: Required
Body: multipart/form-data { file: File }
Response 201:
{
  "id": "uuid",
  "filename": "abc_uuid.pdf",
  "original_filename": "policy.pdf",
  "file_type": "pdf",
  "file_size": 102400,
  "uploaded_at": "2026-06-10T10:00:00"
}
Errors:
- 400: Unsupported file type
- 400: File too large (max 20MB)
- 422: No file provided

### GET /documents
Auth: Required
Response 200:
[
  {
    "id": "uuid",
    "filename": "abc_uuid.pdf",
    "original_filename": "policy.pdf",
    "file_type": "pdf",
    "file_size": 102400,
    "uploaded_at": "2026-06-10T10:00:00"
  }
]

### GET /documents/{document_id}
Auth: Required
Response 200: same as single item above
Errors:
- 404: Document not found

### DELETE /documents/{document_id}
Auth: Required
Response 200:
{
  "message": "Document deleted"
}
Errors:
- 404: Document not found

---

## CHAT

### POST /chat/ask
Auth: Required
Request:
{
  "question": "What is leave policy?"
}
Response 200:
{
  "answer": "Employees are entitled to 12 paid leaves...",
  "sources": [
    {
      "document_id": "uuid",
      "filename": "policy.pdf",
      "snippet": "12 paid leaves per year"
    }
  ]
}
Errors:
- 400: No documents uploaded yet
- 500: AI service error

### POST /chat/ask/stream
Auth: Required
Request: same as /chat/ask
Response: text/event-stream (SSE)
Events:
  data: {"token": "Employees "}
  data: {"token": "are "}
  data: {"done": true, "sources": [...]}
Errors:
- 400: No documents uploaded

### GET /chat/history
Auth: Required
Response 200:
[
  {
    "id": "uuid",
    "question": "What is leave policy?",
    "answer": "Employees are entitled...",
    "sources": [...],
    "created_at": "2026-06-10T10:00:00"
  }
]

### DELETE /chat/history
Auth: Required
Response 200:
{
  "message": "History cleared"
}

---

## ANALYTICS (Admin role required)

### GET /analytics/overview
Auth: Required (admin)
Response 200:
{
  "documents": 12,
  "questions": 120,
  "users": 5
}

### GET /analytics/questions/timeseries
Auth: Required (admin)
Response 200:
[
  { "date": "2026-06-01", "count": 5 },
  { "date": "2026-06-02", "count": 8 }
]

### GET /analytics/documents/types
Auth: Required (admin)
Response 200:
{
  "pdf": 6,
  "docx": 4,
  "txt": 2
}

### GET /analytics/top-users
Auth: Required (admin)
Response 200:
[
  { "email": "john@example.com", "question_count": 45 },
  { "email": "jane@example.com", "question_count": 32 }
]

---

## SYSTEM

### GET /health
Response 200:
{
  "status": "ok"
}