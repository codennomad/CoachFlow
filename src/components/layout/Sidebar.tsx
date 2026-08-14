import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, Dumbbell, Settings, LogOut } from 'lucide-react'
import { useAuthStore } from '@/store/auth'

const links = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/clientes', icon: Users, label: 'Clientes' },
  { to: '/exercicios', icon: Dumbbell, label: 'Exercícios' },
  { to: '/configuracoes', icon: Settings, label: 'Configurações' },
]

export function Sidebar() {
  const { trainerName, logout } = useAuthStore()

  return (
    <aside className="w-60 h-full flex flex-col bg-bg-2 border-r border-border safe-top">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-xl bg-brand flex items-center justify-center shadow-[0_0_16px_rgba(155,32,217,0.5)]">
            <Dumbbell size={18} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold font-heading text-white leading-none">CoachFlow</p>
            <p className="text-[10px] text-text-muted mt-0.5 truncate max-w-[120px]">{trainerName}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
              transition-all duration-200
              ${isActive
                ? 'bg-brand-surface text-white border border-brand-border'
                : 'text-text-muted hover:text-white hover:bg-white/5'
              }
            `}
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-border">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-text-muted hover:text-danger hover:bg-danger/5 transition-all duration-200"
        >
          <LogOut size={17} />
          Sair
        </button>
      </div>
    </aside>
  )
}
