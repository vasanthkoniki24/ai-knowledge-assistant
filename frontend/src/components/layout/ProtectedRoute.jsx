import { Navigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'

export function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthStore()
  if (!isAuthenticated) {
    return <Navigate to='/auth' replace />
  }
  return children
}

export function AdminRoute({ children }) {
  const { isAuthenticated, user } = useAuthStore()
  if (!isAuthenticated) {
    return <Navigate to='/auth' replace />
  }
  if (user?.role !== 'admin') {
    return <Navigate to='/dashboard' replace />
  }
  return children
}

export function GuestRoute({ children }) {
  const { isAuthenticated } = useAuthStore()
  if (isAuthenticated) {
    return <Navigate to='/dashboard' replace />
  }
  return children
}