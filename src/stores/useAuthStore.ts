import { create } from 'zustand'
import { api, setToken, clearToken } from '../utils/api'

interface User {
  id: number
  username: string
  email: string
}

interface AuthState {
  user: User | null
  loading: boolean
  error: string | null

  login: (username: string, password: string) => Promise<boolean>
  register: (username: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  checkAuth: () => Promise<void>
  clearError: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,

  login: async (username, password) => {
    set({ loading: true, error: null })
    try {
      const data = await api.login({ username, password })
      setToken(data.token)
      set({ user: data.user, loading: false })
      return true
    } catch (e) {
      set({ error: (e as Error).message, loading: false })
      return false
    }
  },

  register: async (username, email, password) => {
    set({ loading: true, error: null })
    try {
      const data = await api.register({ username, email, password })
      setToken(data.token)
      set({ user: data.user, loading: false })
      return true
    } catch (e) {
      set({ error: (e as Error).message, loading: false })
      return false
    }
  },

  logout: () => {
    clearToken()
    set({ user: null })
  },

  checkAuth: async () => {
    const token = localStorage.getItem('auth_token')
    if (!token) return
    try {
      const profile = await api.getProfile()
      set({ user: profile })
    } catch {
      clearToken()
    }
  },

  clearError: () => set({ error: null }),
}))
