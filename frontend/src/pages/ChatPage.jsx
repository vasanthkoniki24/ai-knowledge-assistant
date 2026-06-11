import { useEffect } from 'react'
import { useChat } from '../hooks/useChat'
import useDocumentStore from '../store/documentStore'
import {
  EmptyChat, MessageBubble, StreamingBubble,
  ChatInput, HistorySidebar,
} from '../components/chat'
import ErrorAlert from '../components/ui/ErrorAlert'

export default function ChatPage() {
  const {
    messages, history, isStreaming, streamingText,
    isLoadingHistory, isClearingHistory, error, activeHistoryId,
    askQuestion, clearHistory, loadHistoryItem, newChat, clearError, bottomRef,
  } = useChat()

  const { documents, fetchDocuments } = useDocumentStore()

  useEffect(() => { fetchDocuments() }, [])

  const hasDocuments = documents.length > 0
  const showEmpty = messages.length === 0 && !isStreaming

  return (
    <div
      className='flex overflow-hidden'
      style={{
        height: 'calc(100vh - 56px)',
        margin: '-1.75rem -2rem',
        background: 'var(--bg-primary)',
      }}
    >
      {/* ── History sidebar ── */}
      <HistorySidebar
        history={history}
        activeId={activeHistoryId}
        isLoading={isLoadingHistory}
        isClearing={isClearingHistory}
        onSelect={loadHistoryItem}
        onClear={clearHistory}
        onNewChat={newChat}
      />

      {/* ── Main area ── */}
      <div className='flex flex-col flex-1 min-w-0'>

        {/* Error */}
        {error && (
          <div className='px-6 pt-4 flex-shrink-0'>
            <ErrorAlert message={error} onClose={clearError} />
          </div>
        )}

        {/* Messages */}
        <div className='flex-1 overflow-y-auto'>
          {showEmpty ? (
            <div className='h-full flex items-center justify-center px-6'>
              <EmptyChat
                hasDocuments={hasDocuments}
                onSuggestionClick={(s) => askQuestion(s)}
              />
            </div>
          ) : (
            <div className='px-6 py-6'>
              <div className='max-w-3xl mx-auto space-y-5'>
                {messages.map((msg) => (
                  <MessageBubble key={msg.id} message={msg} />
                ))}
                {isStreaming && <StreamingBubble text={streamingText} />}
                <div ref={bottomRef} />
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div
          className='flex-shrink-0 px-6 pb-5 pt-3'
          style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-secondary)' }}
        >
          <div className='max-w-3xl mx-auto'>
            <ChatInput
              onSend={(q) => { if (q.trim() && !isStreaming) askQuestion(q) }}
              isStreaming={isStreaming}
              disabled={!hasDocuments}
              placeholder={
                hasDocuments
                  ? 'Ask a question about your documents… (Enter to send)'
                  : 'Upload documents first to start chatting'
              }
            />
            <p className='text-center text-[11px] mt-2' style={{ color: 'var(--text-muted)' }}>
              Answers are grounded in your uploaded documents only · Shift+Enter for new line
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}