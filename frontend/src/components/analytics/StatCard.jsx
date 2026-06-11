import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import Spinner from '../ui/Spinner'

export default function StatCard({
  title,
  value,
  icon: Icon,
  iconColor = 'var(--accent)',
  iconBg = 'rgba(99,102,241,0.12)',
  trend = null,
  trendLabel = '',
  isLoading = false,
  suffix = '',
}) {
  const renderTrend = () => {
    if (trend === null) return null
    if (trend > 0) return (
      <div className='flex items-center gap-1' style={{ color: '#22c55e' }}>
        <TrendingUp size={13} />
        <span className='text-xs font-medium'>+{trend}% {trendLabel}</span>
      </div>
    )
    if (trend < 0) return (
      <div className='flex items-center gap-1' style={{ color: '#ef4444' }}>
        <TrendingDown size={13} />
        <span className='text-xs font-medium'>{trend}% {trendLabel}</span>
      </div>
    )
    return (
      <div className='flex items-center gap-1'
        style={{ color: 'var(--text-secondary)' }}>
        <Minus size={13} />
        <span className='text-xs font-medium'>No change {trendLabel}</span>
      </div>
    )
  }

  return (
    <div
      className='card card-hover animate-fade-in'
      style={{ padding: '1.5rem' }}
    >
      <div className='flex items-start justify-between mb-4'>
        <div>
          <p
            className='text-xs font-medium uppercase tracking-wide mb-1'
            style={{ color: 'var(--text-secondary)' }}
          >
            {title}
          </p>
          {isLoading ? (
            <div className='flex items-center gap-2 mt-2'>
              <Spinner size='sm' />
            </div>
          ) : (
            <p
              className='text-3xl font-bold tracking-tight'
              style={{ color: 'var(--text-primary)' }}
            >
              {value?.toLocaleString() ?? '—'}
              {suffix && (
                <span
                  className='text-base font-normal ml-1'
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {suffix}
                </span>
              )}
            </p>
          )}
        </div>

        {Icon && (
          <div
            className='w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0'
            style={{ background: iconBg }}
          >
            <Icon size={20} style={{ color: iconColor }} />
          </div>
        )}
      </div>

      {!isLoading && renderTrend()}
    </div>
  )
}