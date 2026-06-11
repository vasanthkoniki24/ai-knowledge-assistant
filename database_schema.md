# Database Schema

## users
```
| Column     | Type         | Constraints                  |
|------------|--------------|------------------------------|
| id         | UUID         | PRIMARY KEY, default uuid4() |
| email      | VARCHAR(255) | UNIQUE, NOT NULL             |
| password   | VARCHAR(255) | NOT NULL (bcrypt hash)       |
| role       | VARCHAR(20)  | DEFAULT 'user'               |
| created_at | TIMESTAMP    | DEFAULT NOW()                |
```

## documents
```
| Column            | Type         | Constraints                        |
|-------------------|--------------|------------------------------------|
| id                | UUID         | PRIMARY KEY, default uuid4()       |
| user_id           | UUID         | FK → users.id, ON DELETE CASCADE   |
| filename          | VARCHAR(255) | NOT NULL (stored name)             |
| original_filename | VARCHAR(255) | NOT NULL (user's original name)    |
| file_type         | VARCHAR(10)  | NOT NULL — 'pdf', 'docx', 'txt'   |
| file_size         | BIGINT       | bytes                              |
| file_path         | TEXT         | NOT NULL                           |
| chunk_count       | INT          | DEFAULT 0                          |
| uploaded_at       | TIMESTAMP    | DEFAULT NOW()                      |
```

## conversations
```
| Column     | Type      | Constraints                       |
|------------|-----------|-----------------------------------|
| id         | UUID      | PRIMARY KEY, default uuid4()      |
| user_id    | UUID      | FK → users.id, ON DELETE CASCADE  |
| question   | TEXT      | NOT NULL                          |
| answer     | TEXT      | NOT NULL                          |
| sources    | JSONB     | array of {document_id, filename, snippet} |
| created_at | TIMESTAMP | DEFAULT NOW()    
```                 |

## Indexes
- documents(user_id)
- conversations(user_id)
- conversations(created_at DESC)

## Notes
- All UUIDs generated server-side
- sources stored as JSONB array for flexibility
- No soft delete — hard delete cascades to ChromaDB cleanup