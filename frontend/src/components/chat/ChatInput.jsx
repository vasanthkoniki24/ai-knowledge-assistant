import { useState, useRef, useEffect } from 'react'
import { Send, Square } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function ChatInput({
  onSend,
  isStreaming = false,
  disabled = false,
  placeholder = 'Ask a question about your documents...',
}) {
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  // Auto resize textarea
  useEffect(() => {
    const ta = textareaRef.current
    if (!ta) return
    ta.style.height = 'auto'
    ta.style.height = Math.min(ta.scrollHeight, 160) + 'px'
  }, [value])

  const handleSend = () => {
    const trimmed = value.trim()
    if (!trimmed || isStreaming || disabled) return
    onSend(trimmed)
    setValue('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const canSend = value.trim().length > 0 && !isStreaming && !disabled

  return (
    <div
      className='flex items-end gap-3 p-3 rounded-2xl transition-all duration-200'
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        boxShadow: '0 -4px 24px rgba(0,0,0,0.15)',
      }}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={
          isStreaming ? 'AI is thinking...' : placeholder
        }
        disabled={isStreaming || disabled}
        rows={1}
        className={cn(
          'flex-1 resize-none text-sm leading-relaxed',
          'bg-transparent border-none outline-none',
          'placeholder:text-[var(--text-secondary)]',
          'max-h-40 overflow-y-auto',
          'disabled:opacity-50 disabled:cursor-not-allowed'
        )}
        style={{ color: 'var(--text-primary)' }}
      />

      {/* Send / Stop button */}
      <button
        onClick={handleSend}
        disabled={!canSend && !isStreaming}
        className={cn(
          'flex-shrink-0 w-9 h-9 rounded-xl',
          'flex items-center justify-center',
          'transition-all duration-200',
          canSend || isStreaming
            ? 'opacity-100 scale-100'
            : 'opacity-40 scale-95'
        )}
        style={{
          background: isStreaming
            ? 'rgba(239,68,68,0.15)'
            : canSend
            ? 'var(--accent)'
            : 'var(--bg-secondary)',
          color: isStreaming
            ? '#ef4444'
            : canSend
            ? 'white'
            : 'var(--text-secondary)',
        }}
        title={isStreaming ? 'AI is responding...' : 'Send message (Enter)'}
      >
        {isStreaming ? (
          <Square size={14} fill='currentColor' />
        ) : (
          <Send size={15} />
        )}
      </button>
    </div>
  )
}