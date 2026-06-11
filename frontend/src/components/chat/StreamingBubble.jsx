import TypingIndicator from './TypingIndicator'

export default function StreamingBubble({ text }) {
  if (!text) return <TypingIndicator />

  return (
    <div className='flex items-start gap-3 animate-fade-in'>
      {/* AI avatar */}
      <div
        className='w-7 h-7 rounded-full flex items-center justify-center
          flex-shrink-0 text-xs font-bold text-white mt-1'
        style={{ background: 'var(--accent)' }}
      >
        AI
      </div>

      <div className='flex-1 min-w-0 max-w-[85%]'>
        <div
          className='message-ai'
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
        >
          <p
            className='text-sm leading-relaxed whitespace-pre-wrap streaming-cursor'
            style={{ color: 'var(--text-primary)' }}
          >
            {text}
          </p>
        </div>
      </div>
    </div>
  )
}