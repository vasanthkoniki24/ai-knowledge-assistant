import { FileText, ExternalLink } from 'lucide-react'
import { truncateText } from '../../utils/formatters'

export default function SourceChip({ source, index }) {
  return (
    <div
      className='group flex items-start gap-2 px-3 py-2.5 rounded-lg
        text-xs transition-all duration-200 cursor-default'
      style={{
        background: 'rgba(99,102,241,0.08)',
        border: '1px solid rgba(99,102,241,0.2)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)'
        e.currentTarget.style.background = 'rgba(99,102,241,0.12)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(99,102,241,0.2)'
        e.currentTarget.style.background = 'rgba(99,102,241,0.08)'
      }}
    >
      {/* Source number */}
      <span
        className='flex-shrink-0 w-4 h-4 rounded-full flex items-center
          justify-center text-[10px] font-bold text-white'
        style={{ background: 'var(--accent)' }}
      >
        {index + 1}
      </span>

      <div className='flex-1 min-w-0'>
        {/* Filename */}
        <div className='flex items-center gap-1 mb-0.5'>
          <FileText size={11} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          <span
            className='font-semibold truncate'
            style={{ color: 'var(--accent)' }}
          >
            {source.filename}
          </span>
        </div>

        {/* Snippet */}
        {source.snippet && (
          <p
            className='leading-relaxed'
            style={{ color: 'var(--text-secondary)' }}
          >
            {truncateText(source.snippet, 120)}
          </p>
        )}
      </div>
    </div>
  )
}