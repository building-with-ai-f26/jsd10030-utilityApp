import * as React from 'react'
import { cn } from '@/lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  gloss?: boolean
}

export const PalmCard = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, gloss = true, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('palm-card', gloss && 'palm-card', className)}
      {...props}
    />
  )
)
PalmCard.displayName = 'PalmCard'

interface SectionTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  kicker?: string
}

export function SectionTitle({ kicker, className, children, ...props }: SectionTitleProps) {
  return (
    <div className="mb-3">
      {kicker && (
        <div className="palm-kicker text-[10px] font-semibold mb-0.5">
          {kicker}
        </div>
      )}
      <h2
        className={cn('text-xl font-semibold leading-tight tracking-tight', className)}
        {...props}
      >
        {children}
      </h2>
    </div>
  )
}

interface FieldProps {
  label: string
  error?: string
  hint?: string
  value: string
  onChange: (v: string) => void
  suffix?: string
  prefix?: string
  /** Optional emoji flag rendered before the prefix symbol (e.g. 🇺🇸 $). */
  flag?: string
  type?: 'text' | 'number' | 'date'
  placeholder?: string
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode']
}

export function Field({
  label,
  hint,
  error,
  value,
  onChange,
  suffix,
  prefix,
  flag,
  type = 'number',
  placeholder,
  inputMode = 'decimal',
}: FieldProps) {
  const showPrefix = !!(prefix || flag)
  const showSuffix = !!suffix
  return (
    <label className="block w-full max-w-full overflow-hidden">
      <div className="flex items-center justify-between mb-1.5 gap-2">
        <span className="text-sm font-medium text-foreground truncate">{label}</span>
        {hint && <span className="text-[11px] text-muted-foreground shrink-0">{hint}</span>}
      </div>
      {/*
        Flex layout (not absolute positioning) so the prefix and suffix take
        only the width they actually need. This avoids the alignment bugs you
        get with fixed pl-7 / pl-12 padding when currency symbols vary in
        width (e.g. $ vs KSh vs Mex$) or when flag emoji render wider on
        certain platforms (Android, Windows).
      */}
      <div className="palm-input flex items-stretch h-11 w-full min-w-0 overflow-hidden">
        {showPrefix && (
          <span
            className="flex items-center gap-1 pl-3 pr-1.5 text-sm font-medium text-muted-foreground shrink-0 border-r border-border/40"
            aria-hidden
          >
            {flag && <span className="text-base leading-none">{flag}</span>}
            {prefix && <span className="tabular-nums">{prefix}</span>}
          </span>
        )}
        <input
          aria-invalid={error ? true : undefined}
          type={type}
          inputMode={inputMode}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'flex-1 min-w-0 h-full bg-transparent border-0 outline-none px-3 py-2 text-base font-medium tabular-nums box-border',
            showSuffix && 'pr-1',
            type === 'date' && 'palm-input-date',
          )}
          style={{ width: '100%', lineHeight: '1.5rem' }}
        />
        {showSuffix && (
          <span
            className="flex items-center pr-3 pl-1.5 text-xs text-muted-foreground font-medium shrink-0 border-l border-border/40"
            aria-hidden
          >
            {suffix}
          </span>
        )}
      </div>
      {error && <span role="alert" data-result-invalid="" className="block text-sm mt-1">{error}</span>}
    </label>
  )
}

interface ResultRowProps {
  label: string
  value: string
  sub?: string
  highlight?: boolean
  /** When true, tapping the row copies `value` to the clipboard. */
  copyable?: boolean
  /** Toast callback when the value is copied. */
  onCopied?: () => void
}

