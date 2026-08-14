import { create } from 'zustand'
import { workoutsApi } from '@/api/client'
import type { WorkoutDay, WorkoutPlan } from '@/types'

interface WorkoutsStore {
  current: WorkoutPlan | null
  loading: boolean
  saving: boolean
  error: string | null

  fetchPlan: (id: string) => Promise<void>
  createPlan: (data: { clientId: string; name: string }) => Promise<WorkoutPlan>
  saveDays: (planId: string, days: WorkoutDay[]) => Promise<void>
  deletePlan: (id: string) => Promise<void>
  setLocalDays: (days: WorkoutDay[]) => void
  clearCurrent: () => void
}

export const useWorkoutsStore = create<WorkoutsStore>((set) => ({
  current: null,
  loading: false,
  saving: false,
  error: null,

  fetchPlan: async (id) => {
    set({ loading: true, error: null })
    try {
      const plan = await workoutsApi.get(id)
      set({ current: plan, loading: false })
    } catch (e: unknown) {
      set({ loading: false, error: e instanceof Error ? e.message : 'Erro' })
    }
  },

  createPlan: async (data) => {
    const plan = await workoutsApi.create(data)
    set({ current: { ...plan, days: [] } })
    return plan
  },

  saveDays: async (planId, days) => {
    set({ saving: true })
    try {
      await workoutsApi.saveDays(planId, days)
      set((s) => ({ saving: false, current: s.current ? { ...s.current, days } : s.current }))
    } catch (e: unknown) {
      set({ saving: false, error: e instanceof Error ? e.message : 'Erro ao salvar' })
      throw e
    }
  },

  deletePlan: async (id) => {
    await workoutsApi.delete(id)
    set({ current: null })
  },

  setLocalDays: (days) => set((s) => ({ current: s.current ? { ...s.current, days } : s.current })),

  clearCurrent: () => set({ current: null }),
}))
