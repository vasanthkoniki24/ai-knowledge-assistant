import { cn } from '../../utils/cn'
import Spinner from './Spinner'

const variants = {
  primary: 'bg-[#6366f1] hover:bg-[#4f46e5] text-white',
  secondary: 'bg-[#1e2130] hover:bg-[#2a2d3e] text-[#e2e8f0] border border-[#2a2d3e]',
  danger: 'bg-[#ef4444] hover:bg-[#dc2626] text-white',
  ghost: 'bg-transparent hover:bg-[#1e2130] text-[#94a3b8] hover:text-[#e2e8f0]',
  outline: 'bg-transparent border border-[#6366f1] text-[#6366f1] hover:bg-[#6366f1] hover:text-white',
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
  icon: 'p-2',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className = '',
  onClick,
  type = 'button',
  fullWidth = false,
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex items-center justify-center gap-2',
        'font-medium rounded-lg',
        'transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366f1]',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {isLoading ? (
        <>
          <Spinner size='sm' color='current' />
          <span>{children}</span>
        </>
      ) : (
        children
      )}
    </button>
  )
}