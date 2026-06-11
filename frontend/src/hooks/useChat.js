import { useEffect, useRef } from 'react'
import usechatStore from '../store/chatStore'

export function useChat() {
  const {
    messages,
    history,
    isStreaming,
    streamingText,
    streamingSources,
    isLoadingHistory,
    isClearingHistory,
    error,
    activeHistoryId,
    askQuestion,
    fetchHistory,
    clearHistory,
    loadHistoryItem,
    newChat,
    clearError,
  } = usechatStore()

  const bottomRef = useRef(null)

  // Auto scroll to bottom on new messages or streaming
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streamingText])

  useEffect(() => {
    fetchHistory()
  }, [])

  return {
    messages,
    history,
    isStreaming,
    streamingText,
    streamingSources,
    isLoadingHistory,
    isClearingHistory,
    error,
    activeHistoryId,
    askQuestion,
    fetchHistory,
    clearHistory,
    loadHistoryItem,
    newChat,
    clearError,
    bottomRef,
  }
}