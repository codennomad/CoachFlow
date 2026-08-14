import { useState, useEffect, useMemo } from 'react'
import { Search, Plus } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Badge } from '@/components/ui/Badge'
import { useExercisesStore } from '@/store/exercises'
import type { Exercise } from '@/types'

interface ExerciseLibraryModalProps {
  open: boolean
  onClose: () => void
  onSelect: (exercise: Exercise) => void
}

export function ExerciseLibraryModal({ open, onClose, onSelect }: ExerciseLibraryModalProps) {
  const { exercises, groups, fetchAll, fetchGroups, loading } = useExercisesStore()
  const [search, setSearch] = useState('')
  const [selectedGroup, setSelectedGroup] = useState('')

  useEffect(() => {
    if (open && exercises.length === 0) { fetchAll(); fetchGroups() }
  }, [open])

  const filtered = useMemo(() => {
    return exercises.filter((ex) => {
      const matchSearch = ex.name.toLowerCase().includes(search.toLowerCase())
      const matchGroup = !selectedGroup || ex.muscleGroup === selectedGroup
      return matchSearch && matchGroup
    })
  }, [exercises, search, selectedGroup])

  return (
    <Modal open={open} onClose={onClose} title="Biblioteca de Exercícios" size="lg">
      {/* Search */}
      <div className="relative mb-4">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" />
        <input
          className="w-full pl-9 pr-4 py-3 rounded-[10px] text-sm text-white bg-white/5 border border-border focus:outline-none focus:border-brand transition-all placeholder:text-text-dim"
          placeholder="Buscar exercício..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Group filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
        <button
          onClick={() => setSelectedGroup('')}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
            !selectedGroup ? 'bg-brand text-white border-brand' : 'text-text-muted border-border hover:border-brand-border'
          }`}
        >
          Todos
        </button>
        {groups.map((g) => (
          <button
            key={g}
            onClick={() => setSelectedGroup(g === selectedGroup ? '' : g)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              selectedGroup === g ? 'bg-brand text-white border-brand' : 'text-text-muted border-border hover:border-brand-border'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* List */}
      {loading ? (
        <div className="flex flex-col gap-2">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-12 w-full" />)}
        </div>
      ) : (
        <div className="flex flex-col gap-1 max-h-[50vh] overflow-y-auto -mx-6 px-6">
          {filtered.length === 0 ? (
            <p className="text-center text-text-muted py-8 text-sm">Nenhum exercício encontrado</p>
          ) : (
            filtered.map((ex) => (
              <button
                key={ex.id}
                onClick={() => { onSelect(ex); onClose() }}
                className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-brand-surface hover:border-brand-border border border-transparent transition-all text-left group"
              >
                <div>
                  <p className="text-sm font-medium text-white group-hover:text-brand-light transition-colors">{ex.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-text-dim">{ex.muscleGroup}</span>
                    {ex.equipment && <span className="text-[10px] text-text-dim">· {ex.equipment}</span>}
                    {ex.isCustom && <Badge variant="brand">Custom</Badge>}
                  </div>
                </div>
                <Plus size={15} className="text-text-dim group-hover:text-brand transition-colors shrink-0" />
              </button>
            ))
          )}
        </div>
      )}
    </Modal>
  )
}
