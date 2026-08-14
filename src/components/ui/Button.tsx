import { forwardRef } from 'react'
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, fullWidth, children, className = '', disabled, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-semibold tracking-wide transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed select-none'

    const sizes = {
      sm: 'px-3 py-1.5 text-xs rounded-lg',
      md: 'px-5 py-2.5 text-sm rounded-[10px]',
      lg: 'px-6 py-3.5 text-sm rounded-[10px]',
    }

    const variants = {
      primary:
        'bg-brand text-white shadow-[0_0_20px_rgba(155,32,217,0.4)] hover:bg-brand-light hover:shadow-[0_0_28px_rgba(201,69,240,0.5)] active:scale-[0.98]',
      ghost:
        'bg-white/5 text-text-2 border border-border hover:bg-white/8 hover:border-border-accent hover:text-white active:scale-[0.98]',
      outline:
        'bg-transparent text-brand border border-brand-border hover:bg-brand-surface hover:border-brand active:scale-[0.98]',
      danger:
        'bg-danger/10 text-danger border border-danger/30 hover:bg-danger/20 active:scale-[0.98]',
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`${base} ${sizes[size]} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
        {...props}
      >
        {loading ? (
          <>
            <span className="size-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
            Aguarde...
          </>
        ) : (
          children
        )}
      </button>
    )
  }
)
Button.displayName = 'Button'
