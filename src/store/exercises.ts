import { create } from 'zustand'
import { exercisesApi } from '@/api/client'
import type { Exercise } from '@/types'

interface ExercisesStore {
  exercises: Exercise[]
  groups: string[]
  loading: boolean

  fetchAll: () => Promise<void>
  fetchGroups: () => Promise<void>
  createCustom: (data: { name: string; muscleGroup: string; equipment?: string }) => Promise<Exercise>
  updateExercise: (id: string, data: { name?: string; muscleGroup?: string; equipment?: string | null }) => Promise<void>
  deleteCustom: (id: string) => Promise<void>
}

export const useExercisesStore = create<ExercisesStore>((set) => ({
  exercises: [],
  groups: [],
  loading: false,

  fetchAll: async () => {
    set({ loading: true })
    try {
      const exercises = await exercisesApi.list()
      set({ exercises, loading: false })
    } catch {
      set({ loading: false })
    }
  },

  fetchGroups: async () => {
    const groups = await exercisesApi.groups()
    set({ groups })
  },

  createCustom: async (data) => {
    const ex = await exercisesApi.create(data)
    set((s) => ({ exercises: [...s.exercises, ex] }))
    return ex
  },

  updateExercise: async (id, data) => {
    const updated = await exercisesApi.update(id, data)
    set((s) => ({ exercises: s.exercises.map((e) => e.id === id ? updated : e) }))
  },

  deleteCustom: async (id) => {
    await exercisesApi.delete(id)
    set((s) => ({ exercises: s.exercises.filter((e) => e.id !== id) }))
  },
}))
