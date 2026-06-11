import { AlertCircle, X } from 'lucide-react'

export default function ErrorAlert({ message, onClose }) {
  if (!message) return null

  return (
    <div
      className='flex items-start gap-3 p-4 rounded-lg animate-fade-in'
      style={{
        background: 'rgba(239,68,68,0.1)',
        border: '1px solid rgba(239,68,68,0.3)',
      }}
    >
      <AlertCircle size={16} style={{ color: '#ef4444', marginTop: 2, flexShrink: 0 }} />
      <p className='text-sm flex-1' style={{ color: '#ef4444' }}>
        {message}
      </p>
      {onClose && (
        <button
          onClick={onClose}
          className='flex-shrink-0 transition-opacity hover:opacity-70'
          style={{ color: '#ef4444' }}
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}