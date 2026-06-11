import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import { authAPI } from '../api/auth'

export function useAuth() {
  const navigate = useNavigate()
  const {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
    setLoading,
    setError,
    clearError,
    isAdmin,
  } = useAuthStore()

  const handleLogin = useCallback(
    async (email, password) => {
      setLoading(true)
      clearError()
      try {
        const data = await authAPI.login(email, password)
        login(data.access_token)
        navigate('/dashboard')
      } catch (err) {
        setError(
          err.response?.data?.detail || 'Login failed. Check your credentials.'
        )
      } finally {
        setLoading(false)
      }
    },
    [login, navigate, setLoading, setError, clearError]
  )

  const handleRegister = useCallback(
    async (email, password) => {
      setLoading(true)
      clearError()
      try {
        await authAPI.register(email, password)
        return true
      } catch (err) {
        setError(
          err.response?.data?.detail || 'Registration failed. Try again.'
        )
        return false
      } finally {
        setLoading(false)
      }
    },
    [setLoading, setError, clearError]
  )

  const handleLogout = useCallback(() => {
    logout()
    navigate('/auth')
  }, [logout, navigate])

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    isAdmin: isAdmin(),
    handleLogin,
    handleRegister,
    handleLogout,
    clearError,
  }
}