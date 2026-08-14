import { create } from 'zustand'
import { authApi } from '@/api/client'
import type { AuthStatus } from '@/types'

interface AuthStore {
  token: string | null
  trainerName: string | null
  status: AuthStatus | null
  loading: boolean
  error: string | null

  checkStatus: () => Promise<void>
  setup: (trainerName: string, pin: string) => Promise<void>
  login: (pin: string) => Promise<void>
  logout: () => void
  clearError: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: null,
  trainerName: localStorage.getItem('mc_trainer'),
  status: null,
  loading: false,
  error: null,

  checkStatus: async () => {
    set({ loading: true, error: null })
    try {
      const status = await authApi.status()
      set({ status, loading: false })
    } catch {
      set({ loading: false, error: 'Erro ao verificar configuração' })
    }
  },

  setup: async (trainerName, pin) => {
    set({ loading: true, error: null })
    try {
      const res = await authApi.setup(trainerName, pin)
      localStorage.setItem('mc_token', res.token)
      localStorage.setItem('mc_trainer', res.trainerName)
      set({ token: res.token, trainerName: res.trainerName, loading: false })
    } catch (e: unknown) {
      set({ loading: false, error: e instanceof Error ? e.message : 'Erro no setup' })
      throw e
    }
  },

  login: async (pin) => {
    set({ loading: true, error: null })
    try {
      const res = await authApi.login(pin)
      localStorage.setItem('mc_token', res.token)
      localStorage.setItem('mc_trainer', res.trainerName)
      set({ token: res.token, trainerName: res.trainerName, loading: false })
    } catch {
      set({ loading: false, error: 'PIN incorreto' })
      throw new Error('PIN incorreto')
    }
  },

  logout: () => {
    localStorage.removeItem('mc_token')
    localStorage.removeItem('mc_trainer')
    set({ token: null, trainerName: null })
  },

  clearError: () => set({ error: null }),
}))
