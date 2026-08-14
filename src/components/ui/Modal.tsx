import { useEffect, type ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  size?: 'sm' | 'md' | 'lg' | 'full'
}

export function Modal({ open, onClose, title, children, size = 'md' }: ModalProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!open) return null

  const widths = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    full: 'max-w-full mx-2',
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pb-[72px] sm:pb-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`
          relative w-full ${widths[size]}
          bg-[#0f0d1c] border border-white/[0.09] border-t-brand/30
          rounded-t-3xl sm:rounded-2xl
          shadow-[0_-12px_48px_rgba(155,32,217,0.3),0_-2px_8px_rgba(0,0,0,0.6)]
          sm:shadow-[0_8px_48px_rgba(155,32,217,0.3),0_2px_8px_rgba(0,0,0,0.6)]
          max-h-[calc(100dvh-72px)] sm:max-h-[90dvh] flex flex-col
          fade-up
        `}
      >
        {title && (
          <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-border shrink-0">
            <h2 className="text-base font-semibold font-heading text-white">{title}</h2>
            <button
              onClick={onClose}
              className="size-8 flex items-center justify-center rounded-lg text-text-muted hover:text-white hover:bg-white/8 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        )}
        <div className="overflow-y-auto flex-1 px-6 py-5 safe-bottom">{children}</div>
      </div>
    </div>
  )
}
