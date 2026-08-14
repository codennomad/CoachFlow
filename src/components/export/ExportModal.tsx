import { useState } from 'react'
import { FileText, Instagram, Download } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { exportPdf } from '@/lib/pdf'
import { exportStories } from '@/lib/story'
import { toast } from '@/components/ui/Toast'
import { useClientsStore } from '@/store/clients'
import type { WorkoutPlan } from '@/types'
import { branding } from '@/config/branding'

interface ExportModalProps {
  open: boolean
  onClose: () => void
  plan: WorkoutPlan
}

export function ExportModal({ open, onClose, plan }: ExportModalProps) {
  const { current: client } = useClientsStore()
  const [loadingPdf, setLoadingPdf] = useState(false)
  const [loadingStory, setLoadingStory] = useState(false)

  const clientName = client?.name ?? 'Cliente'
  const dayCount = plan.days?.length ?? 0

  const handlePdf = async () => {
    setLoadingPdf(true)
    try {
      await exportPdf(plan, clientName)
      toast('PDF gerado!')
      onClose()
    } catch (e) {
      console.error(e)
      toast('Erro ao gerar PDF', 'error')
    } finally {
      setLoadingPdf(false)
    }
  }

  const handleStory = async () => {
    setLoadingStory(true)
    try {
      await exportStories(plan, clientName)
      toast(`${dayCount} slides gerados!`)
      onClose()
    } catch (e) {
      console.error(e)
      toast('Erro ao gerar stories', 'error')
    } finally {
      setLoadingStory(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Exportar treino" size="sm">
      <div className="mb-4">
        <p className="text-sm text-text-muted">
          Plano: <span className="text-white font-medium">{plan.name}</span>
        </p>
        <p className="text-sm text-text-muted mt-0.5">
          Cliente: <span className="text-white">{clientName}</span> · {dayCount} dias
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {/* PDF */}
        <button
          onClick={handlePdf}
          disabled={loadingPdf || loadingStory}
          className="glass rounded-xl p-4 flex items-center gap-4 hover:border-brand-border transition-all text-left disabled:opacity-50"
        >
          <div className="size-11 rounded-xl bg-brand-surface border border-brand-border flex items-center justify-center text-brand shrink-0">
            <FileText size={20} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">Exportar PDF</p>
            <p className="text-xs text-text-muted mt-0.5">Documento A4 dark com branding {branding.trainerName}</p>
          </div>
          {loadingPdf
            ? <div className="size-5 rounded-full border-2 border-brand border-t-transparent animate-spin shrink-0" />
            : <Download size={15} className="text-text-dim shrink-0" />
          }
        </button>

        {/* Stories */}
        <button
          onClick={handleStory}
          disabled={loadingPdf || loadingStory || dayCount === 0}
          className="glass rounded-xl p-4 flex items-center gap-4 hover:border-brand-border transition-all text-left disabled:opacity-50"
        >
          <div className="size-11 rounded-xl bg-brand-surface border border-brand-border flex items-center justify-center text-brand shrink-0">
            <Instagram size={20} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">Exportar Stories</p>
            <p className="text-xs text-text-muted mt-0.5">
              {dayCount} imagens 1080×1920 — um slide por dia
            </p>
          </div>
          {loadingStory
            ? <div className="size-5 rounded-full border-2 border-brand border-t-transparent animate-spin shrink-0" />
            : <Download size={15} className="text-text-dim shrink-0" />
          }
        </button>
      </div>

      <p className="text-xs text-text-dim mt-4">
        Os arquivos são gerados localmente no seu dispositivo e não passam pelo servidor.
      </p>
    </Modal>
  )
}
