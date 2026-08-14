import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'brand' | 'success' | 'warning' | 'danger' | 'neutral'
}

const styles = {
  brand: 'bg-brand/15 text-brand-light border-brand-border',
  success: 'bg-success/10 text-success border-success/20',
  warning: 'bg-warning/10 text-warning border-warning/20',
  danger: 'bg-danger/10 text-danger border-danger/20',
  neutral: 'bg-white/5 text-text-muted border-border',
}

export function Badge({ children, variant = 'neutral' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${styles[variant]}`}>
      {children}
    </span>
  )
}
