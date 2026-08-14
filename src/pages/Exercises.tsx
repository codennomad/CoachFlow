import { useEffect, useState } from 'react'
import { Search, Plus, Trash2, Dumbbell, Pencil, Check, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { useExercisesStore } from '@/store/exercises'
import { toast } from '@/components/ui/Toast'
import type { Exercise } from '@/types'

export function Exercises() {
  const { exercises, groups, fetchAll, fetchGroups, createCustom, updateExercise, deleteCustom, loading } = useExercisesStore()
  const [search, setSearch] = useState('')
  const [selectedGroup, setSelectedGroup] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [newName, setNewName] = useState('')
  const [newGroup, setNewGroup] = useState('')
  const [newEquipment, setNewEquipment] = useState('')
  const [adding, setAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [editGroup, setEditGroup] = useState('')
  const [editEquipment, setEditEquipment] = useState('')
  const [editSaving, setEditSaving] = useState(false)

  useEffect(() => { fetchAll(); fetchGroups() }, [])

  const filtered = exercises.filter((ex) => {
    const matchSearch = ex.name.toLowerCase().includes(search.toLowerCase())
    const matchGroup = !selectedGroup || ex.muscleGroup === selectedGroup
    return matchSearch && matchGroup
  })

  const handleAdd = async () => {
    if (!newName.trim() || !newGroup.trim()) return
    setAdding(true)
    try {
      await createCustom({ name: newName.trim(), muscleGroup: newGroup.trim(), equipment: newEquipment || undefined })
      toast('Exercício adicionado!')
      setShowAdd(false)
      setNewName(''); setNewGroup(''); setNewEquipment('')
    } finally {
      setAdding(false)
    }
  }

  const startEdit = (ex: Exercise) => {
    setEditingId(ex.id)
    setEditName(ex.name)
    setEditGroup(ex.muscleGroup)
    setEditEquipment(ex.equipment ?? '')
  }

  const cancelEdit = () => setEditingId(null)

  const saveEdit = async (id: string) => {
    if (!editName.trim() || !editGroup.trim()) return
    setEditSaving(true)
    try {
      await updateExercise(id, {
        name: editName.trim(),
        muscleGroup: editGroup.trim(),
        equipment: editEquipment.trim() || null,
      })
      toast('Exercício atualizado!')
      setEditingId(null)
    } catch {
      toast('Erro ao salvar', 'error')
    } finally {
      setEditSaving(false)
    }
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Remover "${name}"?`)) return
    await deleteCustom(id)
    toast('Exercício removido')
  }

  const grouped = filtered.reduce<Record<string, typeof filtered>>((acc, ex) => {
    if (!acc[ex.muscleGroup]) acc[ex.muscleGroup] = []
    acc[ex.muscleGroup].push(ex)
    return acc
  }, {})

  return (
    <div className="p-5 md:p-8 max-w-3xl">
      <div className="flex items-center justify-between mb-6 fade-up">
        <div>
          <h1 className="text-2xl font-bold font-heading text-white">Exercícios</h1>
          <p className="text-sm text-text-muted mt-0.5">{exercises.length} na biblioteca</p>
        </div>
        <Button size="sm" onClick={() => setShowAdd(true)}><Plus size={14} /> Personalizado</Button>
      </div>

      {/* Search */}
      <div className="relative mb-4 fade-up fade-up-delay-1">
        <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim" />
        <input
          className="w-full pl-10 pr-4 py-3 rounded-[10px] text-sm text-white bg-white/5 border border-border focus:outline-none focus:border-brand transition-all placeholder:text-text-dim"
          placeholder="Buscar exercício..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Group filter */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-6 fade-up fade-up-delay-1">
        <button
          onClick={() => setSelectedGroup('')}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${!selectedGroup ? 'bg-brand text-white border-brand' : 'text-text-muted border-border hover:border-brand-border'}`}
        >
          Todos
        </button>
        {groups.map((g) => (
          <button key={g} onClick={() => setSelectedGroup(g === selectedGroup ? '' : g)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${selectedGroup === g ? 'bg-brand text-white border-brand' : 'text-text-muted border-border hover:border-brand-border'}`}
          >{g}</button>
        ))}
      </div>

      {/* Grouped list */}
      {loading ? (
        <div className="flex flex-col gap-2">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton h-10 rounded-xl" />)}</div>
      ) : (
        <div className="flex flex-col gap-6 fade-up fade-up-delay-2">
          {Object.entries(grouped).map(([group, exs]) => (
            <div key={group}>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-6 h-[1px] bg-brand" />
                <p className="text-xs font-semibold text-brand uppercase tracking-widest">{group}</p>
                <span className="text-xs text-text-dim">({exs.length})</span>
              </div>
              <div className="flex flex-col gap-1">
                {exs.map((ex) =>
                  editingId === ex.id ? (
                    <div key={ex.id} className="glass rounded-xl px-4 py-3 flex flex-col gap-2 border border-brand/30">
                      <input
                        autoFocus
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="text-sm font-medium text-white bg-white/[0.07] border border-white/[0.1] focus:border-brand rounded-lg px-3 py-2 focus:outline-none w-full"
                        placeholder="Nome do exercício"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          value={editGroup}
                          onChange={(e) => setEditGroup(e.target.value)}
                          className="text-xs text-white bg-white/[0.07] border border-white/[0.1] focus:border-brand rounded-lg px-3 py-2 focus:outline-none"
                          placeholder="Grupo muscular"
                        />
                        <input
                          value={editEquipment}
                          onChange={(e) => setEditEquipment(e.target.value)}
                          className="text-xs text-white bg-white/[0.07] border border-white/[0.1] focus:border-brand rounded-lg px-3 py-2 focus:outline-none"
                          placeholder="Equipamento (opcional)"
                        />
                      </div>
                      <div className="flex gap-2 justify-end">
                        <button onClick={cancelEdit} className="size-8 flex items-center justify-center rounded-lg text-text-dim hover:text-white hover:bg-white/8 transition-all">
                          <X size={14} />
                        </button>
                        <button
                          onClick={() => saveEdit(ex.id)}
                          disabled={editSaving || !editName.trim()}
                          className="size-8 flex items-center justify-center rounded-lg text-white bg-brand hover:bg-brand/80 transition-all disabled:opacity-50"
                        >
                          <Check size={14} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div key={ex.id} className="flex items-center justify-between px-4 py-2.5 rounded-xl hover:bg-white/3 transition-colors group">
                      <div className="flex items-center gap-3 min-w-0">
                        <Dumbbell size={13} className="text-text-dim shrink-0" />
                        <div className="min-w-0">
                          <span className="text-sm text-white">{ex.name}</span>
                          {ex.equipment && <span className="text-xs text-text-dim ml-2">· {ex.equipment}</span>}
                        </div>
                        {ex.isCustom && <Badge variant="brand">Custom</Badge>}
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => startEdit(ex)}
                          className="size-7 flex items-center justify-center rounded-lg text-text-dim hover:text-white hover:bg-white/8 transition-all sm:opacity-0 sm:group-hover:opacity-100"
                        >
                          <Pencil size={12} />
                        </button>
                        {ex.isCustom && (
                          <button
                            onClick={() => handleDelete(ex.id, ex.name)}
                            className="size-7 flex items-center justify-center rounded-lg text-text-dim hover:text-danger hover:bg-danger/10 transition-all sm:opacity-0 sm:group-hover:opacity-100"
                          >
                            <Trash2 size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Novo exercício personalizado" size="sm">
        <div className="flex flex-col gap-4">
          <Input label="Nome *" placeholder="Ex: Agachamento sumô com haltere" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <Input label="Grupo muscular *" placeholder="Ex: Glúteos" value={newGroup} onChange={(e) => setNewGroup(e.target.value)} />
          <Input label="Equipamento" placeholder="Ex: Haltere, Cabo, Máquina" value={newEquipment} onChange={(e) => setNewEquipment(e.target.value)} />
          <div className="flex gap-3 pt-1">
            <Button variant="ghost" onClick={() => setShowAdd(false)} fullWidth>Cancelar</Button>
            <Button onClick={handleAdd} loading={adding} disabled={!newName || !newGroup} fullWidth>Adicionar</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
