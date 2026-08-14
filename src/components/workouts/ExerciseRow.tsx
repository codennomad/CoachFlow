import { Trash2, GripVertical } from 'lucide-react'
import type { WorkoutExercise } from '@/types'

interface ExerciseRowProps {
  exercise: WorkoutExercise
  onChange: (updated: WorkoutExercise) => void
  onRemove: () => void
}

export function ExerciseRow({ exercise, onChange, onRemove }: ExerciseRowProps) {
  const update = (field: keyof WorkoutExercise) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...exercise, [field]: field === 'sets' ? Number(e.target.value) : e.target.value })

  return (
    <div className="glass rounded-xl p-3 group">
      <div className="flex items-start gap-2">
        <div className="mt-2.5 text-text-dim cursor-grab active:cursor-grabbing shrink-0">
          <GripVertical size={14} />
        </div>

        <div className="flex-1 min-w-0">
          <input
            type="text"
            value={exercise.exerciseName}
            onChange={update('exerciseName')}
            className="text-sm font-medium text-white bg-transparent focus:outline-none border-b border-transparent focus:border-brand pb-0.5 transition-all w-full mb-2"
          />

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-text-dim uppercase tracking-wider">Séries</label>
              <input
                type="number"
                min={1} max={99}
                value={exercise.sets}
                onChange={update('sets')}
                className="w-full px-2 py-1.5 rounded-lg text-sm text-center text-white bg-white/5 border border-border focus:outline-none focus:border-brand transition-all"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-text-dim uppercase tracking-wider">Repetições</label>
              <input
                type="text"
                placeholder="10 / 10-8"
                value={exercise.reps}
                onChange={update('reps')}
                className="w-full px-2 py-1.5 rounded-lg text-sm text-center text-white bg-white/5 border border-border focus:outline-none focus:border-brand transition-all"
              />
            </div>
            <div className="col-span-2 flex flex-col gap-1">
              <label className="text-[10px] text-text-dim uppercase tracking-wider">Observação</label>
              <input
                type="text"
                placeholder="Usar halteres, aumentar carga..."
                value={exercise.notes ?? ''}
                onChange={update('notes')}
                className="w-full px-2 py-1.5 rounded-lg text-sm text-white bg-white/5 border border-border focus:outline-none focus:border-brand transition-all placeholder:text-text-dim"
              />
            </div>
          </div>
        </div>

        <button
          onClick={onRemove}
          className="mt-1 size-7 flex items-center justify-center rounded-lg text-text-dim hover:text-danger hover:bg-danger/10 transition-all sm:opacity-0 sm:group-hover:opacity-100"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  )
}
