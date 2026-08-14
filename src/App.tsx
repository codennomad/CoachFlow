import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/auth'
import { AppShell } from '@/components/layout/AppShell'
import { ToastContainer } from '@/components/ui/Toast'
import { Setup } from '@/pages/Setup'
import { Unlock } from '@/pages/Unlock'
import { Dashboard } from '@/pages/Dashboard'
import { Clients } from '@/pages/Clients'
import { ClientDetail } from '@/pages/ClientDetail'
import { WorkoutBuilder } from '@/pages/WorkoutBuilder'
import { Exercises } from '@/pages/Exercises'
import { Settings } from '@/pages/Settings'

function AppRouter() {
  const { status, token, loading, checkStatus } = useAuthStore()

  useEffect(() => { checkStatus() }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="size-8 rounded-full border-2 border-brand border-t-transparent animate-spin" />
      </div>
    )
  }

  // API unreachable
  if (!status) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center gap-4 p-6">
        <p className="text-sm font-semibold text-white">Não foi possível conectar</p>
        <p className="text-xs text-text-muted text-center">Verifique sua conexão e tente novamente.</p>
        <button
          onClick={checkStatus}
          className="mt-2 px-6 py-2.5 rounded-xl bg-brand text-white text-sm font-medium hover:opacity-90 active:scale-95 transition-all"
        >
          Tentar novamente
        </button>
      </div>
    )
  }

  // Not yet configured → Setup
  if (!status.configured) return <Setup />

  // Configured but not logged in → Unlock
  if (!token) return <Unlock />

  // Logged in → App
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/clientes" element={<Clients />} />
        <Route path="/clientes/:id" element={<ClientDetail />} />
        <Route path="/treino/:id" element={<WorkoutBuilder />} />
        <Route path="/exercicios" element={<Exercises />} />
        <Route path="/configuracoes" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRouter />
      <ToastContainer />
    </BrowserRouter>
  )
}
