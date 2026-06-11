import { cn } from '../../utils/cn'

const sizes = {
  xs: 'w-3 h-3 border',
  sm: 'w-4 h-4 border-2',
  md: 'w-6 h-6 border-2',
  lg: 'w-8 h-8 border-2',
  xl: 'w-12 h-12 border-4',
}

const colors = {
  accent: 'border-[#6366f1] border-t-transparent',
  white: 'border-white border-t-transparent',
  current: 'border-current border-t-transparent',
  muted: 'border-[#94a3b8] border-t-transparent',
}

export default function Spinner({
  size = 'md',
  color = 'accent',
  className = '',
}) {
  return (
    <div
      className={cn(
        'rounded-full animate-spin',
        sizes[size],
        colors[color],
        className
      )}
      role='status'
      aria-label='Loading'
    />
  )
}

export function FullPageSpinner({ message = 'Loading...' }) {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center gap-4'
      style={{ background: 'var(--bg-primary)' }}>
      <Spinner size='xl' />
      <p style={{ color: 'var(--text-secondary)' }} className='text-sm'>
        {message}
      </p>
    </div>
  )
}