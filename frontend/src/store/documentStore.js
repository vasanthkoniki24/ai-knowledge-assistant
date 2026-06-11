import { create } from 'zustand'
import { documentsAPI } from '../api/documents'

const useDocumentStore = create((set, get) => ({
  // State
  documents: [],
  isLoading: false,
  isUploading: false,
  uploadProgress: 0,
  error: null,
  deleteConfirmId: null,

  // Fetch all documents
  fetchDocuments: async () => {
    set({ isLoading: true, error: null })
    try {
      const docs = await documentsAPI.list()
      set({ documents: docs, isLoading: false })
    } catch (err) {
      set({
        error: err.response?.data?.detail || 'Failed to load documents',
        isLoading: false,
      })
    }
  },

  // Upload document
  uploadDocument: async (file) => {
    set({ isUploading: true, uploadProgress: 0, error: null })
    try {
      const newDoc = await documentsAPI.upload(file, (percent) => {
        set({ uploadProgress: percent })
      })
      set((state) => ({
        documents: [newDoc, ...state.documents],
        isUploading: false,
        uploadProgress: 0,
      }))
      return newDoc
    } catch (err) {
      set({
        error: err.response?.data?.detail || 'Upload failed',
        isUploading: false,
        uploadProgress: 0,
      })
      throw err
    }
  },

  // Delete document
  deleteDocument: async (id) => {
    set({ error: null })
    try {
      await documentsAPI.delete(id)
      set((state) => ({
        documents: state.documents.filter((d) => d.id !== id),
        deleteConfirmId: null,
      }))
    } catch (err) {
      set({
        error: err.response?.data?.detail || 'Delete failed',
      })
      throw err
    }
  },

  // Delete confirm modal state
  setDeleteConfirmId: (id) => set({ deleteConfirmId: id }),

  clearError: () => set({ error: null }),

  // Computed
  getDocumentById: (id) => get().documents.find((d) => d.id === id),

  getTotalSize: () =>
    get().documents.reduce((sum, d) => sum + (d.file_size || 0), 0),

  hasDocuments: () => get().documents.length > 0,
}))

export default useDocumentStore