import { cn } from '../../utils/cn'

export default function EmptyState({
  icon,
  title,
  description,
  action,
  className = '',
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center',
        'text-center py-16 px-6',
        className
      )}
    >
      {icon && (
        <div
          className='w-16 h-16 rounded-2xl flex items-center justify-center mb-4'
          style={{
            background: 'rgba(99,102,241,0.1)',
            color: '#6366f1',
          }}
        >
          {icon}
        </div>
      )}

      <h3
        className='text-lg font-semibold mb-2'
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </h3>

      {description && (
        <p
          className='text-sm max-w-sm mb-6'
          style={{ color: 'var(--text-secondary)' }}
        >
          {description}
        </p>
      )}

      {action && <div>{action}</div>}
    </div>
  )
}