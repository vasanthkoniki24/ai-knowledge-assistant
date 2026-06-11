import { User, Copy, Check } from 'lucide-react'
import { useState } from 'react'
import SourceChip from './SourceChip'
import { formatRelativeTime } from '../../utils/formatters'

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore
    }
  }

  return (
    <button
      onClick={handleCopy}
      className='opacity-0 group-hover:opacity-100 transition-all duration-200
        p-1.5 rounded-lg hover:bg-[#2a2d3e]'
      style={{ color: 'var(--text-secondary)' }}
      title='Copy message'
    >
      {copied ? (
        <Check size={13} style={{ color: '#22c55e' }} />
      ) : (
        <Copy size={13} />
      )}
    </button>
  )
}

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user'
  const isError = message.isError

  if (isUser) {
    return (
      <div className='flex items-start justify-end gap-3 animate-slide-up group'>
        <div className='flex flex-col items-end gap-1 max-w-[75%]'>
          <div className='message-user'>
            <p className='text-sm leading-relaxed whitespace-pre-wrap'>
              {message.content}
            </p>
          </div>
          {message.timestamp && (
            <span
              className='text-[11px]'
              style={{ color: 'var(--text-secondary)' }}
            >
              {formatRelativeTime(message.timestamp)}
            </span>
          )}
        </div>

        {/* User avatar */}
        <div
          className='w-7 h-7 rounded-full flex items-center justify-center
            flex-shrink-0 mt-1'
          style={{ background: 'rgba(99,102,241,0.2)' }}
        >
          <User size={14} style={{ color: 'var(--accent)' }} />
        </div>
      </div>
    )
  }

  // AI message
  return (
    <div className='flex items-start gap-3 animate-slide-up group'>
      {/* AI avatar */}
      <div
        className='w-7 h-7 rounded-full flex items-center justify-center
          flex-shrink-0 text-xs font-bold text-white mt-1'
        style={{
          background: isError
            ? '#ef4444'
            : 'var(--accent)',
        }}
      >
        AI
      </div>

      <div className='flex-1 min-w-0 max-w-[85%]'>
        {/* Message bubble */}
        <div
          className='message-ai relative'
          style={{
            borderColor: isError
              ? 'rgba(239,68,68,0.3)'
              : 'var(--border)',
            background: isError
              ? 'rgba(239,68,68,0.06)'
              : 'var(--bg-card)',
          }}
        >
          {/* Copy button */}
          <div className='absolute top-2 right-2'>
            <CopyButton text={message.content} />
          </div>

          <p
            className='text-sm leading-relaxed whitespace-pre-wrap pr-6'
            style={{
              color: isError ? '#ef4444' : 'var(--text-primary)',
            }}
          >
            {message.content}
          </p>
        </div>

        {/* Sources */}
        {message.sources && message.sources.length > 0 && (
          <div className='mt-3 space-y-2'>
            <p
              className='text-xs font-medium uppercase tracking-wide'
              style={{ color: 'var(--text-secondary)' }}
            >
              Sources ({message.sources.length})
            </p>
            {message.sources.map((source, i) => (
              <SourceChip key={i} source={source} index={i} />
            ))}
          </div>
        )}

        {message.timestamp && (
          <span
            className='text-[11px] mt-1 block'
            style={{ color: 'var(--text-secondary)' }}
          >
            {formatRelativeTime(message.timestamp)}
          </span>
        )}
      </div>
    </div>
  )
}