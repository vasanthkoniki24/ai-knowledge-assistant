import client from './client'

export const documentsAPI = {
  upload: async (file, onUploadProgress) => {
    const formData = new FormData()
    formData.append('file', file)
    const response = await client.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        if (onUploadProgress && progressEvent.total) {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          )
          onUploadProgress(percent)
        }
      },
    })
    return response.data
  },

  list: async () => {
    const response = await client.get('/documents')
    return response.data
  },

  getById: async (id) => {
    const response = await client.get(`/documents/${id}`)
    return response.data
  },

  delete: async (id) => {
    const response = await client.delete(`/documents/${id}`)
    return response.data
  },
}