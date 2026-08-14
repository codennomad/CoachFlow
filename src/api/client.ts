import type { AuthResponse, AuthStatus, Client, Exercise, WorkoutDay, WorkoutPlan } from '@/types'

const BASE = '/api'

function getToken() {
  return localStorage.getItem('mc_token') ?? ''
}

async function req<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`,
      ...options?.headers,
    },
    ...options,
  })

  if (res.status === 204) return undefined as T

  const data = await res.json()
  if (!res.ok) throw new Error(data?.error ?? `HTTP ${res.status}`)
  return data as T
}

// ── Auth ──────────────────────────────────────────────────
export const authApi = {
  status: () => req<AuthStatus>('/auth/status'),
  setup: (trainerName: string, pin: string) =>
    req<AuthResponse>('/auth/setup', { method: 'POST', body: JSON.stringify({ trainerName, pin }) }),
  login: (pin: string) =>
    req<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify({ pin }) }),
  changePin: (currentPin: string, newPin: string) =>
    req<{ ok: boolean }>('/auth/change-pin', { method: 'POST', body: JSON.stringify({ currentPin, newPin }) }),
}

// ── Clients ───────────────────────────────────────────────
export const clientsApi = {
  list: () => req<Client[]>('/clients'),
  get: (id: string) => req<Client>(`/clients/${id}`),
  create: (data: Partial<Client>) =>
    req<Client>('/clients', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: Partial<Client>) =>
    req<Client>(`/clients/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  delete: (id: string) =>
    req<void>(`/clients/${id}`, { method: 'DELETE' }),
}

// ── Workouts ──────────────────────────────────────────────
export const workoutsApi = {
  get: (id: string) => req<WorkoutPlan>(`/workouts/${id}`),
  create: (data: { clientId: string; name: string; startDate?: string; endDate?: string; days?: WorkoutDay[] }) =>
    req<WorkoutPlan>('/workouts', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: Partial<WorkoutPlan>) =>
    req<WorkoutPlan>(`/workouts/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  saveDays: (id: string, days: WorkoutDay[]) =>
    req<{ ok: boolean }>(`/workouts/${id}/days`, { method: 'PUT', body: JSON.stringify({ days }) }),
  delete: (id: string) =>
    req<void>(`/workouts/${id}`, { method: 'DELETE' }),
}

// ── Exercises ─────────────────────────────────────────────
export const exercisesApi = {
  list: (muscleGroup?: string) =>
    req<Exercise[]>(`/exercises${muscleGroup ? `?muscleGroup=${encodeURIComponent(muscleGroup)}` : ''}`),
  groups: () => req<string[]>('/exercises/groups'),
  create: (data: { name: string; muscleGroup: string; equipment?: string }) =>
    req<Exercise>('/exercises', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: { name?: string; muscleGroup?: string; equipment?: string | null }) =>
    req<Exercise>(`/exercises/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  delete: (id: string) =>
    req<void>(`/exercises/${id}`, { method: 'DELETE' }),
}
