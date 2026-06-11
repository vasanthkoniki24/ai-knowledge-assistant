import { create } from 'zustand'
import { chatAPI } from '../api/chat'

const usechatStore = create((set, get) => ({
  // State
  messages: [],
  history: [],
  isStreaming: false,
  streamingText: '',
  streamingSources: [],
  isLoadingHistory: false,
  isClearingHistory: false,
  error: null,
  activeHistoryId: null,

  // Ask question with SSE streaming
  askQuestion: async (question) => {
    if (get().isStreaming) return

    // Add user message immediately
    set((state) => ({
      messages: [
        ...state.messages,
        { id: Date.now(), role: 'user', content: question },
      ],
      isStreaming: true,
      streamingText: '',
      streamingSources: [],
      error: null,
      activeHistoryId: null,
    }))

    try {
      const stream = chatAPI.askStream(question)
      let fullText = ''
      let sources = []

      for await (const event of stream) {
        if (event.token) {
          fullText += event.token
          set({ streamingText: fullText })
        }
        if (event.done) {
          sources = event.sources || []
        }
        if (event.error) {
          throw new Error(event.error)
        }
      }

      // Streaming done — add AI message
      set((state) => ({
        messages: [
          ...state.messages,
          {
            id: Date.now(),
            role: 'ai',
            content: fullText,
            sources,
          },
        ],
        isStreaming: false,
        streamingText: '',
        streamingSources: sources,
      }))

      // Refresh history in background
      get().fetchHistory()

    } catch (err) {
      const errorMsg =
        err.message || 'Failed to get answer. Please try again.'

      set((state) => ({
        messages: [
          ...state.messages,
          {
            id: Date.now(),
            role: 'ai',
            content: errorMsg,
            sources: [],
            isError: true,
          },
        ],
        isStreaming: false,
        streamingText: '',
        error: errorMsg,
      }))
    }
  },

  // Fetch chat history
  fetchHistory: async () => {
    set({ isLoadingHistory: true })
    try {
      const history = await chatAPI.getHistory()
      set({ history, isLoadingHistory: false })
    } catch (err) {
      set({
        error: err.response?.data?.detail || 'Failed to load history',
        isLoadingHistory: false,
      })
    }
  },

  // Clear all history
  clearHistory: async () => {
    set({ isClearingHistory: true, error: null })
    try {
      await chatAPI.clearHistory()
      set({
        history: [],
        messages: [],
        isClearingHistory: false,
        activeHistoryId: null,
      })
    } catch (err) {
      set({
        error: err.response?.data?.detail || 'Failed to clear history',
        isClearingHistory: false,
      })
    }
  },

  // Load a history item into the chat view
  loadHistoryItem: (item) => {
    set({
      messages: [
        { id: `${item.id}-q`, role: 'user', content: item.question },
        {
          id: `${item.id}-a`,
          role: 'ai',
          content: item.answer,
          sources: item.sources || [],
        },
      ],
      activeHistoryId: item.id,
    })
  },

  // Start new chat
  newChat: () => {
    set({
      messages: [],
      streamingText: '',
      streamingSources: [],
      activeHistoryId: null,
      error: null,
    })
  },

  clearError: () => set({ error: null }),
}))

export default usechatStore