import { forwardRef } from 'react'
import { cn } from '../../utils/cn'

const Input = forwardRef(function Input(
  {
    label,
    error,
    hint,
    leftIcon,
    rightIcon,
    className = '',
    containerClassName = '',
    type = 'text',
    ...props
  },
  ref
) {
  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      {label && (
        <label className='text-sm font-medium'
          style={{ color: 'var(--text-primary)' }}>
          {label}
        </label>
      )}

      <div className='relative'>
        {leftIcon && (
          <div className='absolute left-3 top-1/2 -translate-y-1/2'
            style={{ color: 'var(--text-secondary)' }}>
            {leftIcon}
          </div>
        )}

        <input
          ref={ref}
          type={type}
          className={cn(
            'w-full rounded-lg text-sm transition-all duration-200',
            'py-2.5',
            leftIcon ? 'pl-10 pr-4' : 'px-4',
            rightIcon ? 'pr-10' : '',
            error
              ? 'border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/20'
              : '',
            className
          )}
          style={{
            background: 'var(--bg-secondary)',
            border: `1px solid ${error ? '#ef4444' : 'var(--border)'}`,
            color: 'var(--text-primary)',
          }}
          {...props}
        />

        {rightIcon && (
          <div className='absolute right-3 top-1/2 -translate-y-1/2'
            style={{ color: 'var(--text-secondary)' }}>
            {rightIcon}
          </div>
        )}
      </div>

      {error && (
        <p className='text-xs' style={{ color: '#ef4444' }}>
          {error}
        </p>
      )}

      {hint && !error && (
        <p className='text-xs' style={{ color: 'var(--text-secondary)' }}>
          {hint}
        </p>
      )}
    </div>
  )
})

export default Input