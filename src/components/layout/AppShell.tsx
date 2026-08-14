import type { ReactNode } from 'react'
import { Dumbbell, LogOut } from 'lucide-react'
import { useAuthStore } from '@/store/auth'
import { Sidebar } from './Sidebar'
import { BottomNav } from './BottomNav'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const { logout, trainerName } = useAuthStore()

  return (
    <div className="flex h-full bg-bg relative overflow-hidden">
      {/* Ambient blobs */}
      <div className="blob w-[500px] h-[500px] bg-brand opacity-[0.12] top-[-100px] left-[-100px]" />
      <div className="blob w-[400px] h-[400px] bg-brand-light opacity-[0.08] bottom-[-50px] right-[-50px]"
           style={{ animationDelay: '-7s', animationDuration: '20s' }} />

      {/* Sidebar — visible on md+ */}
      <div className="hidden md:flex shrink-0">
        <Sidebar />
      </div>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 h-14 bg-[#08070f]/95 border-b border-white/[0.06] backdrop-blur-sm">
        <div className="flex items-center gap-2.5">
          <div className="size-7 rounded-lg bg-brand flex items-center justify-center shadow-[0_0_10px_rgba(155,32,217,0.5)]">
            <Dumbbell size={13} className="text-white" />
          </div>
          <span className="text-sm font-semibold font-heading text-white">{trainerName?.split(' ')[0] ?? 'CoachFlow'}</span>
        </div>
        <button
          onClick={logout}
          className="size-9 flex items-center justify-center rounded-xl text-text-dim hover:text-danger hover:bg-danger/10 transition-all"
          title="Sair"
        >
          <LogOut size={17} />
        </button>
      </div>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto relative z-10 pb-20 pt-14 md:pt-0 md:pb-0">
        {children}
      </main>

      {/* Bottom nav — mobile only */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40">
        <BottomNav />
      </div>
    </div>
  )
}
