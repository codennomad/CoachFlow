import { useState, type FormEvent } from 'react'
import { Input, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import type { Client } from '@/types'

interface ClientFormProps {
  initial?: Partial<Client>
  onSubmit: (data: Partial<Client>) => Promise<void>
  onCancel: () => void
}

const GOALS = [
  'Hipertrofia muscular',
  'Perda de gordura',
  'Condicionamento físico',
  'Ganho de força',
  'Reabilitação',
  'Manutenção',
  'Outro',
]

export function ClientForm({ initial, onSubmit, onCancel }: ClientFormProps) {
  const [form, setForm] = useState({
    name: initial?.name ?? '',
    phone: initial?.phone ?? '',
    email: initial?.email ?? '',
    goal: initial?.goal ?? '',
    birthDate: initial?.birthDate ?? '',
    startDate: initial?.startDate ?? new Date().toISOString().slice(0, 10),
    notes: initial?.notes ?? '',
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = 'Nome é obrigatório'
    return errs
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      await onSubmit({
        name: form.name.trim(),
        phone: form.phone || null,
        email: form.email || null,
        goal: form.goal || null,
        birthDate: form.birthDate || null,
        startDate: form.startDate,
        notes: form.notes || null,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input label="Nome completo *" placeholder="Ex: Ana Paula Silva" value={form.name}
        onChange={set('name')} error={errors.name} />
      <Input label="Telefone / WhatsApp" placeholder="(11) 99999-9999" value={form.phone}
        onChange={set('phone')} />
      <Input label="E-mail" type="email" placeholder="cliente@email.com" value={form.email}
        onChange={set('email')} />

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-text-muted uppercase tracking-wider">Objetivo</label>
        <select
          value={form.goal}
          onChange={set('goal')}
          className="w-full px-4 py-3 rounded-[10px] text-sm text-white bg-white/5 border border-border focus:outline-none focus:border-brand focus:bg-brand-surface transition-all"
          style={{ backgroundColor: '#0d0b18' }}
        >
          <option value="">Selecione um objetivo...</option>
          {GOALS.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Data de nascimento" type="date" value={form.birthDate} onChange={set('birthDate')} />
        <Input label="Início do treino" type="date" value={form.startDate} onChange={set('startDate')} />
      </div>

      <Textarea label="Observações" placeholder="Lesões, restrições, histórico..." value={form.notes}
        onChange={set('notes')} />

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} fullWidth>Cancelar</Button>
        <Button type="submit" loading={loading} fullWidth>
          {initial ? 'Salvar alterações' : 'Adicionar cliente'}
        </Button>
      </div>
    </form>
  )
}
