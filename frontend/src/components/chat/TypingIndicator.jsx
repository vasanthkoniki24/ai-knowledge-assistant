export default function TypingIndicator() {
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

      {/* Dots */}
      <div
        className='flex items-center gap-1.5 px-4 py-3 rounded-xl'
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
        }}
      >
        <span className='typing-dot' />
        <span className='typing-dot' />
        <span className='typing-dot' />
      </div>
    </div>
  )
}