import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Plus, Edit2, Trash2, Dumbbell, FileText } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Badge } from '@/components/ui/Badge'
import { ClientForm } from '@/components/clients/ClientForm'
import { useClientsStore } from '@/store/clients'
import { useWorkoutsStore } from '@/store/workouts'
import { toast } from '@/components/ui/Toast'
import type { Client } from '@/types'

export function ClientDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { current, fetchOne, update, remove } = useClientsStore()
  const { createPlan } = useWorkoutsStore()

  const [showEdit, setShowEdit] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [creatingPlan, setCreatingPlan] = useState(false)

  useEffect(() => { if (id) fetchOne(id) }, [id])

  if (!current) {
    return (
      <div className="p-5 flex items-center justify-center min-h-[60vh]">
        <div className="size-6 rounded-full border-2 border-brand border-t-transparent animate-spin" />
      </div>
    )
  }

  const handleUpdate = async (data: Partial<Client>) => {
    await update(current.id, data)
    setShowEdit(false)
    toast('Cliente atualizado!')
    fetchOne(current.id)
  }

  const handleDelete = async () => {
    await remove(current.id)
    toast('Cliente removido')
    navigate('/clientes')
  }

  const handleNewPlan = async () => {
    setCreatingPlan(true)
    try {
      const plan = await createPlan({ clientId: current.id, name: 'Plano de Treino' })
      navigate(`/treino/${plan.id}`)
    } finally {
      setCreatingPlan(false)
    }
  }

  const age = current.birthDate
    ? Math.floor((Date.now() - new Date(current.birthDate).getTime()) / (365.25 * 24 * 3600 * 1000))
    : null

  return (
    <div className="p-5 md:p-8 max-w-3xl">
      {/* Back */}
      <Link to="/clientes" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-white transition-colors mb-6 fade-up">
        <ArrowLeft size={15} /> Clientes
      </Link>

      {/* Profile header */}
      <div className="glass rounded-2xl p-5 mb-6 fade-up fade-up-delay-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="size-14 rounded-2xl bg-gradient-to-br from-brand/30 to-brand-light/20 border border-brand-border flex items-center justify-center text-lg font-bold text-brand-light shrink-0">
              {current.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl font-bold font-heading text-white">{current.name}</h1>
              {current.goal && <Badge variant="brand">{current.goal}</Badge>}
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                {current.phone && <p className="text-xs text-text-muted">{current.phone}</p>}
                {current.email && <p className="text-xs text-text-muted">{current.email}</p>}
                {age && <p className="text-xs text-text-muted">{age} anos</p>}
              </div>
              {current.notes && <p className="text-xs text-text-dim mt-2 max-w-md">{current.notes}</p>}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowEdit(true)}
              className="size-8 flex items-center justify-center rounded-lg text-text-muted hover:text-white hover:bg-white/8 transition-all"
            >
              <Edit2 size={14} />
            </button>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="size-8 flex items-center justify-center rounded-lg text-text-muted hover:text-danger hover:bg-danger/10 transition-all"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="fade-up fade-up-delay-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-white">Planos de treino</h2>
          <Button size="sm" loading={creatingPlan} onClick={handleNewPlan}>
            <Plus size={14} /> Novo plano
          </Button>
        </div>

        {!current.plans || current.plans.length === 0 ? (
          <div className="glass rounded-2xl p-8 text-center">
            <Dumbbell size={28} className="text-text-dim mx-auto mb-3" />
            <p className="text-sm text-text-muted">Nenhum plano criado ainda</p>
            <Button size="sm" className="mt-4" loading={creatingPlan} onClick={handleNewPlan}>
              <Plus size={14} /> Criar plano
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {current.plans.map((plan) => (
              <Link key={plan.id} to={`/treino/${plan.id}`}>
                <div className="glass rounded-xl px-4 py-3.5 flex items-center justify-between hover:border-brand-border transition-all group">
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-brand shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-white">{plan.name}</p>
                      <p className="text-xs text-text-dim mt-0.5">
                        {plan.startDate ? new Date(plan.startDate).toLocaleDateString('pt-BR') : 'Sem data definida'}
                      </p>
                    </div>
                  </div>
                  <ArrowLeft size={14} className="text-text-dim group-hover:text-brand rotate-180 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Edit modal */}
      <Modal open={showEdit} onClose={() => setShowEdit(false)} title="Editar cliente">
        <ClientForm initial={current} onSubmit={handleUpdate} onCancel={() => setShowEdit(false)} />
      </Modal>

      {/* Delete confirm */}
      <Modal open={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)} title="Remover cliente" size="sm">
        <p className="text-sm text-text-muted mb-6">
          Tem certeza que deseja remover <strong className="text-white">{current.name}</strong>? Todos os planos de treino também serão excluídos.
        </p>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={() => setShowDeleteConfirm(false)} fullWidth>Cancelar</Button>
          <Button variant="danger" onClick={handleDelete} fullWidth>Remover</Button>
        </div>
      </Modal>
    </div>
  )
}
