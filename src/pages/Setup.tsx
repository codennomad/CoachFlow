import { useState, type FormEvent } from 'react'
import { Dumbbell } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/store/auth'
import { branding } from '@/config/branding'

const PIN_LENGTH = 6

export function Setup() {
  const { setup, loading, error, clearError } = useAuthStore()
  const [trainerName, setTrainerName] = useState(branding.trainerName)
  const [pin, setPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [formError, setFormError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError('')
    clearError()
    if (pin.length < PIN_LENGTH) { setFormError(`PIN deve ter ${PIN_LENGTH} dígitos`); return }
    if (pin !== confirmPin) { setFormError('PINs não conferem'); return }
    await setup(trainerName, pin)
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4 relative overflow-hidden">
      <div className="blob w-[400px] h-[400px] bg-brand opacity-[0.15] top-[-50px] left-[-100px]" />
      <div className="blob w-[300px] h-[300px] bg-brand-light opacity-[0.08] bottom-0 right-0"
           style={{ animationDelay: '-5s' }} />

      <div className="w-full max-w-sm relative z-10 fade-up">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="size-16 rounded-2xl bg-brand shadow-[0_0_32px_rgba(155,32,217,0.6)] flex items-center justify-center mb-4">
            <Dumbbell size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold font-heading gradient-text">CoachFlow</h1>
          <p className="text-sm text-text-muted mt-1">Configure o acesso ao sistema</p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 flex flex-col gap-4">
          <div>
            <h2 className="text-base font-semibold text-white">Primeiro acesso</h2>
            <p className="text-xs text-text-muted mt-0.5">Crie seu PIN de acesso (4–8 dígitos)</p>
          </div>

          <Input
            label="Seu nome"
            value={trainerName}
            onChange={(e) => setTrainerName(e.target.value)}
          />

          <PinInput label={`PIN (${PIN_LENGTH} dígitos)`} value={pin} onChange={setPin} />
          <PinInput label="Confirmar PIN" value={confirmPin} onChange={setConfirmPin} />

          {(formError || error) && (
            <p className="text-xs text-danger bg-danger/10 border border-danger/20 rounded-lg px-3 py-2">
              {formError || error}
            </p>
          )}

          <Button type="submit" loading={loading} fullWidth size="lg">
            Criar acesso
          </Button>
        </form>
      </div>
    </div>
  )
}

function PinInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-text-muted uppercase tracking-wider">{label}</label>
      <input
        type="password"
        inputMode="numeric"
        maxLength={8}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, ''))}
        className="w-full px-4 py-3 rounded-[10px] text-sm text-white text-center tracking-[0.5em]
          bg-white/5 border border-border focus:outline-none focus:border-brand focus:bg-brand-surface transition-all
          placeholder:tracking-normal placeholder:text-text-dim"
        placeholder="••••••"
      />
    </div>
  )
}
