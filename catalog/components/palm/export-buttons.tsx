import * as React from 'react'
import { FileDown, Loader2, Sheet } from 'lucide-react'
import type { PdfExportOptions, CsvExportOptions } from '@/lib/export-pdf'
import { haptic } from '@/lib/haptic'

interface ExportButtonsProps {
  /** PDF export spec (omit to hide PDF button) */
  pdf?: Omit<PdfExportOptions, 'filename'> & { filename?: string }
  /** CSV export spec (omit to hide CSV button) */
  csv?: Omit<CsvExportOptions, 'filename'> & { filename?: string }
  /** Compact layout — buttons appear as small icons only */
  compact?: boolean
  className?: string
}

/**
 * "Export PDF" / "Export CSV" buttons used by long-form calculators.
 *
 * Renders a small pill button pair that triggers client-side PDF/CSV generation.
 * The PDF is generated on-device with the embedded Coconut font, so the
 * document matches the app's webOS / Palm Pre 3 aesthetic.
 */
export function ExportButtons({ pdf, csv, compact = true, className = '' }: ExportButtonsProps) {
  const [busy, setBusy] = React.useState<'pdf' | 'csv' | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  async function handlePdf() {
    if (!pdf) return
    setError(null)
    setBusy('pdf')
    try {
      haptic('tap')
      const { exportCalcToPdf } = await import('@/lib/export-pdf')
      await exportCalcToPdf({ ...pdf, filename: pdf.filename })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed')
      haptic('error')
    } finally {
      setBusy(null)
    }
  }

  async function handleCsv() {
    if (!csv) return
    setError(null)
    setBusy('csv')
    try {
      haptic('tap')
      const { exportCalcToCsv } = await import('@/lib/export-pdf')
      exportCalcToCsv({ ...csv, filename: csv.filename })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed')
      haptic('error')
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className={'flex items-center gap-1.5 ' + className}>
      {pdf && (
        <button
          onClick={handlePdf}
          disabled={busy !== null}
          aria-label="Export as PDF"
          title="Download as PDF"
          className="palm-btn-ghost palm-pressable h-7 px-2 flex items-center justify-center gap-1 text-[11px] font-medium disabled:opacity-50"
        >
          {busy === 'pdf' ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <FileDown className="w-3.5 h-3.5" />
          )}
          {!compact && <span>PDF</span>}
        </button>
      )}
      {csv && (
        <button
          onClick={handleCsv}
          disabled={busy !== null}
          aria-label="Export as CSV"
          title="Download as CSV"
          className="palm-btn-ghost palm-pressable h-7 px-2 flex items-center justify-center gap-1 text-[11px] font-medium disabled:opacity-50"
        >
          {busy === 'csv' ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Sheet className="w-3.5 h-3.5" />
          )}
          {!compact && <span>CSV</span>}
        </button>
      )}
      {error && (
        <span className="text-[10px] text-[var(--palm-red)] ml-1" role="alert">{error}</span>
      )}
    </div>
  )
}
