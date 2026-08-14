import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: 'default' | 'brand' | 'flat'
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Card({ children, variant = 'default', padding = 'md', className = '', ...props }: CardProps) {
  const variants = {
    default: 'glass rounded-2xl',
    brand: 'glass-brand rounded-2xl',
    flat: 'bg-white/3 border border-border rounded-2xl',
  }

  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-6',
  }

  return (
    <div className={`${variants[variant]} ${paddings[padding]} ${className}`} {...props}>
      {children}
    </div>
  )
}

interface StatCardProps {
  label: string
  value: string | number
  sub?: string
  icon?: ReactNode
  accent?: boolean
}

export function StatCard({ label, value, sub, icon, accent }: StatCardProps) {
  return (
    <div className={`rounded-2xl p-5 flex flex-col gap-2 ${accent ? 'glass-brand' : 'glass'}`}>
      {icon && (
        <div className="size-9 rounded-xl bg-brand-surface border border-brand-border flex items-center justify-center text-brand">
          {icon}
        </div>
      )}
      <p className="text-2xl font-bold font-heading text-white tracking-tight">{value}</p>
      <p className="text-xs font-medium text-text-muted uppercase tracking-wider">{label}</p>
      {sub && <p className="text-xs text-text-dim">{sub}</p>}
    </div>
  )
}
