import type { WorkoutDay, WorkoutPlan } from '@/types'
import { branding } from '@/config/branding'

const W = 1080
const H = 1920

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.arcTo(x + w, y, x + w, y + r, r)
  ctx.lineTo(x + w, y + h - r)
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r)
  ctx.lineTo(x + r, y + h)
  ctx.arcTo(x, y + h, x, y + h - r, r)
  ctx.lineTo(x, y + r)
  ctx.arcTo(x, y, x + r, y, r)
  ctx.closePath()
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const test = current ? `${current} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  }
  if (current) lines.push(current)
  return lines
}

async function drawSlide(day: WorkoutDay, _plan: WorkoutPlan, clientName: string, dayIndex: number, totalDays: number): Promise<string> {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')!

  // ── Background ────────────────────────────────────────
  ctx.fillStyle = '#08070f'
  ctx.fillRect(0, 0, W, H)

  // Ambient purple glow orb — top left
  const gradTL = ctx.createRadialGradient(200, 300, 0, 200, 300, 600)
  gradTL.addColorStop(0, 'rgba(155,32,217,0.35)')
  gradTL.addColorStop(1, 'rgba(155,32,217,0)')
  ctx.fillStyle = gradTL
  ctx.fillRect(0, 0, W, H)

  // Ambient glow — bottom right
  const gradBR = ctx.createRadialGradient(W - 150, H - 200, 0, W - 150, H - 200, 500)
  gradBR.addColorStop(0, 'rgba(201,69,240,0.25)')
  gradBR.addColorStop(1, 'rgba(201,69,240,0)')
  ctx.fillStyle = gradBR
  ctx.fillRect(0, 0, W, H)

  // ── Top brand bar ─────────────────────────────────────
  const barGrad = ctx.createLinearGradient(0, 0, W, 0)
  barGrad.addColorStop(0, 'rgba(155,32,217,0.8)')
  barGrad.addColorStop(1, 'rgba(201,69,240,0.5)')
  ctx.fillStyle = barGrad
  ctx.fillRect(0, 0, W, 8)

  // ── Logo area ─────────────────────────────────────────
  ctx.fillStyle = 'rgba(255,255,255,0.04)'
  drawRoundedRect(ctx, 60, 40, W - 120, 110, 20)
  ctx.fill()

  ctx.font = 'bold 42px Montserrat, sans-serif'
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'left'
  ctx.fillText(branding.trainerName.toUpperCase(), 100, 100)

  ctx.font = '28px Montserrat, sans-serif'
  ctx.fillStyle = '#c945f0'
  ctx.fillText(branding.trainerRole.toUpperCase(), 100, 135)

  ctx.font = '24px Inter, sans-serif'
  ctx.fillStyle = 'rgba(161,161,170,0.8)'
  ctx.textAlign = 'right'
  ctx.fillText(branding.trainerHandle, W - 100, 115)
  ctx.textAlign = 'left'

  // ── Day counter pill ──────────────────────────────────
  ctx.fillStyle = 'rgba(155,32,217,0.2)'
  drawRoundedRect(ctx, 60, 185, 200, 50, 25)
  ctx.fill()
  ctx.strokeStyle = 'rgba(155,32,217,0.5)'
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.font = 'bold 22px Inter, sans-serif'
  ctx.fillStyle = '#c945f0'
  ctx.textAlign = 'center'
  ctx.fillText(`DIA ${dayIndex + 1} DE ${totalDays}`, 160, 216)
  ctx.textAlign = 'left'

  // ── Day label ─────────────────────────────────────────
  ctx.font = 'bold 80px Montserrat, sans-serif'
  ctx.fillStyle = '#ffffff'
  ctx.fillText(day.dayLabel.toUpperCase().replace('-', ' - '), 60, 340)

  if (day.focusArea) {
    ctx.font = '36px Inter, sans-serif'
    const fg = ctx.createLinearGradient(60, 0, 500, 0)
    fg.addColorStop(0, '#c945f0')
    fg.addColorStop(1, '#9b20d9')
    ctx.fillStyle = fg
    ctx.fillText(day.focusArea.toUpperCase(), 60, 415)
  }

  // Separator line
  const lineGrad = ctx.createLinearGradient(60, 0, W - 60, 0)
  lineGrad.addColorStop(0, 'rgba(155,32,217,0.8)')
  lineGrad.addColorStop(0.5, 'rgba(201,69,240,0.5)')
  lineGrad.addColorStop(1, 'rgba(155,32,217,0)')
  ctx.strokeStyle = lineGrad
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(60, 450)
  ctx.lineTo(W - 60, 450)
  ctx.stroke()

  // ── Table header ──────────────────────────────────────
  const tableTop = 480
  ctx.fillStyle = 'rgba(155,32,217,0.3)'
  drawRoundedRect(ctx, 60, tableTop, W - 120, 60, 10)
  ctx.fill()

  ctx.font = 'bold 22px Inter, sans-serif'
  ctx.fillStyle = '#c945f0'
  ctx.fillText('EXERCÍCIO', 80, tableTop + 38)
  ctx.textAlign = 'center'
  ctx.fillText('SÉR', 830, tableTop + 38)
  ctx.fillText('REP', 960, tableTop + 38)
  ctx.textAlign = 'left'

  // ── Exercise rows ─────────────────────────────────────
  let rowY = tableTop + 70
  const ROW_H = 90
  const MAX_ROWS = Math.min(day.exercises.length, 9)

  for (let i = 0; i < MAX_ROWS; i++) {
    const ex = day.exercises[i]
    const isAlt = i % 2 === 0
    ctx.fillStyle = isAlt ? 'rgba(255,255,255,0.03)' : 'rgba(155,32,217,0.05)'
    drawRoundedRect(ctx, 60, rowY, W - 120, ROW_H, 10)
    ctx.fill()

    // Accent left bar
    ctx.fillStyle = 'rgba(155,32,217,0.6)'
    drawRoundedRect(ctx, 60, rowY, 5, ROW_H, 3)
    ctx.fill()

    ctx.font = 'bold 30px Inter, sans-serif'
    ctx.fillStyle = '#ffffff'
    const nameLines = wrapText(ctx, ex.exerciseName, 620)
    nameLines.slice(0, 2).forEach((line, li) => {
      ctx.fillText(line, 85, rowY + 35 + li * 32)
    })

    if (ex.notes) {
      ctx.font = '20px Inter, sans-serif'
      ctx.fillStyle = 'rgba(161,161,170,0.7)'
      ctx.fillText(ex.notes.slice(0, 40), 85, rowY + ROW_H - 16)
    }

    ctx.font = 'bold 34px Montserrat, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillStyle = '#c945f0'
    ctx.fillText(String(ex.sets), 830, rowY + 52)
    ctx.fillStyle = '#ffffff'
    ctx.fillText(ex.reps, 960, rowY + 52)
    ctx.textAlign = 'left'

    rowY += ROW_H + 8
  }

  if (day.exercises.length > MAX_ROWS) {
    ctx.font = '24px Inter, sans-serif'
    ctx.fillStyle = 'rgba(161,161,170,0.6)'
    ctx.fillText(`+ ${day.exercises.length - MAX_ROWS} exercícios...`, 80, rowY + 30)
  }

  // ── Footer ────────────────────────────────────────────
  ctx.fillStyle = 'rgba(255,255,255,0.03)'
  drawRoundedRect(ctx, 60, H - 180, W - 120, 110, 16)
  ctx.fill()

  ctx.font = 'italic bold 30px Montserrat, sans-serif'
  const footerGrad = ctx.createLinearGradient(100, 0, 500, 0)
  footerGrad.addColorStop(0, '#c945f0')
  footerGrad.addColorStop(1, '#9b20d9')
  ctx.fillStyle = footerGrad
  ctx.fillText('Seu corpo, sua melhor versão!', 100, H - 130)

  ctx.font = '26px Inter, sans-serif'
  ctx.fillStyle = 'rgba(161,161,170,0.7)'
  ctx.fillText(`Cliente: ${clientName}`, 100, H - 90)

  // Bottom brand bar
  const barGrad2 = ctx.createLinearGradient(0, 0, W, 0)
  barGrad2.addColorStop(0, 'rgba(155,32,217,0.8)')
  barGrad2.addColorStop(1, 'rgba(201,69,240,0.5)')
  ctx.fillStyle = barGrad2
  ctx.fillRect(0, H - 8, W, 8)

  return canvas.toDataURL('image/png')
}

export async function exportStories(plan: WorkoutPlan, clientName: string) {
  const days = plan.days ?? []
  if (days.length === 0) return

  for (let i = 0; i < days.length; i++) {
    const dataUrl = await drawSlide(days[i], plan, clientName, i, days.length)
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = `story_${i + 1}_${days[i].dayLabel.replace(/\s+/g, '_')}.png`
    a.click()
    // Small delay between downloads so browser handles them
    await new Promise((r) => setTimeout(r, 300))
  }
}
