import type { WorkoutPlan } from '@/types'
import { branding } from '@/config/branding'

export async function exportPdf(plan: WorkoutPlan, clientName: string) {
  const { default: jsPDF } = await import('jspdf')

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const W = 210
  const MARGIN = 16
  const CONTENT_W = W - MARGIN * 2

  // ── Colors ────────────────────────────────────────────
  const BG      = [8, 7, 15] as const
  const SURFACE  = [20, 17, 35] as const
  const BRAND    = [155, 32, 217] as const
  const BRAND_L  = [201, 69, 240] as const
  const WHITE    = [255, 255, 255] as const
  const MUTED    = [161, 161, 170] as const
  const DIM      = [82, 82, 91] as const
  const ROW_ALT  = [14, 12, 26] as const

  const rgb = (c: readonly [number, number, number]) => c

  let y = 0

  const newPage = () => {
    doc.addPage()
    // BG
    doc.setFillColor(...rgb(BG))
    doc.rect(0, 0, W, 297, 'F')
    y = MARGIN
  }

  // ── First page background ─────────────────────────────
  doc.setFillColor(...rgb(BG))
  doc.rect(0, 0, W, 297, 'F')

  // Decorative brand glow orb (top-right)
  doc.setFillColor(155, 32, 217)
  doc.circle(200, 20, 40, 'F')
  doc.setFillColor(8, 7, 15)
  doc.circle(200, 20, 34, 'F')

  y = 18

  // ── Logo bar ──────────────────────────────────────────
  // Brand bar on left
  doc.setFillColor(...rgb(BRAND))
  doc.rect(MARGIN, y, 3, 14, 'F')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(16)
  doc.setTextColor(...rgb(WHITE))
  doc.text(branding.trainerName.toUpperCase(), MARGIN + 7, y + 7)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7)
  doc.setTextColor(...rgb(BRAND_L))
  doc.text(branding.trainerRole.toUpperCase(), MARGIN + 7, y + 12)

  // Social handle
  doc.setTextColor(...rgb(MUTED))
  doc.setFontSize(7)
  doc.text(branding.trainerHandle, W - MARGIN, y + 7, { align: 'right' })

  y += 22

  // Divider line
  doc.setDrawColor(...rgb(BRAND))
  doc.setLineWidth(0.3)
  doc.line(MARGIN, y, W - MARGIN, y)
  y += 8

  // ── Plan title ────────────────────────────────────────
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(20)
  doc.setTextColor(...rgb(WHITE))
  doc.text(plan.name.toUpperCase(), MARGIN, y)
  y += 7

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(...rgb(MUTED))
  doc.text(`Cliente: ${clientName}`, MARGIN, y)
  y += 5

  if (plan.startDate) {
    doc.text(`Início: ${new Date(plan.startDate).toLocaleDateString('pt-BR')}`, MARGIN, y)
    y += 5
  }
  y += 6

  // ── Days ──────────────────────────────────────────────
  for (const day of plan.days ?? []) {
    // Check page space (need at least 40mm for a day header + a few rows)
    if (y > 250) newPage()

    // Day header card
    doc.setFillColor(...rgb(SURFACE))
    doc.roundedRect(MARGIN, y, CONTENT_W, 10, 2, 2, 'F')
    doc.setFillColor(...rgb(BRAND))
    doc.roundedRect(MARGIN, y, 4, 10, 1, 1, 'F')

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.setTextColor(...rgb(WHITE))
    doc.text(day.dayLabel.toUpperCase().replace('-', ' '), MARGIN + 8, y + 6.5)

    if (day.focusArea) {
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(7)
      doc.setTextColor(...rgb(BRAND_L))
      doc.text(day.focusArea, W - MARGIN - 4, y + 6.5, { align: 'right' })
    }
    y += 13

    // Table header
    const COL = { ex: MARGIN, sets: MARGIN + 78, reps: MARGIN + 100, obs: MARGIN + 128 }
    const ROW_H = 7

    doc.setFillColor(155, 32, 217, 0.4)
    doc.setFillColor(50, 20, 80)
    doc.rect(MARGIN, y, CONTENT_W, 6, 'F')

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(6.5)
    doc.setTextColor(...rgb(BRAND_L))
    doc.text('EXERCÍCIO', COL.ex + 2, y + 4)
    doc.text('SÉR.', COL.sets + 2, y + 4)
    doc.text('REP.', COL.reps + 2, y + 4)
    doc.text('OBSERVAÇÃO', COL.obs + 2, y + 4)
    y += 7

    // Exercise rows
    for (let i = 0; i < day.exercises.length; i++) {
      if (y > 270) newPage()

      const ex = day.exercises[i]
      const isAlt = i % 2 === 1

      doc.setFillColor(...(isAlt ? rgb(ROW_ALT) : rgb(SURFACE)))
      doc.rect(MARGIN, y, CONTENT_W, ROW_H, 'F')

      doc.setFont('helvetica', 'normal')
      doc.setFontSize(7.5)
      doc.setTextColor(...rgb(WHITE))
      doc.text(ex.exerciseName, COL.ex + 2, y + 4.5, { maxWidth: 74 })

      doc.setTextColor(...rgb(MUTED))
      doc.text(String(ex.sets), COL.sets + 2, y + 4.5)
      doc.text(ex.reps, COL.reps + 2, y + 4.5, { maxWidth: 24 })

      if (ex.notes) {
        doc.setFontSize(6.5)
        doc.setTextColor(...rgb(DIM))
        doc.text(ex.notes, COL.obs + 2, y + 4.5, { maxWidth: 56 })
      }
      y += ROW_H
    }

    y += 8
  }

  // ── Footer ────────────────────────────────────────────
  const pageCount = doc.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setDrawColor(...rgb(BRAND))
    doc.setLineWidth(0.2)
    doc.line(MARGIN, 285, W - MARGIN, 285)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(6.5)
    doc.setTextColor(...rgb(DIM))
    doc.text('Seu corpo, sua melhor versão. Eu te ajudo a chegar lá!', MARGIN, 290)
    doc.text(`${i}/${pageCount}`, W - MARGIN, 290, { align: 'right' })
  }

  const filename = `${plan.name.replace(/\s+/g, '_')}_${clientName.split(' ')[0]}.pdf`
  doc.save(filename)
}
