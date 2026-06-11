import { cn } from '../../utils/cn'

const variants = {
  pdf:     { bg: 'rgba(239,68,68,0.15)',   color: '#ef4444' },
  docx:    { bg: 'rgba(59,130,246,0.15)',  color: '#3b82f6' },
  txt:     { bg: 'rgba(34,197,94,0.15)',   color: '#22c55e' },
  success: { bg: 'rgba(34,197,94,0.15)',   color: '#22c55e' },
  danger:  { bg: 'rgba(239,68,68,0.15)',   color: '#ef4444' },
  warning: { bg: 'rgba(245,158,11,0.15)',  color: '#f59e0b' },
  info:    { bg: 'rgba(99,102,241,0.15)',  color: '#6366f1' },
  muted:   { bg: 'rgba(148,163,184,0.15)', color: '#94a3b8' },
  admin:   { bg: 'rgba(168,85,247,0.15)',  color: '#a855f7' },
}

export default function Badge({
  children,
  variant = 'info',
  className = '',
  dot = false,
}) {
  const style = variants[variant] || variants.info

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5',
        'px-2.5 py-0.5 rounded-full',
        'text-xs font-semibold uppercase tracking-wide',
        className
      )}
      style={{ background: style.bg, color: style.color }}
    >
      {dot && (
        <span
          className='w-1.5 h-1.5 rounded-full'
          style={{ background: style.color }}
        />
      )}
      {children}
    </span>
  )
}