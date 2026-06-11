import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, RefreshCw, MessageSquare, HardDrive, Database } from 'lucide-react'
import { useDocuments } from '../hooks/useDocuments'
import { UploadZone } from '../components/documents'
import { DocumentGrid } from '../components/documents'
import { ConfirmModal } from '../components/ui/Modal'
import ErrorAlert from '../components/ui/ErrorAlert'
import { formatBytes } from '../utils/formatters'

export default function DocumentsPage() {
  const navigate = useNavigate()
  const uploadRef = useRef(null)

  const {
    documents, isLoading, isUploading, uploadProgress,
    error, deleteConfirmId,
    uploadDocument, deleteDocument, setDeleteConfirmId,
    fetchDocuments, clearError, hasDocuments, totalSize,
  } = useDocuments()

  const indexed = documents.filter((d) => d.chunk_count > 0).length

  return (
    <div className='max-w-5xl mx-auto space-y-6 animate-fade-in'>

      {/* ── Header ── */}
      <div className='flex items-start justify-between'>
        <div>
          <h1 className='text-xl font-bold' style={{ color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>
            Documents
          </h1>
          <p className='text-sm mt-0.5' style={{ color: 'var(--text-secondary)' }}>
            Upload and manage your knowledge base files
          </p>
        </div>
        <div className='flex items-center gap-2'>
          <button
            className='btn btn-ghost'
            onClick={fetchDocuments}
            disabled={isLoading}
          >
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
            Refresh
          </button>
          {hasDocuments && (
            <button className='btn btn-secondary' onClick={() => navigate('/chat')}>
              <MessageSquare size={14} />
              Ask Questions
            </button>
          )}
        </div>
      </div>

      {/* ── Stats bar ── */}
      {hasDocuments && (
        <div
          className='flex items-center gap-5 px-5 py-3 rounded-xl'
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
        >
          {[
            {
              icon: <span className='w-2 h-2 rounded-full' style={{ background: 'var(--success)', display: 'inline-block' }} />,
              value: documents.length,
              label: documents.length === 1 ? 'document' : 'documents',
            },
            {
              icon: <HardDrive size={13} style={{ color: 'var(--text-secondary)' }} />,
              value: formatBytes(totalSize),
              label: 'total size',
            },
            {
              icon: <Database size={13} style={{ color: 'var(--accent)' }} />,
              value: indexed,
              label: 'indexed',
            },
          ].map((s, i) => (
            <div key={i} className='flex items-center gap-2'>
              {i > 0 && <div className='w-px h-4' style={{ background: 'var(--border)' }} />}
              {s.icon}
              <span className='text-sm font-semibold' style={{ color: 'var(--text-primary)' }}>{s.value}</span>
              <span className='text-sm' style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* ── Error ── */}
      {error && <ErrorAlert message={error} onClose={clearError} />}

      {/* ── Upload zone ── */}
      <div
        ref={uploadRef}
        className='rounded-2xl p-6'
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
      >
        <div className='flex items-center gap-2 mb-5'>
          <div
            className='w-7 h-7 rounded-lg flex items-center justify-center'
            style={{ background: 'var(--accent-subtle)', border: '1px solid rgba(99,102,241,0.2)' }}
          >
            <Upload size={14} style={{ color: 'var(--accent)' }} />
          </div>
          <h2 className='text-sm font-semibold' style={{ color: 'var(--text-primary)' }}>
            Upload Document
          </h2>
          <span className='text-xs ml-auto' style={{ color: 'var(--text-muted)' }}>
            PDF, DOCX, TXT · max 20 MB
          </span>
        </div>
        <UploadZone
          onUpload={uploadDocument}
          isUploading={isUploading}
          uploadProgress={uploadProgress}
          error={null}
        />
      </div>

      {/* ── Document grid ── */}
      <div
        className='rounded-2xl p-6'
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
      >
        <div className='flex items-center justify-between mb-5'>
          <h2 className='text-sm font-semibold' style={{ color: 'var(--text-primary)' }}>
            Your Documents
          </h2>
          {hasDocuments && (
            <span className='text-xs' style={{ color: 'var(--text-secondary)' }}>
              {documents.length} {documents.length === 1 ? 'file' : 'files'}
            </span>
          )}
        </div>
        <DocumentGrid
          documents={documents}
          isLoading={isLoading}
          onDelete={(id) => setDeleteConfirmId(id)}
          onUploadClick={() => uploadRef.current?.scrollIntoView({ behavior: 'smooth' })}
        />
      </div>

      {/* ── Delete modal ── */}
      <ConfirmModal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        onConfirm={async () => { if (deleteConfirmId) await deleteDocument(deleteConfirmId) }}
        title='Delete Document'
        message='This permanently deletes the document and all its indexed content. This cannot be undone.'
        confirmLabel='Delete'
      />
    </div>
  )
}