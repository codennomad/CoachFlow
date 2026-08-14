import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, Dumbbell, Settings } from 'lucide-react'

const links = [
  { to: '/', icon: LayoutDashboard, label: 'Início' },
  { to: '/clientes', icon: Users, label: 'Clientes' },
  { to: '/exercicios', icon: Dumbbell, label: 'Exercícios' },
  { to: '/configuracoes', icon: Settings, label: 'Config' },
]

export function BottomNav() {
  return (
    <nav className="glass border-t border-border safe-bottom">
      <div className="flex items-center justify-around px-2 pt-2">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `
              flex flex-col items-center gap-1 px-4 py-2 rounded-xl
              text-[10px] font-medium uppercase tracking-wider
              transition-all duration-200 min-w-[60px]
              ${isActive ? 'text-brand' : 'text-text-dim'}
            `}
          >
            {({ isActive }) => (
              <>
                <div className={`p-1.5 rounded-lg transition-all duration-200 ${isActive ? 'bg-brand-surface' : ''}`}>
                  <Icon size={19} />
                </div>
                {label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
