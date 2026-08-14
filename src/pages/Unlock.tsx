import { useState } from 'react'
import { Dumbbell, Delete } from 'lucide-react'
import { useAuthStore } from '@/store/auth'
import { trainerFirstName } from '@/config/branding'

const PIN_PAD = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del']
const PIN_LENGTH = 6
const MAX_PIN = 8

export function Unlock() {
  const { login, loading, error, clearError, trainerName } = useAuthStore()
  const [pin, setPin] = useState('')
  const [shake, setShake] = useState(false)

  const storedName = trainerName ?? localStorage.getItem('mc_trainer') ?? trainerFirstName

  const press = async (key: string) => {
    if (key === 'del') { setPin((p) => p.slice(0, -1)); clearError(); return }
    if (key === '' || pin.length >= MAX_PIN) return

    const next = pin + key
    setPin(next)
    clearError()

    if (next.length >= PIN_LENGTH) {
      try {
        await login(next)
      } catch {
        setShake(true)
        setPin('')
        setTimeout(() => setShake(false), 600)
      }
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4 relative overflow-hidden">
      <div className="blob w-[500px] h-[500px] bg-brand opacity-[0.12] top-[-150px] left-[-100px]" />
      <div className="blob w-[300px] h-[300px] bg-brand-light opacity-[0.07] bottom-0 right-[-50px]"
           style={{ animationDelay: '-6s' }} />

      <div className="w-full max-w-xs relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center mb-10 fade-up">
          <div className="size-16 rounded-2xl bg-brand shadow-[0_0_32px_rgba(155,32,217,0.6)] flex items-center justify-center mb-4">
            <Dumbbell size={28} className="text-white" />
          </div>
          <h1 className="text-xl font-bold font-heading text-white">Olá, {storedName.split(' ')[0]}!</h1>
          <p className="text-sm text-text-muted mt-1">Digite seu PIN para continuar</p>
        </div>

        {/* PIN dots */}
        <div className={`flex justify-center gap-4 mb-10 fade-up fade-up-delay-1 ${shake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`size-3.5 rounded-full transition-all duration-200 ${
                i < pin.length
                  ? 'bg-brand shadow-[0_0_8px_rgba(155,32,217,0.8)] scale-110 pin-dot-filled'
                  : 'bg-white/10 border border-white/10'
              }`}
            />
          ))}
        </div>

        {/* Error */}
        {error && (
          <p className="text-center text-xs text-danger mb-6 fade-up">{error}</p>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex justify-center mb-6">
            <div className="size-5 rounded-full border-2 border-brand border-t-transparent animate-spin" />
          </div>
        )}

        {/* PIN Pad */}
        <div className="grid grid-cols-3 gap-3 fade-up fade-up-delay-2">
          {PIN_PAD.map((key, i) => (
            <button
              key={i}
              onClick={() => press(key)}
              disabled={loading || key === ''}
              className={`
                h-16 rounded-2xl flex items-center justify-center
                text-xl font-semibold font-heading
                transition-all duration-150 active:scale-95
                ${key === '' ? 'invisible' : ''}
                ${key === 'del'
                  ? 'bg-white/5 text-text-muted hover:bg-white/8 hover:text-white'
                  : 'glass text-white hover:bg-brand-surface hover:border-brand-border hover:text-brand-light active:bg-brand/20'
                }
                disabled:opacity-40
              `}
            >
              {key === 'del' ? <Delete size={20} /> : key}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%       { transform: translateX(-8px); }
          40%       { transform: translateX(8px); }
          60%       { transform: translateX(-6px); }
          80%       { transform: translateX(6px); }
        }
      `}</style>
    </div>
  )
}
