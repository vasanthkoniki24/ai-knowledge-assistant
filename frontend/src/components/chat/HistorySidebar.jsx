import { MessageSquare, Trash2, Plus, Clock } from 'lucide-react'
import { cn } from '../../utils/cn'
import { formatRelativeTime, truncateText } from '../../utils/formatters'
import Spinner from '../ui/Spinner'
import Button from '../ui/Button'

export default function HistorySidebar({
  history = [],
  activeId = null,
  isLoading = false,
  isClearing = false,
  onSelect,
  onClear,
  onNewChat,
}) {
  return (
    <div
      className='flex flex-col h-full'
      style={{
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border)',
        width: 260,
        flexShrink: 0,
      }}
    >
      {/* Header */}
      <div
        className='flex items-center justify-between px-4 py-4'
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <div className='flex items-center gap-2'>
          <Clock size={15} style={{ color: 'var(--text-secondary)' }} />
          <span
            className='text-sm font-semibold'
            style={{ color: 'var(--text-primary)' }}
          >
            History
          </span>
        </div>

        {history.length > 0 && (
          <button
            onClick={onClear}
            disabled={isClearing}
            className='p-1.5 rounded-lg transition-colors hover:bg-red-500/10
              disabled:opacity-50'
            style={{ color: 'var(--text-secondary)' }}
            title='Clear all history'
          >
            {isClearing ? (
              <Spinner size='xs' />
            ) : (
              <Trash2
                size={14}
                className='hover:text-red-400 transition-colors'
              />
            )}
          </button>
        )}
      </div>

      {/* New chat button */}
      <div className='px-3 py-3'>
        <button
          onClick={onNewChat}
          className='w-full flex items-center gap-2 px-3 py-2.5 rounded-xl
            text-sm font-medium transition-all duration-200'
          style={{
            background: 'rgba(99,102,241,0.12)',
            color: 'var(--accent)',
            border: '1px solid rgba(99,102,241,0.2)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(99,102,241,0.2)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(99,102,241,0.12)'
          }}
        >
          <Plus size={16} />
          New Chat
        </button>
      </div>

      {/* History list */}
      <div className='flex-1 overflow-y-auto px-3 pb-3 space-y-1'>
        {isLoading ? (
          <div className='flex justify-center py-8'>
            <Spinner size='sm' />
          </div>
        ) : history.length === 0 ? (
          <div className='text-center py-8 px-4'>
            <MessageSquare
              size={24}
              className='mx-auto mb-2 opacity-30'
              style={{ color: 'var(--text-secondary)' }}
            />
            <p
              className='text-xs'
              style={{ color: 'var(--text-secondary)' }}
            >
              No conversations yet
            </p>
          </div>
        ) : (
          history.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelect(item)}
              className={cn(
                'w-full text-left px-3 py-3 rounded-xl',
                'transition-all duration-200 group'
              )}
              style={{
                background:
                  activeId === item.id
                    ? 'rgba(99,102,241,0.15)'
                    : 'transparent',
                border:
                  activeId === item.id
                    ? '1px solid rgba(99,102,241,0.25)'
                    : '1px solid transparent',
              }}
              onMouseEnter={(e) => {
                if (activeId !== item.id) {
                  e.currentTarget.style.background = 'var(--bg-card)'
                  e.currentTarget.style.borderColor = 'var(--border)'
                }
              }}
              onMouseLeave={(e) => {
                if (activeId !== item.id) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.borderColor = 'transparent'
                }
              }}
            >
              {/* Question preview */}
              <p
                className='text-xs font-medium leading-snug mb-1 line-clamp-2'
                style={{
                  color:
                    activeId === item.id
                      ? 'var(--accent)'
                      : 'var(--text-primary)',
                }}
              >
                {truncateText(item.question, 70)}
              </p>

              {/* Answer preview */}
              <p
                className='text-[11px] leading-snug line-clamp-1 mb-1.5'
                style={{ color: 'var(--text-secondary)' }}
              >
                {truncateText(item.answer, 60)}
              </p>

              {/* Timestamp */}
              <p
                className='text-[10px]'
                style={{ color: 'var(--text-secondary)', opacity: 0.7 }}
              >
                {formatRelativeTime(item.created_at)}
              </p>
            </button>
          ))
        )}
      </div>
    </div>
  )
}