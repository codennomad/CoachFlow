import { useEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Plus, Trash2, Save, Download } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { ExerciseRow } from '@/components/workouts/ExerciseRow'
import { ExerciseLibraryModal } from '@/components/workouts/ExerciseLibraryModal'
import { ExportModal } from '@/components/export/ExportModal'
import { useWorkoutsStore } from '@/store/workouts'
import { toast } from '@/components/ui/Toast'
import type { Exercise, WorkoutDay, WorkoutExercise } from '@/types'

const DAY_OPTIONS = [
  { label: 'Segunda-Feira', focus: 'Pernas' },
  { label: 'Terça-Feira', focus: 'Costas / Bíceps' },
  { label: 'Quarta-Feira', focus: 'Glúteos' },
  { label: 'Quinta-Feira', focus: 'Peito / Ombro / Tríceps' },
  { label: 'Sexta-Feira', focus: 'Posterior / Bíceps' },
  { label: 'Sábado', focus: 'Full Body' },
  { label: 'Domingo', focus: 'Descanso' },
]

function newExercise(name: string, order: number): WorkoutExercise {
  return { id: crypto.randomUUID(), exerciseName: name, sets: 3, reps: '10', notes: '', exerciseOrder: order }
}

export function WorkoutBuilder() {
  const { id } = useParams<{ id: string }>()
  const { current, fetchPlan, saveDays, setLocalDays, saving } = useWorkoutsStore()

  const [activeDay, setActiveDay] = useState(0)
  const [showLibrary, setShowLibrary] = useState(false)
  const [showExport, setShowExport] = useState(false)
  const [planName, setPlanName] = useState('')
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const autoSaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (id) fetchPlan(id)
  }, [id])

  useEffect(() => {
    if (current) setPlanName(current.name)
  }, [current?.id])

  if (!current) {
    return (
      <div className="p-5 flex items-center justify-center min-h-[60vh]">
        <div className="size-6 rounded-full border-2 border-brand border-t-transparent animate-spin" />
      </div>
    )
  }

  const days = current.days ?? []
  const currentDay = days[activeDay]

  const scheduleAutoSave = (updated: WorkoutDay[], planId: string) => {
    if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current)
    autoSaveTimer.current = setTimeout(async () => {
      try {
        await saveDays(planId, updated)
        setSavedAt(new Date())
      } catch { /* toast shown by store */ }
    }, 1500)
  }

  const updateDays = (updated: WorkoutDay[]) => {
    setLocalDays(updated)
    if (current?.id) scheduleAutoSave(updated, current.id)
  }

  const addDay = () => {
    const next = DAY_OPTIONS[days.length % DAY_OPTIONS.length]
    const newDay: WorkoutDay = {
      id: crypto.randomUUID(),
      dayLabel: next.label,
      focusArea: next.focus,
      dayOrder: days.length,
      exercises: [],
    }
    updateDays([...days, newDay])
    setActiveDay(days.length)
  }

  const removeDay = (i: number) => {
    const updated = days.filter((_, idx) => idx !== i)
    updateDays(updated)
    setActiveDay(Math.max(0, i - 1))
  }

  const updateDay = (i: number, patch: Partial<WorkoutDay>) => {
    updateDays(days.map((d, idx) => idx === i ? { ...d, ...patch } : d))
  }

  const addExercise = (ex: Exercise) => {
    if (!currentDay) return
    const updated = {
      ...currentDay,
      exercises: [...currentDay.exercises, newExercise(ex.name, currentDay.exercises.length)],
    }
    updateDay(activeDay, updated)
  }

  const updateExercise = (dayIdx: number, exIdx: number, updated: WorkoutExercise) => {
    const day = days[dayIdx]
    updateDay(dayIdx, { exercises: day.exercises.map((e, i) => i === exIdx ? updated : e) })
  }

  const removeExercise = (dayIdx: number, exIdx: number) => {
    const day = days[dayIdx]
    updateDay(dayIdx, { exercises: day.exercises.filter((_, i) => i !== exIdx) })
  }

  const handleSave = async () => {
    try {
      if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current)
      await saveDays(current.id, days)
      setSavedAt(new Date())
      toast('Treino salvo!')
    } catch {
      toast('Erro ao salvar', 'error')
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="glass border-b border-border px-5 py-3 flex items-center gap-3 shrink-0 z-10 sticky top-0">
        <Link to={`/clientes/${current.clientId}`}
          className="size-8 flex items-center justify-center rounded-lg text-text-muted hover:text-white hover:bg-white/8 transition-all">
          <ArrowLeft size={16} />
        </Link>
        <input
          value={planName}
          onChange={(e) => setPlanName(e.target.value)}
          className="flex-1 bg-transparent text-sm font-semibold text-white focus:outline-none placeholder:text-text-muted min-w-0"
          placeholder="Nome do plano..."
        />
        <Button size="sm" variant="ghost" onClick={() => setShowExport(true)}>
          <Download size={13} /> Exportar
        </Button>
        <Button size="sm" loading={saving} onClick={handleSave}>
          <Save size={13} /> {savedAt ? 'Salvo ✓' : 'Salvar'}
        </Button>
      </div>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Day tabs — horizontal on mobile, vertical on desktop */}
        <div className="md:w-48 shrink-0 border-b md:border-b-0 md:border-r border-border overflow-x-auto md:overflow-x-visible md:overflow-y-auto">
          <div className="flex md:flex-col gap-1 p-2">
            {days.map((day, i) => (
              <button
                key={day.id}
                onClick={() => setActiveDay(i)}
                className={`
                  shrink-0 flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left
                  text-xs font-medium transition-all duration-200 group
                  md:w-full
                  ${activeDay === i
                    ? 'bg-brand-surface border border-brand-border text-white'
                    : 'text-text-muted hover:text-white hover:bg-white/5'
                  }
                `}
              >
                <span className="whitespace-nowrap md:whitespace-normal md:leading-tight">
                  <span className="block">{day.dayLabel.split('-')[0].trim()}</span>
                  {day.focusArea && <span className="text-[10px] text-text-dim font-normal hidden md:block">{day.focusArea}</span>}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); removeDay(i) }}
                  className="opacity-0 group-hover:opacity-100 hover:text-danger transition-all p-0.5"
                >
                  <Trash2 size={10} />
                </button>
              </button>
            ))}
            <button
              onClick={addDay}
              className="shrink-0 flex items-center gap-1 px-3 py-2 rounded-xl text-xs text-text-dim hover:text-brand hover:bg-brand-surface transition-all whitespace-nowrap md:w-full"
            >
              <Plus size={12} /> Dia
            </button>
          </div>
        </div>

        {/* Exercise list */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {!currentDay ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-16">
              <p className="text-text-muted text-sm">Nenhum dia adicionado</p>
              <Button size="sm" onClick={addDay}><Plus size={14} /> Adicionar dia</Button>
            </div>
          ) : (
            <>
              {/* Day header */}
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="flex-1 flex flex-col gap-2">
                  <div>
                    <label className="text-[10px] text-text-dim uppercase tracking-wider mb-0.5 block">Dia da semana</label>
                    <input
                      value={currentDay.dayLabel}
                      onChange={(e) => updateDay(activeDay, { dayLabel: e.target.value })}
                      className="text-base font-semibold text-white bg-transparent focus:outline-none border-b border-transparent focus:border-brand pb-0.5 transition-all w-full"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-text-dim uppercase tracking-wider mb-1 block">Treino / Foco muscular</label>
                    <input
                      value={currentDay.focusArea ?? ''}
                      onChange={(e) => updateDay(activeDay, { focusArea: e.target.value })}
                      className="text-sm bg-white/[0.07] border border-white/[0.1] focus:border-brand focus:bg-brand-surface/20 text-white focus:outline-none w-full rounded-xl px-3 py-2.5 transition-all placeholder:text-text-dim"
                      placeholder="Ex: Pernas, Costas / Bíceps, Glúteos..."
                    />
                  </div>
                </div>
                <span className="text-xs text-text-dim bg-white/5 px-2 py-1 rounded-lg whitespace-nowrap mt-6">
                  {currentDay.exercises.length} exercício{currentDay.exercises.length !== 1 ? 's' : ''}
                </span>
              </div>

              {/* Exercises */}
              {currentDay.exercises.length === 0 ? (
                <div className="glass rounded-2xl p-8 text-center">
                  <p className="text-sm text-text-muted mb-4">Nenhum exercício neste dia</p>
                  <Button size="sm" onClick={() => setShowLibrary(true)}>
                    <Plus size={14} /> Adicionar exercício
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {currentDay.exercises.map((ex, j) => (
                    <ExerciseRow
                      key={ex.id}
                      exercise={ex}
                      onChange={(updated) => updateExercise(activeDay, j, updated)}
                      onRemove={() => removeExercise(activeDay, j)}
                    />
                  ))}
                  <button
                    onClick={() => setShowLibrary(true)}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-border text-xs text-text-muted hover:border-brand-border hover:text-brand transition-all"
                  >
                    <Plus size={13} /> Adicionar exercício
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <ExerciseLibraryModal open={showLibrary} onClose={() => setShowLibrary(false)} onSelect={addExercise} />
      {showExport && current && (
        <ExportModal open={showExport} onClose={() => setShowExport(false)} plan={current} />
      )}
    </div>
  )
}
