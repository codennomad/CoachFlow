import { create } from 'zustand'
import { clientsApi } from '@/api/client'
import type { Client } from '@/types'

interface ClientsStore {
  clients: Client[]
  current: Client | null
  loading: boolean
  error: string | null

  fetchAll: () => Promise<void>
  fetchOne: (id: string) => Promise<void>
  create: (data: Partial<Client>) => Promise<Client>
  update: (id: string, data: Partial<Client>) => Promise<void>
  remove: (id: string) => Promise<void>
  clearCurrent: () => void
}

export const useClientsStore = create<ClientsStore>((set) => ({
  clients: [],
  current: null,
  loading: false,
  error: null,

  fetchAll: async () => {
    set({ loading: true, error: null })
    try {
      const clients = await clientsApi.list()
      set({ clients, loading: false })
    } catch (e: unknown) {
      set({ loading: false, error: e instanceof Error ? e.message : 'Erro' })
    }
  },

  fetchOne: async (id) => {
    set({ loading: true, error: null })
    try {
      const client = await clientsApi.get(id)
      set({ current: client, loading: false })
    } catch (e: unknown) {
      set({ loading: false, error: e instanceof Error ? e.message : 'Erro' })
    }
  },

  create: async (data) => {
    const client = await clientsApi.create(data)
    set((s) => ({ clients: [client, ...s.clients] }))
    return client
  },

  update: async (id, data) => {
    const updated = await clientsApi.update(id, data)
    set((s) => ({
      clients: s.clients.map((c) => (c.id === id ? updated : c)),
      current: s.current?.id === id ? updated : s.current,
    }))
  },

  remove: async (id) => {
    await clientsApi.delete(id)
    set((s) => ({
      clients: s.clients.filter((c) => c.id !== id),
      current: s.current?.id === id ? null : s.current,
    }))
  },

  clearCurrent: () => set({ current: null }),
}))

// Derived selector
export const selectClientById = (id: string) => (s: ReturnType<typeof useClientsStore.getState>) =>
  s.clients.find((c) => c.id === id)
