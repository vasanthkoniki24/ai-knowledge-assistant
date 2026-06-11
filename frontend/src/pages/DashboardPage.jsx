import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FileText, MessageSquare, Upload, ArrowRight,
  Clock, Zap, BookOpen, TrendingUp,
} from 'lucide-react'
import useAuthStore from '../store/authStore'
import useDocumentStore from '../store/documentStore'
import useChatStore from '../store/chatStore'
import Spinner from '../components/ui/Spinner'
import { formatRelativeTime, truncateText, formatBytes } from '../utils/formatters'

/* ── Welcome banner ── */
function WelcomeBanner({ user }) {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div
      className='relative overflow-hidden rounded-2xl p-7 noise'
      style={{
        background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(79,70,229,0.06) 60%, transparent 100%)',
        border: '1px solid rgba(99,102,241,0.22)',
      }}
    >
      <div
        className='absolute -top-16 -right-16 w-56 h-56 rounded-full pointer-events-none'
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)' }}
      />
      <div className='relative'>
        <p className='text-xs font-semibold mb-1.5 uppercase tracking-widest' style={{ color: 'var(--accent)' }}>
          {greeting} 👋
        </p>
        <h1
          className='text-2xl font-bold mb-1'
          style={{ color: 'var(--text-primary)', letterSpacing: '-0.03em' }}
        >
          {user?.email?.split('@')[0] || 'there'}
        </h1>
        <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>
          Your AI knowledge assistant is ready. What would you like to explore?
        </p>
      </div>
    </div>
  )
}

/* ── Stat card ── */
function StatCard({ icon: Icon, label, value, color, bg, isLoading }) {
  return (
    <div className='card p-5 flex items-center gap-4'>
      <div
        className='w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0'
        style={{ background: bg }}
      >
        <Icon size={19} style={{ color }} strokeWidth={1.8} />
      </div>
      <div>
        <p className='text-[11px] font-semibold uppercase tracking-widest mb-0.5' style={{ color: 'var(--text-secondary)' }}>
          {label}
        </p>
        {isLoading
          ? <div className='skeleton h-6 w-10 rounded' />
          : <p className='stat-number' style={{ fontSize: '1.5rem' }}>{value ?? '—'}</p>
        }
      </div>
    </div>
  )
}

/* ── Action card ── */
function ActionCard({ icon: Icon, title, desc, cta, onClick, color, bg }) {
  return (
    <button
      onClick={onClick}
      className='card card-hover w-full text-left p-5 group'
    >
      <div
        className='w-10 h-10 rounded-xl flex items-center justify-center mb-4'
        style={{ background: bg }}
      >
        <Icon size={18} style={{ color }} strokeWidth={1.8} />
      </div>
      <p className='text-sm font-semibold mb-1' style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
        {title}
      </p>
      <p className='text-xs mb-4 leading-relaxed' style={{ color: 'var(--text-secondary)' }}>{desc}</p>
      <div
        className='flex items-center gap-1.5 text-xs font-semibold group-hover:gap-2.5 transition-all duration-200'
        style={{ color }}
      >
        {cta} <ArrowRight size={13} />
      </div>
    </button>
  )
}

