import { MessageSquare, FileText, Lightbulb } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'

const suggestions = [
  'What is the leave policy?',
  'Summarize the onboarding process.',
  'What is the notice period?',
  'What are the key points in this document?',
]

export default function EmptyChat({ onSuggestionClick, hasDocuments }) {
  const navigate = useNavigate()

  return (
    <div className='flex flex-col items-center justify-center h-full py-16 px-6 text-center'>
      {/* Icon */}
      <div
        className='w-16 h-16 rounded-2xl flex items-center justify-center mb-5'
        style={{ background: 'rgba(99,102,241,0.12)' }}
      >
        <MessageSquare size={28} style={{ color: 'var(--accent)' }} />
      </div>

      <h2
        className='text-xl font-bold mb-2'
        style={{ color: 'var(--text-primary)' }}
      >
        Ask your documents anything
      </h2>

      {!hasDocuments ? (
        <>
          <p
            className='text-sm max-w-sm mb-6'
            style={{ color: 'var(--text-secondary)' }}
          >
            You have no documents uploaded yet. Upload a PDF, DOCX, or TXT
            file first, then come back to ask questions.
          </p>
          <Button onClick={() => navigate('/documents')}>
            <FileText size={16} />
            Upload Documents
          </Button>
        </>
      ) : (
        <>
          <p
            className='text-sm max-w-sm mb-8'
            style={{ color: 'var(--text-secondary)' }}
          >
            AI will answer based only on your uploaded documents. Try one of
            these questions or type your own.
          </p>

          {/* Suggestion chips */}
          <div className='flex flex-col gap-2 w-full max-w-sm'>
            <div
              className='flex items-center gap-2 mb-1'
            >
              <Lightbulb size={13} style={{ color: 'var(--text-secondary)' }} />
              <span
                className='text-xs font-medium uppercase tracking-wide'
                style={{ color: 'var(--text-secondary)' }}
              >
                Suggested questions
              </span>
            </div>
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => onSuggestionClick(s)}
                className='w-full text-left px-4 py-3 rounded-xl text-sm
                  transition-all duration-200 hover:scale-[1.01]'
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}