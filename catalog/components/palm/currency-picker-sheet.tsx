import * as React from 'react'
import { createPortal } from 'react-dom'
import { CURRENCIES, CRYPTOS, type Currency } from '@/lib/currencies'
import { haptic } from '@/lib/haptic'
import { Search, Check, X } from 'lucide-react'

interface CurrencyPickerSheetProps {
  /** Currently selected currency code. */
  value: string
  /** Called when user picks a currency. */
  onChange: (code: string) => void
  /** Whether to include cryptocurrencies in the list. */
  includeCrypto?: boolean
  /** Title shown at the top of the sheet. */
  title?: string
  /** Whether closing the sheet should also persist the choice as the global
   *  preferred currency. Default: false (only the converter persists). */
  persistAsPreferred?: boolean
  /** Optional callback after the user picks (e.g. setPreferredCurrency). */
  onSelect?: (code: string) => void
}

/**
 * Shared bottom-sheet currency picker used by both the per-calculator
 * `CurrencySelect` and the Currency Converter's From/To pickers.
 *
 * Mobile-friendly design:
 *  - Fully opaque backdrop (calculator results behind don't bleed through).
 *  - Centers vertically (not pinned to bottom) so it stays visible when the
 *    on-screen keyboard opens.
 *  - Uses `dvh` (dynamic viewport height) units so the sheet shrinks to fit
 *    the visible area when the keyboard takes up the bottom 40% of screen.
 *  - Fixed header (search bar always visible) + scrollable list.
 *  - The list has a min-height so typing 2-3 search letters doesn't shrink
 *    the sheet down to nothing.
 */
export function CurrencyPickerSheet({
  value,
  onChange,
  includeCrypto = false,
  title = 'Select Currency',
  persistAsPreferred = false,
  onSelect,
}: CurrencyPickerSheetProps) {
  const [query, setQuery] = React.useState('')
  const inputRef = React.useRef<HTMLInputElement>(null)

  const list = React.useMemo(() => {
    const all: Currency[] = includeCrypto ? [...CURRENCIES, ...CRYPTOS] : CURRENCIES
    if (!query.trim()) return all
    const q = query.trim().toLowerCase()
    return all.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q),
    )
  }, [includeCrypto, query])

  // Focus the search input shortly after mount.
  React.useEffect(() => {
    const id = setTimeout(() => {
      // Use 'preventScroll' so focusing the input doesn't trigger a scroll
      // that would push the sheet off-screen on mobile.
      inputRef.current?.focus({ preventScroll: true })
    }, 100)
    return () => clearTimeout(id)
  }, [])

  function selectCode(code: string) {
    haptic('select')
    onChange(code)
    onSelect?.(code)
  }

  return (
    <>
      {/* Fully opaque backdrop — must cover the ENTIRE viewport so calculator
       * results behind are completely hidden. Use solid black at 100% opacity
       * (NOT a Tailwind /85 alpha) so nothing shows through. The backdrop
       * z-index (99998) must be higher than any card content (which has
       * z-index: 1 from .palm-card > *). */}
      <div
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.96)',
          backdropFilter: 'blur(4px)',
          zIndex: 99998,
          pointerEvents: 'auto',
        }}
        aria-hidden
      />

      {/* Centered sheet — stays visible when keyboard opens.
       * zIndex must be HIGHER than the backdrop. */}
      <div
        className="relative w-full max-w-md flex flex-col bg-card border border-border rounded-2xl shadow-2xl palm-page-enter overflow-hidden"
        style={{
          position: 'relative',
          zIndex: 99999,
          maxHeight: 'min(85dvh, 640px)',
          minHeight: 'min(60dvh, 360px)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header — fixed, always visible */}
        <div className="p-4 pb-3 border-b border-border/60 shrink-0">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">{title}</div>
            <button
              onClick={() => { haptic('tap'); onChange(value); /* close */ }}
              aria-label="Close"
              className="palm-btn-ghost h-7 w-7 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="palm-search flex items-center gap-2 px-3 py-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by code, name, or symbol…"
              className="bg-transparent outline-none flex-1 text-sm font-medium placeholder:text-muted-foreground/70 min-w-0"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
            />
            {query && (
              <button
                onClick={() => { haptic('tap'); setQuery('') }}
                className="text-muted-foreground text-xs hover:text-foreground shrink-0"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* List — scrollable, fills remaining space */}
        <div className="overflow-y-auto overscroll-contain px-2 py-2 flex-1 min-h-0">
          {list.map((c) => {
            const active = c.code === value
            return (
              <button
                key={c.code}
                onClick={() => selectCode(c.code)}
                className={
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ' +
                  (active ? 'bg-[color-mix(in_oklch,var(--palm-accent)_14%,transparent)]' : 'hover:bg-muted/40 active:bg-muted/60')
                }
              >
                <span className="text-xl leading-none w-7 text-center shrink-0" aria-hidden>{c.flag}</span>
                <span className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">{c.code}</span>
                    <span className="text-[11px] text-muted-foreground border border-border/60 rounded px-1 py-0 tabular-nums">{c.short}</span>
                  </div>
                  <div className="text-[11px] text-muted-foreground truncate">{c.name}</div>
                </span>
                {active && <Check className="w-4 h-4 text-[var(--palm-accent-bright)] shrink-0" />}
              </button>
            )
          })}
          {list.length === 0 && (
            <div className="text-center py-10 text-muted-foreground text-sm">
              No matches for &ldquo;{query}&rdquo;
            </div>
          )}
        </div>

        {/* Footer hint — fixed */}
        <div className="p-3 border-t border-border/60 text-[10px] uppercase tracking-wide text-muted-foreground text-center shrink-0">
          {list.length} {includeCrypto ? 'currencies + cryptos' : 'currencies'} available
        </div>
      </div>
    </>
  )
}

/**
 * Container that hosts the bottom-sheet. Handles the open/close state,
 * body scroll lock, escape key, and centers the sheet vertically so it
 * stays visible when the mobile keyboard opens.
 *
 * Caller passes `open`, `onClose`, and the picker props.
 */
export interface CurrencyPickerHostProps extends CurrencyPickerSheetProps {
  open: boolean
  onClose: () => void
}

export function CurrencyPickerHost({ open, onClose, ...pickerProps }: CurrencyPickerHostProps) {
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => { setMounted(true) }, [])

  React.useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  // Wrap onChange so that closing also fires when user picks something.
  function handleChange(code: string) {
    pickerProps.onChange(code)
    onClose()
  }

  if (!open || !mounted) return null

  // Render via portal to ESCAPE the parent stacking context.
  // The picker trigger button lives inside a .palm-card which creates its own
  // stacking context (due to the palm-page-enter animation's transform).
  // If we render the backdrop inside the card, it can't cover the card.
  // Portal to document.body so the backdrop is at the root stacking context.
  return createPortal(
    <div
      className="fixed inset-0 flex items-center justify-center p-3"
      style={{ zIndex: 99997 }}
      onClick={onClose}
    >
      <CurrencyPickerSheet {...pickerProps} onChange={handleChange} />
    </div>,
    document.body,
  )
}
