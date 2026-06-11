import { Trash2, Calendar, HardDrive, Layers } from 'lucide-react'
import FileTypeIcon from './FileTypeIcon'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { formatBytes, formatRelativeTime, truncateText } from '../../utils/formatters'

export default function DocumentCard({ doc, onDelete }) {
  return (
    <div
      className='card card-hover animate-fade-in group'
      style={{ padding: '1.25rem' }}
    >
      {/* Header */}
      <div className='flex items-start gap-3 mb-4'>
        <FileTypeIcon type={doc.file_type} size='md' />

        <div className='flex-1 min-w-0'>
          <p
            className='font-semibold text-sm leading-tight truncate mb-1'
            style={{ color: 'var(--text-primary)' }}
            title={doc.original_filename}
          >
            {truncateText(doc.original_filename, 40)}
          </p>
          <Badge variant={doc.file_type}>
            {doc.file_type?.toUpperCase()}
          </Badge>
        </div>

        {/* Delete button */}
        <button
          onClick={() => onDelete(doc.id)}
          className='opacity-0 group-hover:opacity-100 transition-all duration-200 p-1.5 rounded-lg hover:bg-red-500/10'
          style={{ color: 'var(--text-secondary)' }}
          title='Delete document'
        >
          <Trash2
            size={15}
            className='hover:text-red-400 transition-colors'
          />
        </button>
      </div>

      {/* Divider */}
      <hr className='divider' style={{ margin: '0 0 0.875rem 0' }} />

      {/* Meta info */}
      <div className='space-y-2'>
        <div className='flex items-center gap-2'>
          <HardDrive size={13} style={{ color: 'var(--text-secondary)' }} />
          <span className='text-xs' style={{ color: 'var(--text-secondary)' }}>
            {formatBytes(doc.file_size)}
          </span>
        </div>

        <div className='flex items-center gap-2'>
          <Layers size={13} style={{ color: 'var(--text-secondary)' }} />
          <span className='text-xs' style={{ color: 'var(--text-secondary)' }}>
            {doc.chunk_count > 0
              ? `${doc.chunk_count} chunks indexed`
              : 'Indexing...'}
          </span>
        </div>

        <div className='flex items-center gap-2'>
          <Calendar size={13} style={{ color: 'var(--text-secondary)' }} />
          <span className='text-xs' style={{ color: 'var(--text-secondary)' }}>
            {formatRelativeTime(doc.uploaded_at)}
          </span>
        </div>
      </div>

      {/* Chunk status indicator */}
      {doc.chunk_count === 0 && (
        <div
          className='mt-3 px-3 py-2 rounded-lg text-xs flex items-center gap-2'
          style={{
            background: 'rgba(245,158,11,0.1)',
            color: '#f59e0b',
          }}
        >
          <div
            className='w-2 h-2 rounded-full animate-pulse'
            style={{ background: '#f59e0b' }}
          />
          Processing document...
        </div>
      )}
    </div>
  )
}