import { useEffect } from 'react'
import useDocumentStore from '../store/documentStore'

export function useDocuments() {
  const {
    documents,
    isLoading,
    isUploading,
    uploadProgress,
    error,
    deleteConfirmId,
    fetchDocuments,
    uploadDocument,
    deleteDocument,
    setDeleteConfirmId,
    clearError,
    hasDocuments,
    getTotalSize,
  } = useDocumentStore()

  useEffect(() => {
    fetchDocuments()
  }, [])

  return {
    documents,
    isLoading,
    isUploading,
    uploadProgress,
    error,
    deleteConfirmId,
    fetchDocuments,
    uploadDocument,
    deleteDocument,
    setDeleteConfirmId,
    clearError,
    hasDocuments: hasDocuments(),
    totalSize: getTotalSize(),
  }
}