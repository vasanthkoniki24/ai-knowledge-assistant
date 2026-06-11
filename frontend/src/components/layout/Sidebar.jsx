import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  BarChart3,
  LogOut,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useState } from 'react'
import useAuthStore from '../../store/authStore'
import { cn } from '../../utils/cn'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard',  adminOnly: false },
  { to: '/documents', icon: FileText,        label: 'Documents',  adminOnly: false },
  { to: '/chat',      icon: MessageSquare,   label: 'Chat',       adminOnly: false },
  { to: '/analytics', icon: BarChart3,       label: 'Analytics',  adminOnly: true  },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const isAdmin = user?.role === 'admin'

  const handleLogout = () => { logout(); navigate('/auth') }

  const visible = navItems.filter((i) => !i.adminOnly || isAdmin)

  return (
    <aside
      className={cn(
        'flex flex-col h-screen sticky top-0 flex-shrink-0 transition-all duration-300',
        collapsed ? 'w-[60px]' : 'w-[220px]'
      )}
      style={{
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border)',
      }}
    >
      {/* ── Logo ── */}
      <div
        className='flex items-center gap-3 px-3 py-4 flex-shrink-0'
        style={{ borderBottom: '1px solid var(--border)', minHeight: '60px' }}
      >
        {/* Icon mark */}
        <div
          className='w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0'
          style={{
            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
            boxShadow: '0 0 16px rgba(99,102,241,0.35)',
          }}
        >
          <Sparkles size={15} color='white' strokeWidth={2.5} />
        </div>

        {!collapsed && (
          <div className='overflow-hidden animate-fade-in'>
            <p
              className='text-sm font-semibold leading-tight truncate'
              style={{ color: 'var(--text-primary)', letterSpacing: '-0.02em' }}
            >
              KnowledgeAI
            </p>
            <p className='text-[10px] font-medium' style={{ color: 'var(--accent)' }}>
              Powered by Gemini
            </p>
          </div>
        )}
      </div>

      {/* ── Nav ── */}
      <nav className='flex-1 px-2 py-3 space-y-0.5 overflow-y-auto'>
        {!collapsed && (
          <p
            className='text-[10px] font-semibold uppercase tracking-widest px-3 pb-2 pt-1'
            style={{ color: 'var(--text-muted)' }}
          >
            Menu
          </p>
        )}

        {visible.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            title={collapsed ? item.label : undefined}
            className={({ isActive }) =>
              cn(
                'nav-link group relative',
                isActive && 'active',
                collapsed && 'justify-center px-0'
              )
            }
          >
            {({ isActive }) => (
              <>
                {/* Active left bar */}
                {isActive && (
                  <span
                    className='absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-full'
                    style={{ background: 'var(--accent)' }}
                  />
                )}
                <item.icon
                  size={17}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  style={{
                    color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                    flexShrink: 0,
                    transition: 'color 0.15s',
                  }}
                />
                {!collapsed && (
                  <span className='animate-fade-in flex-1 flex items-center justify-between'>
                    <span>{item.label}</span>
                    {item.adminOnly && (
                      <span className='badge badge-admin' style={{ fontSize: '0.62rem', padding: '0.1rem 0.45rem' }}>
                        Admin
                      </span>
                    )}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* ── Footer ── */}
      <div
        className='px-2 py-3 space-y-0.5 flex-shrink-0'
        style={{ borderTop: '1px solid var(--border)' }}
      >
        {/* User pill */}
        {!collapsed && user && (
          <div
            className='flex items-center gap-2.5 px-3 py-2.5 rounded-lg mb-1'
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
            }}
          >
            <div
              className='w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0'
              style={{ background: 'linear-gradient(135deg, var(--accent), #818cf8)' }}
            >
              {user.email?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className='overflow-hidden min-w-0'>
              <p
                className='text-xs font-medium truncate leading-tight'
                style={{ color: 'var(--text-primary)' }}
              >
                {user.email}
              </p>
              <p className='text-[10px] capitalize' style={{ color: 'var(--text-secondary)' }}>
                {user.role}
              </p>
            </div>
          </div>
        )}

        {/* Logout */}
        <button
          onClick={handleLogout}
          title={collapsed ? 'Sign out' : undefined}
          className={cn(
            'nav-link w-full transition-colors',
            collapsed && 'justify-center px-0'
          )}
          style={{ '--hover-color': 'var(--danger)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#f87171'
            e.currentTarget.style.background = 'rgba(239,68,68,0.08)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = ''
            e.currentTarget.style.background = ''
          }}
        >
          <LogOut size={17} strokeWidth={1.8} style={{ flexShrink: 0 }} />
          {!collapsed && <span>Sign out</span>}
        </button>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn('nav-link w-full', collapsed && 'justify-center px-0')}
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed
            ? <ChevronRight size={16} />
            : <><ChevronLeft size={16} /><span>Collapse</span></>
          }
        </button>
      </div>
    </aside>
  )
}