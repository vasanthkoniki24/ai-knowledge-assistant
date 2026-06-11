import { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import { FullPageSpinner } from '../ui/Spinner'

export default function AppShell() {
  const { isAuthenticated, token } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated || !token) {
      navigate('/auth', { replace: true })
    }
  }, [isAuthenticated, token, navigate])

  if (!isAuthenticated) {
    return <FullPageSpinner message='Redirecting…' />
  }

  return (
    <div
      className='flex h-screen overflow-hidden'
      style={{ background: 'var(--bg-primary)' }}
    >
      <Sidebar />

      <div className='flex flex-col flex-1 overflow-hidden min-w-0'>
        <TopBar />
        <main
          className='flex-1 overflow-y-auto'
          style={{
            background: 'var(--bg-primary)',
            padding: '1.75rem 2rem',
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}