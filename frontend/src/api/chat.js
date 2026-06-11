import client from './client'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:9000/api'

export const chatAPI = {
  // Non-streaming ask
  ask: async (question) => {
    const response = await client.post('/chat/ask', { question })
    return response.data
  },

  // SSE Streaming ask — returns async generator
  askStream: async function* (question) {
    const token = localStorage.getItem('token')

    const response = await fetch(`${BASE_URL}/chat/ask/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ question }),
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new Error(error.detail || 'Stream request failed')
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')

      // Keep last incomplete line in buffer
      buffer = lines.pop() || ''

      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed || !trimmed.startsWith('data:')) continue
        const jsonStr = trimmed.slice(5).trim()
        if (!jsonStr) continue

        try {
          const parsed = JSON.parse(jsonStr)
          yield parsed
        } catch {
          // skip malformed
        }
      }
    }

    // Process remaining buffer
    if (buffer.trim().startsWith('data:')) {
      const jsonStr = buffer.trim().slice(5).trim()
      try {
        const parsed = JSON.parse(jsonStr)
        yield parsed
      } catch {
        // skip
      }
    }
  },

  getHistory: async () => {
    const response = await client.get('/chat/history')
    return response.data
  },

  clearHistory: async () => {
    const response = await client.delete('/chat/history')
    return response.data
  },
}