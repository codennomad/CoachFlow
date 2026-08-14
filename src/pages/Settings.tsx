import { useState } from 'react'
import { Shield, LogOut, Key } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { useAuthStore } from '@/store/auth'
import { authApi } from '@/api/client'
import { toast } from '@/components/ui/Toast'

export function Settings() {
  const { trainerName, logout } = useAuthStore()
  const [showChangePin, setShowChangePin] = useState(false)
  const [currentPin, setCurrentPin] = useState('')
  const [newPin, setNewPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [changing, setChanging] = useState(false)
  const [pinError, setPinError] = useState('')

  const handleChangePin = async () => {
    setPinError('')
    if (newPin.length < 4) { setPinError('Mínimo 4 dígitos'); return }
    if (newPin !== confirmPin) { setPinError('PINs não conferem'); return }
    setChanging(true)
    try {
      await authApi.changePin(currentPin, newPin)
      toast('PIN alterado com sucesso!')
      setShowChangePin(false)
      setCurrentPin(''); setNewPin(''); setConfirmPin('')
    } catch {
      setPinError('PIN atual incorreto')
    } finally {
      setChanging(false)
    }
  }

  return (
    <div className="p-5 md:p-8 max-w-xl">
      <div className="mb-6 fade-up">
        <h1 className="text-2xl font-bold font-heading text-white">Configurações</h1>
        <p className="text-sm text-text-muted mt-0.5">{trainerName}</p>
      </div>

      <div className="flex flex-col gap-3 fade-up fade-up-delay-1">
        {/* Change PIN */}
        <div className="glass rounded-2xl p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-brand-surface border border-brand-border flex items-center justify-center text-brand">
              <Key size={16} />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Alterar PIN</p>
              <p className="text-xs text-text-muted">Mude sua senha de acesso</p>
            </div>
          </div>
          <Button size="sm" variant="ghost" onClick={() => setShowChangePin(true)}>Alterar</Button>
        </div>

        {/* Security info */}
        <div className="glass rounded-2xl p-5 flex items-start gap-3">
          <div className="size-9 rounded-xl bg-success/10 border border-success/20 flex items-center justify-center text-success shrink-0">
            <Shield size={16} />
          </div>
          <div>
            <p className="text-sm font-medium text-white">Segurança</p>
            <p className="text-xs text-text-muted mt-1 leading-relaxed">
              Seus dados são armazenados com segurança no servidor. O acesso é protegido pelo PIN e tokens JWT com expiração automática.
            </p>
          </div>
        </div>

        {/* Logout */}
        <div className="glass rounded-2xl p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-danger/10 border border-danger/20 flex items-center justify-center text-danger">
              <LogOut size={16} />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Sair</p>
              <p className="text-xs text-text-muted">Encerrar sessão atual</p>
            </div>
          </div>
          <Button size="sm" variant="danger" onClick={logout}>Sair</Button>
        </div>
      </div>

      <Modal open={showChangePin} onClose={() => setShowChangePin(false)} title="Alterar PIN" size="sm">
        <div className="flex flex-col gap-4">
          {(['PIN atual', 'Novo PIN', 'Confirmar novo PIN'] as const).map((label, i) => {
            const vals = [currentPin, newPin, confirmPin]
            const setters = [setCurrentPin, setNewPin, setConfirmPin]
            return (
              <div key={label} className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-text-muted uppercase tracking-wider">{label}</label>
                <input
                  type="password" inputMode="numeric" maxLength={8}
                  value={vals[i]}
                  onChange={(e) => setters[i](e.target.value.replace(/\D/g, ''))}
                  className="w-full px-4 py-3 rounded-[10px] text-sm text-white text-center tracking-[0.5em] bg-white/5 border border-border focus:outline-none focus:border-brand transition-all"
                />
              </div>
            )
          })}
          {pinError && <p className="text-xs text-danger">{pinError}</p>}
          <div className="flex gap-3 pt-1">
            <Button variant="ghost" onClick={() => setShowChangePin(false)} fullWidth>Cancelar</Button>
            <Button onClick={handleChangePin} loading={changing} fullWidth>Salvar</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
