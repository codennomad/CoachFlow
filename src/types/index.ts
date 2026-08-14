export interface Client {
  id: string
  name: string
  phone?: string | null
  email?: string | null
  goal?: string | null
  birthDate?: string | null
  startDate: string
  notes?: string | null
  photoBase64?: string | null
  createdAt: string
  updatedAt: string
  plans?: WorkoutPlan[]
}

export interface WorkoutPlan {
  id: string
  clientId: string
  name: string
  startDate?: string | null
  endDate?: string | null
  createdAt: string
  updatedAt: string
  days?: WorkoutDay[]
}

export interface WorkoutDay {
  id: string
  planId?: string
  dayLabel: string
  focusArea?: string | null
  dayOrder: number
  exercises: WorkoutExercise[]
}

export interface WorkoutExercise {
  id: string
  dayId?: string
  exerciseName: string
  sets: number
  reps: string
  notes?: string | null
  exerciseOrder: number
}

export interface Exercise {
  id: string
  name: string
  muscleGroup: string
  equipment?: string | null
  isCustom: boolean
}

export interface AuthStatus {
  configured: boolean
  trainerName: string | null
}

export interface AuthResponse {
  token: string
  trainerName: string
}
