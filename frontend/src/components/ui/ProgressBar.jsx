export default function ProgressBar({ value = 0, label = '' }) {
  return (
    <div className='w-full'>
      {label && (
        <div className='flex justify-between mb-1.5'>
          <span className='text-xs' style={{ color: 'var(--text-secondary)' }}>
            {label}
          </span>
          <span className='text-xs font-medium' style={{ color: 'var(--accent)' }}>
            {value}%
          </span>
        </div>
      )}
      <div className='progress-bar'>
        <div
          className='progress-bar-fill'
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  )
}