/* ── Recent conversations ── */
function RecentConversations({ history, isLoading, onViewAll }) {
  return (
    <div className='card p-5'>
      <div className='flex items-center justify-between mb-4'>
        <div className='flex items-center gap-2'>
          <Clock size={14} style={{ color: 'var(--accent)' }} />
          <h3 className='text-sm font-semibold' style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
            Recent Conversations
          </h3>
        </div>
        {history.length > 0 && (
          <button
            onClick={onViewAll}
            className='text-xs font-medium flex items-center gap-1 hover:gap-2 transition-all'
            style={{ color: 'var(--accent)' }}
          >
            View all <ArrowRight size={11} />
          </button>
        )}
      </div>

      {isLoading ? (
        <div className='space-y-2'>
          {[...Array(3)].map((_, i) => (
            <div key={i} className='skeleton h-14 rounded-lg' />
          ))}
        </div>
      ) : history.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-10 text-center'>
          <div
            className='w-10 h-10 rounded-xl flex items-center justify-center mb-3'
            style={{ background: 'var(--bg-elevated)' }}
          >
            <MessageSquare size={18} style={{ color: 'var(--text-muted)' }} strokeWidth={1.5} />
          </div>
          <p className='text-sm font-medium' style={{ color: 'var(--text-secondary)' }}>No conversations yet</p>
          <p className='text-xs mt-1' style={{ color: 'var(--text-muted)' }}>Ask your first question in Chat</p>
        </div>
      ) : (
        <div className='space-y-2'>
          {history.slice(0, 5).map((item, i) => (
            <div
              key={item.id}
              className='flex items-start gap-3 px-3 py-2.5 rounded-xl'
              style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
            >
              <span
                className='w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0 mt-0.5'
                style={{ background: 'linear-gradient(135deg, var(--accent), #818cf8)' }}
              >
                {i + 1}
              </span>
              <div className='flex-1 min-w-0'>
                <p className='text-xs font-medium truncate' style={{ color: 'var(--text-primary)' }}>
                  {truncateText(item.question, 60)}
                </p>
                <p className='text-[11px] mt-0.5 line-clamp-1' style={{ color: 'var(--text-secondary)' }}>
                  {truncateText(item.answer, 75)}
                </p>
              </div>
              <span className='text-[10px] flex-shrink-0 mt-0.5' style={{ color: 'var(--text-muted)' }}>
                {formatRelativeTime(item.created_at)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ── Recent documents ── */
function RecentDocuments({ documents, isLoading, onViewAll }) {
  const typeColor = {
    pdf:  { color: '#f87171', bg: 'rgba(239,68,68,0.1)'  },
    docx: { color: '#60a5fa', bg: 'rgba(59,130,246,0.1)' },
    txt:  { color: '#34d399', bg: 'rgba(16,185,129,0.1)' },
  }
  return (
    <div className='card p-5'>
      <div className='flex items-center justify-between mb-4'>
        <div className='flex items-center gap-2'>
          <BookOpen size={14} style={{ color: '#60a5fa' }} />
          <h3 className='text-sm font-semibold' style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
            Recent Documents
          </h3>
        </div>
        {documents.length > 0 && (
          <button
            onClick={onViewAll}
            className='text-xs font-medium flex items-center gap-1 hover:gap-2 transition-all'
            style={{ color: 'var(--accent)' }}
          >
            View all <ArrowRight size={11} />
          </button>
        )}
      </div>

      {isLoading ? (
        <div className='space-y-2'>
          {[...Array(3)].map((_, i) => <div key={i} className='skeleton h-12 rounded-lg' />)}
        </div>
      ) : documents.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-10 text-center'>
          <div
            className='w-10 h-10 rounded-xl flex items-center justify-center mb-3'
            style={{ background: 'var(--bg-elevated)' }}
          >
            <FileText size={18} style={{ color: 'var(--text-muted)' }} strokeWidth={1.5} />
          </div>
          <p className='text-sm font-medium' style={{ color: 'var(--text-secondary)' }}>No documents uploaded</p>
          <p className='text-xs mt-1' style={{ color: 'var(--text-muted)' }}>Upload a file to get started</p>
        </div>
      ) : (
        <div className='space-y-2'>
          {documents.slice(0, 4).map((doc) => {
            const tc = typeColor[doc.file_type] || typeColor.txt
            return (
              <div
                key={doc.id}
                className='flex items-center gap-3 px-3 py-2.5 rounded-xl'
                style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
              >
                <div
                  className='w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-[10px] font-bold'
                  style={{ background: tc.bg, color: tc.color }}
                >
                  {doc.file_type?.toUpperCase().slice(0, 3)}
                </div>
                <div className='flex-1 min-w-0'>
                  <p className='text-xs font-medium truncate' style={{ color: 'var(--text-primary)' }}>
                    {truncateText(doc.original_filename, 36)}
                  </p>
                  <p className='text-[11px]' style={{ color: 'var(--text-secondary)' }}>
                    {formatBytes(doc.file_size)} · {formatRelativeTime(doc.uploaded_at)}
                  </p>
                </div>
                {doc.chunk_count > 0 && (
                  <div
                    className='w-1.5 h-1.5 rounded-full flex-shrink-0'
                    style={{ background: 'var(--success)' }}
                    title='Indexed'
                  />
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

/* ── Page ── */
export default function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { documents, isLoading: docsLoading, fetchDocuments } = useDocumentStore()
  const { history, isLoadingHistory, fetchHistory } = useChatStore()

  useEffect(() => { fetchDocuments(); fetchHistory() }, [])

  const totalChunks = documents.reduce((s, d) => s + (d.chunk_count || 0), 0)

  return (
    <div className='max-w-5xl mx-auto space-y-6 animate-fade-in'>
      <WelcomeBanner user={user} />

      {/* Stats */}
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
        <StatCard icon={FileText}      label='Documents'      value={documents.length} color='#60a5fa' bg='rgba(59,130,246,0.1)'  isLoading={docsLoading} />
        <StatCard icon={MessageSquare} label='Questions Asked' value={history.length}   color='#818cf8' bg='rgba(99,102,241,0.1)'  isLoading={isLoadingHistory} />
        <StatCard icon={Zap}           label='Chunks Indexed'  value={totalChunks}      color='#fbbf24' bg='rgba(245,158,11,0.1)'  isLoading={docsLoading} />
      </div>

      {/* Actions */}
      <div>
        <p className='text-[11px] font-semibold uppercase tracking-widest mb-3' style={{ color: 'var(--text-muted)' }}>
          Quick Actions
        </p>
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
          <ActionCard icon={Upload}        title='Upload Document'    desc='Add a PDF, DOCX, or TXT to your knowledge base' cta='Go to Documents' onClick={() => navigate('/documents')} color='#60a5fa' bg='rgba(59,130,246,0.1)' />
          <ActionCard icon={MessageSquare} title='Ask a Question'     desc='Chat with AI grounded in your uploaded documents' cta='Open Chat'       onClick={() => navigate('/chat')}      color='#818cf8' bg='rgba(99,102,241,0.1)' />
          <ActionCard icon={TrendingUp}    title='View Analytics'     desc='Track usage, questions, and document activity'    cta='See Analytics'  onClick={() => navigate('/analytics')} color='#fbbf24' bg='rgba(245,158,11,0.1)' />
        </div>
      </div>

      {/* Recent activity */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
        <RecentConversations history={history}   isLoading={isLoadingHistory} onViewAll={() => navigate('/chat')} />
        <RecentDocuments     documents={documents} isLoading={docsLoading}      onViewAll={() => navigate('/documents')} />
      </div>
    </div>
  )
}