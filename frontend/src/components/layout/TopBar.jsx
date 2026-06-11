import { useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import useAuthStore from '../../store/authStore'

const pageMeta = {
  '/dashboard': { title: 'Dashboard',  subtitle: 'Overview of your workspace' },
  '/documents': { title: 'Documents',  subtitle: 'Manage your knowledge base files' },
  '/chat':      { title: 'Chat',       subtitle: 'Ask questions about your documents' },
  '/analytics': { title: 'Analytics',  subtitle: 'Usage statistics and insights' },
}

export default function TopBar() {
  const { pathname } = useLocation()
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const page = pageMeta[pathname] || { title: 'KnowledgeAI', subtitle: '' }
  const isAdmin = user?.role === 'admin'

  const handleLogout = () => { logout(); navigate('/auth') }

  return (
    <header
      className='flex items-center justify-between px-6 flex-shrink-0'
      style={{
        height: '56px',
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {/* Page title */}
      <div className='flex items-center gap-3'>
        <div>
          <h1
            className='text-sm font-semibold leading-tight'
            style={{ color: 'var(--text-primary)', letterSpacing: '-0.02em' }}
          >
            {page.title}
          </h1>
          <p className='text-xs' style={{ color: 'var(--text-secondary)' }}>
            {page.subtitle}
          </p>
        </div>
      </div>

      {/* Right side */}
      <div className='flex items-center gap-2'>
        {isAdmin && (
          <span className='badge badge-admin'>Admin</span>
        )}

        {/* Avatar + email */}
        <div className='flex items-center gap-2 pl-2' style={{ borderLeft: '1px solid var(--border)' }}>
          <div
            className='w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0'
            style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)' }}
          >
            {user?.email?.[0]?.toUpperCase() || 'U'}
          </div>
          <span className='text-xs hidden sm:block' style={{ color: 'var(--text-secondary)' }}>
            {user?.email}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className='btn btn-ghost'
          style={{ padding: '0.4rem 0.6rem', color: 'var(--text-secondary)' }}
          title='Sign out'
        >
          <LogOut size={15} />
        </button>
      </div>
    </header>
  )
}