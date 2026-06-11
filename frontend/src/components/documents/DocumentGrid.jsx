import { FileText } from 'lucide-react'
import DocumentCard from './DocumentCard'
import EmptyState from '../ui/EmptyState'
import Button from '../ui/Button'
import Spinner from '../ui/Spinner'
import { Upload } from 'lucide-react'

export default function DocumentGrid({
  documents = [],
  isLoading = false,
  onDelete,
  onUploadClick,
}) {
  if (isLoading) {
    return (
      <div className='flex items-center justify-center py-20'>
        <div className='text-center space-y-3'>
          <Spinner size='lg' />
          <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>
            Loading documents...
          </p>
        </div>
      </div>
    )
  }

  if (documents.length === 0) {
    return (
      <EmptyState
        icon={<FileText size={28} />}
        title='No documents yet'
        description='Upload your first PDF, DOCX, or TXT file. AI will index it and answer questions based on its content.'
        action={
          <Button onClick={onUploadClick} variant='primary'>
            <Upload size={16} />
            Upload Your First Document
          </Button>
        }
      />
    )
  }

  return (
    <div>
      <p
        className='text-xs mb-4'
        style={{ color: 'var(--text-secondary)' }}
      >
        {documents.length} document{documents.length !== 1 ? 's' : ''} uploaded
      </p>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
        {documents.map((doc) => (
          <DocumentCard
            key={doc.id}
            doc={doc}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}