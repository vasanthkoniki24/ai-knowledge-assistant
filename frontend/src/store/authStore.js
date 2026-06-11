import { create } from 'zustand'

const decodeToken = (token) => {
  try {
    const payload = token.split('.')[1]
    return JSON.parse(atob(payload))
  } catch {
    return null
  }
}

const getStoredAuth = () => {
  try {
    const token = localStorage.getItem('token')
    if (!token) return { token: null, user: null }
    const decoded = decodeToken(token)
    if (!decoded) return { token: null, user: null }

    // Check expiry
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      return { token: null, user: null }
    }

    return {
      token,
      user: {
        id: decoded.sub,
        email: decoded.email,
        role: decoded.role,
      },
    }
  } catch {
    return { token: null, user: null }
  }
}

const useAuthStore = create((set, get) => ({
  // State
  ...getStoredAuth(),
  isAuthenticated: !!getStoredAuth().token,
  isLoading: false,
  error: null,

  // Actions
  login: (token) => {
    const decoded = decodeToken(token)
    if (!decoded) return

    const user = {
      id: decoded.sub,
      email: decoded.email,
      role: decoded.role,
    }

    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))

    set({
      token,
      user,
      isAuthenticated: true,
      error: null,
    })
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    set({
      token: null,
      user: null,
      isAuthenticated: false,
      error: null,
    })
  },

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  clearError: () => set({ error: null }),

  isAdmin: () => get().user?.role === 'admin',
}))

export default useAuthStore