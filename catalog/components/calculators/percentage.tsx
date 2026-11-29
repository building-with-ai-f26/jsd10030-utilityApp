import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { formatNumber, n, percentChange, percentOf, whatPercent } from '@/lib/calc'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Percent } from 'lucide-react'

type Mode = 'of' | 'isWhat' | 'change'

const MODES: { id: Mode; label: string; title: string }[] = [
  { id: 'of', label: 'X% of Y', title: 'Find a percentage of a value' },
  { id: 'isWhat', label: 'X is what % of Y', title: 'Find what percentage X is of Y' },
  { id: 'change', label: '% change A → B', title: 'Percentage increase / decrease' },
]

const PCT_MODE_KEY = 'calc-pct-mode'
const PCT_MODES: Mode[] = ['of', 'isWhat', 'change']

export function PercentageCalc() {
  const [mode, setMode] = React.useState<Mode>(() => {
    if (typeof window === 'undefined') return 'of'
    try {
      const v = catalogSession.getItem(PCT_MODE_KEY) as Mode | null
      return v && PCT_MODES.includes(v) ? v : 'of'
    } catch { return 'of' }
  })
  React.useEffect(() => { try { catalogSession.setItem(PCT_MODE_KEY, mode) } catch {} }, [mode])
  const [a, setA] = React.useState('20')
  const [b, setB] = React.useState('250')
  // getPreferredCurrency is imported for parity with other calculators (no currency state here).
  void getPreferredCurrency

  const reset = () => {
    setMode('of')
    setA('20')
    setB('250')
  }

  const invalid = [a, b].some(value => !value.trim() || !Number.isFinite(Number(value)))
  const zeroDivisor = (mode === 'isWhat' && Number(b) === 0) || (mode === 'change' && Number(a) === 0)
  let result = 0
  let resultLabel = ''
  let sub = ''

  if (mode === 'of') {
    result = percentOf(n(a), n(b))
    resultLabel = 'Result'
    sub = `${a}% of ${b}`
  } else if (mode === 'isWhat') {
    result = whatPercent(n(a), n(b))
    resultLabel = 'Percentage'
    sub = `${a} is what % of ${b}`
  } else {
    result = percentChange(n(a), n(b))
    resultLabel = 'Percent Change'
    sub = `From ${a} to ${b}`
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Math">
        <span className="flex items-center gap-2">
          <Percent className="w-5 h-5 text-[var(--palm-accent)]" />
          Percentage Calculator
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Three modes: percentage of a value, value-as-percentage of another, and percent change.
      </p>

      <div className="grid grid-cols-1 gap-1.5 mb-4">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={
              'palm-btn-ghost palm-pressable text-sm py-2 px-3 text-left ' +
              (mode === m.id ? 'ring-2 ring-[var(--palm-accent)]' : '')
            }
          >
            <div className="font-medium">{m.label}</div>
            <div className="text-[11px] text-muted-foreground">{m.title}</div>
          </button>
        ))}
      </div>

      <div className="space-y-3">
        <Field
          label={mode === 'change' ? 'From (A)' : mode === 'isWhat' ? 'Part (X)' : 'Percentage (X%)'}
          value={a}
          onChange={setA}
          suffix={mode === 'of' ? '%' : undefined}
        />
        <Field
          label={mode === 'change' ? 'To (B)' : 'Whole (Y)'}
          value={b}
          onChange={setB}
        />
      </div>

      {invalid || zeroDivisor ? <p role="status" className="mt-5">{invalid ? "Enter two numbers." : "This percentage is undefined because its starting or whole value is zero."}</p> : <div className="mt-5">
        <PalmDisplay
          label={resultLabel}
          value={mode === 'of' || mode === 'change' ? formatNumber(result, 2) : `${formatNumber(result, 2)}%`}
          sub={sub}
        />
        <div className="px-1">
          {mode === 'of' && (
            <>
              <ResultRow label="Base" value={formatNumber(n(b), 2)} />
              <ResultRow label="Percent" value={`${formatNumber(n(a), 2)}%`} />
              <ResultRow label="Result" value={formatNumber(result, 2)} highlight />
            </>
          )}
          {mode === 'isWhat' && (
            <>
              <ResultRow label="Part" value={formatNumber(n(a), 2)} />
              <ResultRow label="Whole" value={formatNumber(n(b), 2)} />
              <ResultRow label="Ratio" value={`${formatNumber(result, 2)}%`} highlight />
            </>
          )}
          {mode === 'change' && (
            <>
              <ResultRow label="Original" value={formatNumber(n(a), 2)} />
              <ResultRow label="New" value={formatNumber(n(b), 2)} />
              <ResultRow
                label="Direction"
                value={result >= 0 ? 'Increase' : 'Decrease'}
                highlight
              />
              <ResultRow label="Change" value={`${formatNumber(result, 2)}%`} highlight />
            </>
          )}
        </div>
      </div>}
    </PalmCard>
  )
}