export function ResultRow({ label, value, sub, highlight, copyable = true, onCopied }: ResultRowProps) {
  const [copied, setCopied] = React.useState(false)
  // Disable tap-to-copy for the first 700ms after mount. This prevents
  // the tap that opened the calculator from "bleeding through" to the
  // newly-rendered result row and triggering an unwanted copy. 700ms is
  // generous — covers the 250ms activation delay + browser tap-delay
  // (up to ~300ms on Android) + React render time.
  const [ready, setReady] = React.useState(false)
  React.useEffect(() => {
    const id = setTimeout(() => setReady(true), 700)
    return () => clearTimeout(id)
  }, [])

  async function handleCopy(e: React.MouseEvent) {
    if (!copyable || !ready) return
    // Don't copy if user is selecting text
    const sel = typeof window !== 'undefined' ? window.getSelection() : null
    if (sel && sel.toString().length > 0) return
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value)
      } else {
        // Legacy fallback
        const ta = document.createElement('textarea')
        ta.value = value
        ta.style.position = 'fixed'
        ta.style.left = '-9999px'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
      setCopied(true)
      onCopied?.()
      setTimeout(() => setCopied(false), 1400)
    } catch {
      /* ignore — clipboard may be blocked */
    }
  }

  return (
    <div
      data-result-label={label} data-result-value={value} data-result-note={sub}
      onClick={copyable && ready ? handleCopy : undefined}
      role={copyable && ready ? 'button' : undefined}
      tabIndex={copyable && ready ? 0 : undefined}
      onKeyDown={copyable && ready ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleCopy(e as unknown as React.MouseEvent) } } : undefined}
      title={copyable && ready ? 'Tap to copy' : undefined}
      className={cn(
        'flex items-baseline justify-between gap-3 py-2 border-b border-border/40 last:border-0',
        highlight && 'text-foreground',
        copyable && ready && 'cursor-pointer hover:bg-muted/40 -mx-1 px-1 rounded transition-colors',
      )}
    >
      <div className="min-w-0">
        <div className="text-sm font-medium text-muted-foreground">{label}</div>
        {sub && <div className="text-[11px] text-muted-foreground/70">{sub}</div>}
      </div>
      <div
        className={cn(
          'text-base font-semibold tabular-nums text-right shrink-0 flex items-center gap-1.5',
          highlight && 'text-[var(--palm-accent-bright)]',
          copied && 'text-[var(--palm-green)]',
        )}
      >
        {copied ? 'Copied' : value}
      </div>
    </div>
  )
}

interface DisplayProps {
  label: string
  value: string
  sub?: string
  /** When true, tapping copies `value` to the clipboard. Default: true. */
  copyable?: boolean
}

export function PalmDisplay({ label, value, sub, copyable = true }: DisplayProps) {
  const [copied, setCopied] = React.useState(false)
  // Disable tap-to-copy for the first 700ms after mount. This prevents
  // the tap that opened the calculator from "bleeding through" to the
  // newly-rendered display and triggering an unwanted copy.
  const [ready, setReady] = React.useState(false)
  React.useEffect(() => {
    const id = setTimeout(() => setReady(true), 700)
    return () => clearTimeout(id)
  }, [])

  async function handleCopy() {
    if (!copyable || !ready) return
    const sel = typeof window !== 'undefined' ? window.getSelection() : null
    if (sel && sel.toString().length > 0) return
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value)
      } else {
        const ta = document.createElement('textarea')
        ta.value = value
        ta.style.position = 'fixed'
        ta.style.left = '-9999px'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch {
      /* ignore */
    }
  }

  return (
    <div
      data-result-label={label} data-result-value={value} data-result-note={sub} data-result-primary=""
      onClick={copyable && ready ? handleCopy : undefined}
      role={copyable && ready ? 'button' : undefined}
      tabIndex={copyable && ready ? 0 : undefined}
      title={copyable && ready ? 'Tap to copy' : undefined}
      className={'palm-display p-4 mb-4 ' + (copyable && ready ? 'cursor-pointer hover:brightness-[1.02] transition' : '')}
    >
      <div className="palm-kicker text-[10px] font-semibold">
        {label}
      </div>
      <div className={'text-3xl font-semibold tabular-nums tracking-tight mt-1 ' + (copied ? 'text-[var(--palm-green)]' : 'text-foreground')}>
        {copied ? 'Copied!' : value}
      </div>
      {sub && <div className="text-xs text-muted-foreground mt-1">{sub}</div>}
    </div>
  )
}
