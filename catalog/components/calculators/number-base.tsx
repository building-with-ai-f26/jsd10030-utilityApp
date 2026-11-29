import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { convertBase } from '@/lib/number-base.js'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Hash } from 'lucide-react'

type Base = 'bin' | 'oct' | 'dec' | 'hex'

const BASES: { id: Base; label: string; radix: number }[] = [
  { id: 'bin', label: 'BIN', radix: 2 },
  { id: 'oct', label: 'OCT', radix: 8 },
  { id: 'dec', label: 'DEC', radix: 10 },
  { id: 'hex', label: 'HEX', radix: 16 },
]

const NUMBASE_FROM_KEY = 'calc-numbase-from'
const NUMBASE_VALUES: Base[] = ['bin', 'oct', 'dec', 'hex']

export function NumberBaseCalc() {
  // getPreferredCurrency is imported for parity with other calculators (no currency state here).
  void getPreferredCurrency
  const [value, setValue] = React.useState('255')
  const [fromBase, setFromBase] = React.useState<Base>(() => {
    if (typeof window === 'undefined') return 'dec'
    try {
      const v = catalogSession.getItem(NUMBASE_FROM_KEY) as Base | null
      return v && NUMBASE_VALUES.includes(v) ? v : 'dec'
    } catch { return 'dec' }
  })
  React.useEffect(() => { try { catalogSession.setItem(NUMBASE_FROM_KEY, fromBase) } catch {} }, [fromBase])

  const reset = () => {
    setValue('255')
    setFromBase('dec')
  }

  const decValue = convertBase(value, fromBase, 'dec')

  const conv = (to: Base) => convertBase(value, fromBase, to)

  const applyAsInput = (to: Base) => {
    const newVal = convertBase(value, fromBase, to)
    if (newVal === null) return
    setValue(newVal)
    setFromBase(to)
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Convert">
        <span className="flex items-center gap-2">
          <Hash className="w-5 h-5 text-[var(--palm-accent)]" />
          Number Base
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Convert between binary, octal, decimal, and hexadecimal. Tap “Use” on any row to feed it back as the input.
      </p>

      <div className="space-y-3">
        <div>
          <div className="text-sm font-medium mb-1.5">Input Base</div>
          <div className="grid grid-cols-4 gap-1">
            {BASES.map((b) => (
              <button
                key={b.id}
                onClick={() => setFromBase(b.id)}
                className={
                  'palm-btn-ghost palm-pressable text-xs py-1.5 font-semibold ' +
                  (fromBase === b.id ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <Field
          label={`Value (base ${fromBase})`}
          type="text"
          value={value}
          onChange={setValue}
          inputMode={fromBase === 'hex' ? 'text' : 'numeric'}
          placeholder="0"
        />
      </div>

      {decValue === null ? <p role="status" className="mt-5">Enter a valid {fromBase.toUpperCase()} integer.</p> : <div className="mt-5">
        <PalmDisplay
          label="Decimal Value"
          value={decValue}
          sub={fromBase.toUpperCase() + " to decimal"}
        />
        <div className="px-1">
          {BASES.map((b) => (
            <div
              key={b.id}
              className="flex items-baseline justify-between gap-3 py-2 border-b border-border/40 last:border-0"
            >
              <div>
                <div className="text-sm font-medium text-muted-foreground">{b.label}</div>
                <div className="text-base font-semibold tabular-nums text-foreground break-all">
                  {conv(b.id)}
                </div>
              </div>
              <button
                onClick={() => applyAsInput(b.id)}
                disabled={b.id === fromBase}
                className="palm-btn-ghost palm-pressable text-[11px] px-2.5 py-1 disabled:opacity-40"
                title="Use this as the new input"
              >
                Use
              </button>
            </div>
          ))}
        </div>
        <div className="px-1">
          <ResultRow
            label="Base"
            value={`${fromBase} (radix ${BASES.find((b) => b.id === fromBase)?.radix})`}
          />
          <ResultRow label="Decimal Value" value={decValue} highlight />
        </div>
      </div>}
    </PalmCard>
  )
}
