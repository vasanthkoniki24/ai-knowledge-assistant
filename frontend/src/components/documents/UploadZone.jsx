import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, X, CheckCircle, AlertCircle } from 'lucide-react'
import { cn } from '../../utils/cn'
import { formatBytes } from '../../utils/formatters'
import ProgressBar from '../ui/ProgressBar'
import FileTypeIcon from './FileTypeIcon'

const ACCEPTED_TYPES = {
  'application/pdf': ['.pdf'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'text/plain': ['.txt'],
}

const MAX_SIZE = 20 * 1024 * 1024 // 20MB

export default function UploadZone({
  onUpload,
  isUploading = false,
  uploadProgress = 0,
  error = null,
}) {
  const [selectedFile, setSelectedFile] = useState(null)
  const [fileError, setFileError] = useState(null)
  const [uploadDone, setUploadDone] = useState(false)

  const onDrop = useCallback(
    (acceptedFiles, rejectedFiles) => {
      setFileError(null)
      setUploadDone(false)

      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0]
        if (rejection.errors[0]?.code === 'file-too-large') {
          setFileError('File is too large. Maximum size is 20MB.')
        } else if (rejection.errors[0]?.code === 'file-invalid-type') {
          setFileError('Invalid file type. Only PDF, DOCX, and TXT are allowed.')
        } else {
          setFileError('File rejected. Please try another file.')
        }
        return
      }

      if (acceptedFiles.length > 0) {
        setSelectedFile(acceptedFiles[0])
      }
    },
    []
  )

  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      onDrop,
      accept: ACCEPTED_TYPES,
      maxSize: MAX_SIZE,
      multiple: false,
      disabled: isUploading,
    })

  const getFileType = (file) => {
    if (!file) return 'txt'
    const ext = file.name.split('.').pop()?.toLowerCase()
    return ['pdf', 'docx', 'txt'].includes(ext) ? ext : 'txt'
  }

  const handleUpload = async () => {
    if (!selectedFile || isUploading) return
    setFileError(null)
    try {
      await onUpload(selectedFile)
      setUploadDone(true)
      setSelectedFile(null)
      setTimeout(() => setUploadDone(false), 3000)
    } catch {
      // error handled in store
    }
  }

  const handleClear = () => {
    setSelectedFile(null)
    setFileError(null)
    setUploadDone(false)
  }

  return (
    <div className='space-y-3'>
      {/* Drop zone */}
      <div
        {...getRootProps()}
        className={cn(
          'relative border-2 border-dashed rounded-xl p-8',
          'flex flex-col items-center justify-center text-center',
          'cursor-pointer transition-all duration-200 select-none',
          isDragActive && !isDragReject
            ? 'border-[#6366f1] bg-[rgba(99,102,241,0.08)] scale-[1.01]'
            : '',
          isDragReject
            ? 'border-[#ef4444] bg-[rgba(239,68,68,0.05)]'
            : '',
          !isDragActive && !isDragReject
            ? 'border-[var(--border)] hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.04)]'
            : '',
          isUploading ? 'pointer-events-none opacity-60' : ''
        )}
      >
        <input {...getInputProps()} />

        {/* Icon */}
        <div
          className='w-14 h-14 rounded-2xl flex items-center justify-center mb-4'
          style={{
            background: isDragActive
              ? 'rgba(99,102,241,0.2)'
              : 'rgba(99,102,241,0.1)',
          }}
        >
          <Upload
            size={24}
            style={{
              color: isDragReject ? '#ef4444' : 'var(--accent)',
            }}
          />
        </div>

        {isDragActive && !isDragReject && (
          <p
            className='font-semibold text-sm'
            style={{ color: 'var(--accent)' }}
          >
            Drop your file here
          </p>
        )}

        {isDragReject && (
          <p className='font-semibold text-sm' style={{ color: '#ef4444' }}>
            File type not supported
          </p>
        )}

        {!isDragActive && (
          <>
            <p
              className='font-semibold text-sm mb-1'
              style={{ color: 'var(--text-primary)' }}
            >
              Drag & drop your file here
            </p>
            <p className='text-xs mb-3' style={{ color: 'var(--text-secondary)' }}>
              or click to browse
            </p>
            <div className='flex items-center gap-2'>
              {['PDF', 'DOCX', 'TXT'].map((ext) => (
                <span
                  key={ext}
                  className='px-2 py-0.5 rounded text-xs font-medium'
                  style={{
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {ext}
                </span>
              ))}
              <span
                className='text-xs'
                style={{ color: 'var(--text-secondary)' }}
              >
                · Max 20MB
              </span>
            </div>
          </>
        )}
      </div>

      {/* File error */}
      {(fileError || error) && (
        <div
          className='flex items-center gap-2 px-4 py-3 rounded-lg text-sm animate-fade-in'
          style={{
            background: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.2)',
            color: '#ef4444',
          }}
        >
          <AlertCircle size={15} />
          {fileError || error}
        </div>
      )}

      {/* Selected file preview */}
      {selectedFile && !isUploading && (
        <div
          className='flex items-center gap-3 px-4 py-3 rounded-xl animate-slide-up'
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
          }}
        >
          <FileTypeIcon type={getFileType(selectedFile)} size='sm' />
          <div className='flex-1 min-w-0'>
            <p
              className='text-sm font-medium truncate'
              style={{ color: 'var(--text-primary)' }}
            >
              {selectedFile.name}
            </p>
            <p className='text-xs' style={{ color: 'var(--text-secondary)' }}>
              {formatBytes(selectedFile.size)}
            </p>
          </div>
          <div className='flex items-center gap-2'>
            <button
              onClick={handleClear}
              className='p-1 rounded hover:bg-[#2a2d3e] transition-colors'
              style={{ color: 'var(--text-secondary)' }}
            >
              <X size={14} />
            </button>
            <button
              onClick={handleUpload}
              className='px-4 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-90'
              style={{
                background: 'var(--accent)',
                color: 'white',
              }}
            >
              Upload
            </button>
          </div>
        </div>
      )}

      {/* Upload progress */}
      {isUploading && (
        <div
          className='px-4 py-3 rounded-xl animate-fade-in'
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
          }}
        >
          <ProgressBar
            value={uploadProgress}
            label='Uploading and indexing document...'
          />
        </div>
      )}

      {/* Success state */}
      {uploadDone && (
        <div
          className='flex items-center gap-2 px-4 py-3 rounded-lg text-sm animate-fade-in'
          style={{
            background: 'rgba(34,197,94,0.1)',
            border: '1px solid rgba(34,197,94,0.2)',
            color: '#22c55e',
          }}
        >
          <CheckCircle size={15} />
          Document uploaded and indexed successfully!
        </div>
      )}
    </div>
  )
}