/**
 * One-page PDF export for long-form calculators.
 *
 * Uses jsPDF with an embedded subset of DejaVu Sans so the exported document
 * visually matches the in-app webOS / Palm Pre 3 aesthetic.
 *
 * Layout (single A4 portrait page):
 *   ┌───────────────────────────────────────┐
 *   │ [webOS dot] UTILITY SUITE   ·  v3.4   │  ← header strip
 *   │ ───────────────────────────────────   │
 *   │ <Calculator Title>                     │
 *   │ Sub-line / kicker                      │
 *   │ ───────────────────────────────────   │
 *   │ Inputs                                 │
 *   │   Label 1 ........................ V1 │
 *   │   Label 2 ........................ V2 │
 *   │ ───────────────────────────────────   │
 *   │ Result                                 │
 *   │   Big value                            │
 *   │   Sub line                             │
 *   │ ───────────────────────────────────   │
 *   │ Breakdown                              │
 *   │   Row ........... Value                │
 *   │   Row ........... Value                │
 *   │ ───────────────────────────────────   │
 *   │ Schedule (compact, multi-column)      │  ← optional, only for amortizing loans
 *   │   M  P    I    Bal | M  P    I    Bal │
 *   │   ...                                 │
 *   │ ───────────────────────────────────   │
 *   │ Generated <date> · Utility Suite       │  ← footer
 *   └───────────────────────────────────────┘
 *
 * The page is sized so all of the above fits on a single A4 sheet
 * (and looks reasonable on Letter too — top margin is generous).
 */

import { jsPDF } from 'jspdf'
import exportFontUrl from '../assets/catalog-export.ttf?inline'

export interface PdfInputRow { label: string; value: string }
export interface PdfResultRow { label: string; value: string; sub?: string; highlight?: boolean }
export interface PdfScheduleRow {
  /** 1-indexed month number, or year number, etc. */
  period: number
  /** Period label, e.g. "Jan 2025" or "M 1" */
  periodLabel?: string
  principal: string
  interest: string
  balance: string
}

export interface PdfExportOptions {
  /** Calculator title, e.g. "EMI Calculator" */
  title: string
  /** Small kicker above the title, e.g. "Loan" or "Investment" */
  kicker?: string
  /** One-line description shown under the title */
  description?: string
  /** Big primary result, e.g. "Monthly EMI" / "$1,234.56" */
  resultLabel?: string
  resultValue?: string
  resultSub?: string
  /** Input rows */
  inputs: PdfInputRow[]
  /** Result breakdown rows (label/value pairs) */
  breakdown?: PdfResultRow[]
  /** Optional amortization / installment schedule (rendered compactly) */
  schedule?: PdfScheduleRow[]
  /** Optional schedule header label */
  scheduleTitle?: string
  /** Currency symbol prefix (used in column headers if relevant) */
  currencySymbol?: string
  /** Filename without extension. Defaults to title + ISO date. */
  filename?: string
  /** Theme: dark or light. Defaults to light (better print compatibility). */
  theme?: 'dark' | 'light'
}

// ────────────────────────────────────────────────────────────────────────────
// Color palette — mirrors the webOS dark theme so the PDF looks like
// a printout of the actual app.
// ────────────────────────────────────────────────────────────────────────────

const COLORS = {
  light: {
    bg: '#ffffff',
    card: '#fbfcfd',
    fg: '#1f242b',
    muted: '#5a6371',
    accent: '#2a6cff',    // vivid webOS blue (light-mode adjusted)
    accentBright: '#1e5bff',
    accentSoft: '#e8efff',
    border: '#e2e6ec',
    orange: '#d97706',
    green: '#0a8a4f',
    interest: '#dc2626',
  },
  dark: {
    bg: '#1a1d24',
    card: '#222831',
    fg: '#f1f3f5',
    muted: '#a8b3c4',
    accent: '#2aa8e0',
    accentBright: '#3ec1f5',
    accentSoft: '#1a2e3d',
    border: '#2c3441',
    orange: '#f59e0b',
    green: '#22c55e',
    interest: '#f87171',
  },
}

