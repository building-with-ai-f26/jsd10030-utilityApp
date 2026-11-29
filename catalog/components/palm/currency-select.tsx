import * as React from 'react'
import { CURRENCY_MAP } from '@/lib/currencies'
import { setPreferredCurrency } from '@/lib/preferred-currency'
import { haptic } from '@/lib/haptic'
import { ChevronDown } from 'lucide-react'
import { CurrencyPickerHost } from './currency-picker-sheet'

interface CurrencySelectProps {
  value: string
  onChange: (code: string) => void
  label?: string
  className?: string
  /** Whether to include cryptocurrencies in the picker (default: false). */
  includeCrypto?: boolean
}

/**
 * Visual currency picker — opens a searchable bottom sheet with flag,
 * ISO code, full name, and symbol for every supported currency.
 *
 * The sheet is centered vertically (not pinned to the bottom) so it
 * stays visible when the mobile keyboard opens, and uses a fully opaque
 * backdrop so calculator results behind don't bleed through.
 */
export function CurrencySelect({
  value,
  onChange,
  label = 'Currency',
  className,
  includeCrypto = false,
}: CurrencySelectProps) {
  const [open, setOpen] = React.useState(false)

  const selected = CURRENCY_MAP[value]
  const selectedFlag = selected?.flag ?? '🌐'
  const selectedCode = value
  const selectedSymbol = selected?.short ?? '$'

  function handleChange(code: string) {
    haptic('select')
    setPreferredCurrency(code)
    onChange(code)
  }

  return (
    <div className={'block ' + (className ?? '')}>
      <div className="text-sm font-medium mb-1.5">{label}</div>
      <button
        type="button"
        onClick={() => { haptic('tap'); setOpen(true) }}
        className="palm-input w-full h-11 px-3 py-2 flex items-center justify-between text-base font-medium"
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <span className="text-xl leading-none shrink-0" aria-hidden>{selectedFlag}</span>
          <span className="shrink-0">{selectedCode}</span>
          <span className="text-muted-foreground text-sm truncate">{selected?.name ?? 'Unknown'}</span>
        </span>
        <span className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-muted-foreground border border-border rounded px-1.5 py-0.5 tabular-nums">{selectedSymbol}</span>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </span>
      </button>

      <CurrencyPickerHost
        open={open}
        onClose={() => setOpen(false)}
        value={value}
        onChange={handleChange}
        includeCrypto={includeCrypto}
        title={includeCrypto ? 'Select Currency or Crypto' : 'Select Currency'}
      />
    </div>
  )
}