// ────────────────────────────────────────────────────────────────────────────
// Public API
// ────────────────────────────────────────────────────────────────────────────

export async function exportCalcToPdf(opts: PdfExportOptions): Promise<void> {
  const theme = opts.theme ?? 'light'
  const C = COLORS[theme]

  const doc = new jsPDF({ unit: 'pt', format: 'a4', compress: true })

  doc.addFileToVFS('catalog-export.ttf', exportFontUrl.split(',')[1])
  doc.addFont('catalog-export.ttf', 'Catalog', 'normal')
  doc.setFont('Catalog', 'normal')

  // ── Page background (filled rectangle covering the whole page) ────────
  const pageW = doc.internal.pageSize.getWidth()   // 595.28 for A4
  const pageH = doc.internal.pageSize.getHeight()  // 841.89 for A4
  doc.setFillColor(C.bg)
  doc.rect(0, 0, pageW, pageH, 'F')

  // ── Header strip with webOS dot + app name + version ───────────────────
  const margin = 36
  const contentW = pageW - margin * 2
  let y = 40

  // WebOS-style blue dot
  doc.setFillColor(C.accent)
  doc.circle(margin + 3, y - 3, 3, 'F')

  doc.setTextColor(C.fg)
  doc.setFontSize(10)
  doc.setFont('Catalog', 'normal')
  doc.text('UTILITY SUITE', margin + 14, y)
  doc.setTextColor(C.muted)
  doc.setFontSize(8)
  const versionStr = 'Utility catalog'
  doc.text(versionStr, pageW - margin - doc.getTextWidth(versionStr), y)

  // Header divider
  doc.setDrawColor(C.border)
  doc.setLineWidth(0.6)
  doc.line(margin, y + 8, pageW - margin, y + 8)

  y += 28

  // ── Kicker (small uppercase label above the title) ─────────────────────
  if (opts.kicker) {
    doc.setTextColor(C.accent)
    doc.setFontSize(8)
    doc.text(opts.kicker.toUpperCase(), margin, y)
    y += 12
  }

  // ── Title ──────────────────────────────────────────────────────────────
  doc.setTextColor(C.fg)
  doc.setFontSize(20)
  doc.text(opts.title, margin, y + 4)
  y += 22

  // ── Description ────────────────────────────────────────────────────────
  if (opts.description) {
    doc.setTextColor(C.muted)
    doc.setFontSize(9)
    // wrap description
    const descLines = doc.splitTextToSize(opts.description, contentW) as string[]
    doc.text(descLines, margin, y + 4)
    y += descLines.length * 11 + 4
  }

  y += 6
  doc.setDrawColor(C.border)
  doc.setLineWidth(0.4)
  doc.line(margin, y, pageW - margin, y)
  y += 14

  // ── Inputs section ──────────────────────────────────────────────────────
  doc.setTextColor(C.accent)
  doc.setFontSize(8)
  doc.text('INPUTS', margin, y)
  y += 12

  doc.setFontSize(10)
  for (const row of opts.inputs) {
    doc.setTextColor(C.muted)
    doc.text(row.label, margin, y)
    doc.setTextColor(C.fg)
    const valStr = row.value
    doc.text(valStr, pageW - margin - doc.getTextWidth(valStr), y)
    y += 13
  }

  y += 8
  doc.setDrawColor(C.border)
  doc.setLineWidth(0.4)
  doc.line(margin, y, pageW - margin, y)
  y += 14

  // ── Big result panel ───────────────────────────────────────────────────
  if (opts.resultValue) {
    // Soft tinted background panel
    const panelH = 56
    doc.setFillColor(C.accentSoft)
    doc.roundedRect(margin, y - 4, contentW, panelH, 6, 6, 'F')
    doc.setDrawColor(C.accent)
    doc.setLineWidth(0.6)
    doc.roundedRect(margin, y - 4, contentW, panelH, 6, 6, 'S')

    if (opts.resultLabel) {
      doc.setTextColor(C.accent)
      doc.setFontSize(8)
      doc.text(opts.resultLabel.toUpperCase(), margin + 12, y + 12)
    }
    doc.setTextColor(C.fg)
    doc.setFontSize(20)
    doc.text(opts.resultValue, margin + 12, y + 34)

    if (opts.resultSub) {
      doc.setTextColor(C.muted)
      doc.setFontSize(8)
      doc.text(opts.resultSub, pageW - margin - 12 - doc.getTextWidth(opts.resultSub), y + 34)
    }

    y += panelH + 8
    doc.setDrawColor(C.border)
    doc.setLineWidth(0.4)
    doc.line(margin, y, pageW - margin, y)
    y += 14
  }

  // ── Breakdown ──────────────────────────────────────────────────────────
  if (opts.breakdown && opts.breakdown.length > 0) {
    doc.setTextColor(C.accent)
    doc.setFontSize(8)
    doc.text('BREAKDOWN', margin, y)
    y += 12

    doc.setFontSize(10)
    for (const row of opts.breakdown) {
      doc.setTextColor(C.muted)
      doc.text(row.label, margin, y)
      if (row.sub) {
        doc.setFontSize(7)
        const subY = y + 9
        doc.setTextColor(C.muted)
        doc.text(row.sub, margin, subY)
        doc.setFontSize(10)
      }
      doc.setTextColor(row.highlight ? C.accentBright : C.fg)
      const valStr = row.value
      const valY = row.sub ? y : y
      doc.text(valStr, pageW - margin - doc.getTextWidth(valStr), valY)
      y += row.sub ? 22 : 14
    }

    y += 6
    doc.setDrawColor(C.border)
    doc.setLineWidth(0.4)
    doc.line(margin, y, pageW - margin, y)
    y += 14
  }

  // ── Schedule (compact multi-column) ────────────────────────────────────
  if (opts.schedule && opts.schedule.length > 0) {
    const schedTitle = opts.scheduleTitle ?? 'INSTALLMENT SCHEDULE'
    doc.setTextColor(C.accent)
    doc.setFontSize(8)
    doc.text(schedTitle, margin, y)
    y += 12

    // Render in two column-blocks to fit long schedules on one page.
    // Each block has 4 sub-columns: Period / Principal / Interest / Balance
    const rows = opts.schedule
    const totalRows = rows.length
    // Aim for max ~36 rows per column block, 2 blocks side by side → up to 72 rows visible.
    const rowsPerBlock = Math.min(36, Math.ceil(totalRows / 2))
    const blocks = Math.ceil(totalRows / rowsPerBlock)
    const blockWidth = contentW / blocks

    // Header row
    doc.setFontSize(7)
    doc.setTextColor(C.muted)

    for (let b = 0; b < blocks; b++) {
      const bx = margin + b * blockWidth
      const subCols = ['Pd', 'Principal', 'Interest', 'Balance']
      const colWidths = [blockWidth * 0.13, blockWidth * 0.30, blockWidth * 0.27, blockWidth * 0.30]
      let cx = bx
      for (let i = 0; i < subCols.length; i++) {
        const align = i === 0 ? 'left' : 'right'
        if (align === 'left') {
          doc.text(subCols[i], cx, y)
        } else {
          doc.text(subCols[i], cx + colWidths[i] - doc.getTextWidth(subCols[i]), y)
        }
        cx += colWidths[i]
      }
    }

    y += 9
    doc.setDrawColor(C.border)
    doc.setLineWidth(0.3)
    doc.line(margin, y, pageW - margin, y)
    y += 8

    doc.setFontSize(7)
    const rowH = 9.5

    for (let b = 0; b < blocks; b++) {
      const bx = margin + b * blockWidth
      const start = b * rowsPerBlock
      const end = Math.min(start + rowsPerBlock, totalRows)
      const colWidths = [blockWidth * 0.13, blockWidth * 0.30, blockWidth * 0.27, blockWidth * 0.30]
      let ry = y
      for (let r = start; r < end; r++) {
        const row = rows[r]
        const periodLabel = row.periodLabel ?? String(row.period)
        let cx = bx
        // Period
        doc.setTextColor(C.muted)
        doc.text(periodLabel, cx, ry)
        cx += colWidths[0]
        // Principal
        doc.setTextColor(C.fg)
        doc.text(row.principal, cx + colWidths[1] - doc.getTextWidth(row.principal), ry)
        cx += colWidths[1]
        // Interest
        doc.setTextColor(C.interest)
        doc.text(row.interest, cx + colWidths[2] - doc.getTextWidth(row.interest), ry)
        cx += colWidths[2]
        // Balance
        doc.setTextColor(C.fg)
        doc.text(row.balance, cx + colWidths[3] - doc.getTextWidth(row.balance), ry)
        ry += rowH
      }
    }

    // Advance y by the tallest block height
    y += Math.min(rowsPerBlock, totalRows) * rowH + 6
    doc.setDrawColor(C.border)
    doc.setLineWidth(0.4)
    doc.line(margin, y, pageW - margin, y)
    y += 14
  }

  // ── Footer ─────────────────────────────────────────────────────────────
  const footerY = pageH - 24
  doc.setDrawColor(C.border)
  doc.setLineWidth(0.4)
  doc.line(margin, footerY - 8, pageW - margin, footerY - 8)
  doc.setTextColor(C.muted)
  doc.setFontSize(8)
  const dt = new Date()
  const dateStr = `Generated ${dt.toLocaleDateString()} ${dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
  doc.text(dateStr, margin, footerY)
  const footerStr = 'Utility Suite · Palm Pre 3 Toolkit'
  doc.text(footerStr, pageW - margin - doc.getTextWidth(footerStr), footerY)

  // ── Save ──────────────────────────────────────────────────────────────
  const filename = (opts.filename ?? `${opts.title}-${dt.toISOString().slice(0, 10)}`)
    .replace(/[^a-zA-Z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()
  doc.save(`${filename}.pdf`)
}

// ────────────────────────────────────────────────────────────────────────────
// CSV export (used by the same calculators for spreadsheet workflows)
// ────────────────────────────────────────────────────────────────────────────

export interface CsvExportOptions {
  title: string
  inputs?: PdfInputRow[]
  breakdown?: PdfResultRow[]
  schedule?: PdfScheduleRow[]
  scheduleColumns?: { period: string; principal: string; interest: string; balance: string }
  filename?: string
}

export function exportCalcToCsv(opts: CsvExportOptions): void {
  const lines: string[] = []
  const esc = (s: string) => `"${String(s).replace(/"/g, '""')}"`

  lines.push(esc(opts.title))
  lines.push('')

  if (opts.inputs && opts.inputs.length) {
    lines.push(esc('Inputs'))
    lines.push([esc('Field'), esc('Value')].join(','))
    for (const r of opts.inputs) lines.push([esc(r.label), esc(r.value)].join(','))
    lines.push('')
  }

  if (opts.breakdown && opts.breakdown.length) {
    lines.push(esc('Breakdown'))
    lines.push([esc('Label'), esc('Value'), esc('Note')].join(','))
    for (const r of opts.breakdown) lines.push([esc(r.label), esc(r.value), esc(r.sub ?? '')].join(','))
    lines.push('')
  }

  if (opts.schedule && opts.schedule.length) {
    const cols = opts.scheduleColumns ?? { period: 'Period', principal: 'Principal', interest: 'Interest', balance: 'Balance' }
    lines.push(esc('Schedule'))
    lines.push([esc(cols.period), esc(cols.principal), esc(cols.interest), esc(cols.balance)].join(','))
    for (const r of opts.schedule) {
      lines.push([
        esc(r.periodLabel ?? String(r.period)),
        esc(r.principal),
        esc(r.interest),
        esc(r.balance),
      ].join(','))
    }
    lines.push('')
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  const dt = new Date()
  const filename = (opts.filename ?? `${opts.title}-${dt.toISOString().slice(0, 10)}`)
    .replace(/[^a-zA-Z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()
  a.download = `${filename}.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
