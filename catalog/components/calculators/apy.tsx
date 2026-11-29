import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { apy } from '@/lib/extra'
import { formatNumber, n } from '@/lib/calc'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Zap } from 'lucide-react'

const FREQ = [
  { label: 'Yearly', value: '1' },
  { label: 'Half', value: '2' },
  { label: 'Quarter', value: '4' },
  { label: 'Monthly', value: '12' },
  { label: 'Daily', value: '365' },
  { label: 'Continuous', value: 'continuous' },
]

const APY_FREQ_KEY = 'calc-apy-freq'
const APY_FREQ_VALUES = FREQ.map((f) => f.value)

export function ApyCalc() {
  const [apr, setApr] = React.useState('12')
  const [freq, setFreq] = React.useState(() => {
    if (typeof window === 'undefined') return '12'
    try {
      const v = catalogSession.getItem(APY_FREQ_KEY)
      return v && APY_FREQ_VALUES.includes(v) ? v : '12'
    } catch { return '12' }
  })
  React.useEffect(() => { try { catalogSession.setItem(APY_FREQ_KEY, freq) } catch {} }, [freq])
  // getPreferredCurrency is imported for parity with other calculators (no currency state here).
  void getPreferredCurrency

  const reset = () => {
    setApr('12')
    setFreq('12')
  }

  const freqNum = freq === 'continuous' ? Infinity : n(freq)
  const apyValue =
    freq === 'continuous'
      ? (Math.exp(n(apr) / 100) - 1) * 100
      : apy(n(apr), freqNum)
  const delta = apyValue - n(apr)
  const freqLabel = FREQ.find((f) => f.value === freq)?.label ?? ''

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-[var(--palm-accent)]" />
          APY
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Convert an Annual Percentage Rate (APR) to the true Annual Percentage Yield (APY) accounting for compounding.
      </p>

      <div className="space-y-3">
        <Field label="Annual Rate (APR)" suffix="%" value={apr} onChange={setApr} />

        <label className="block">
          <div className="text-sm font-medium mb-1.5">Compounding Frequency</div>
          <div className="grid grid-cols-6 gap-1">
            {FREQ.map((f) => (
              <button
                key={f.value}
                onClick={() => setFreq(f.value)}
                className={
                  'palm-btn-ghost palm-pressable text-[11px] py-1.5 px-1 text-center ' +
                  (freq === f.value ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        </label>
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="APY"
          value={`${formatNumber(apyValue, 3)}%`}
          sub={`${apr}% APR compounded ${freqLabel.toLowerCase()}`}
        />
        <div className="px-1">
          <ResultRow label="APR (stated)" value={`${formatNumber(n(apr), 2)}%`} />
          <ResultRow label="APY (effective)" value={`${formatNumber(apyValue, 3)}%`} highlight />
          <ResultRow
            label="Compounding Bonus"
            value={`${formatNumber(delta, 3)}%`}
            sub="APY − APR"
          />
          <ResultRow
            label="Daily Equivalent"
            value={`${formatNumber(apy(n(apr), 365), 3)}%`}
            sub="If compounded daily"
          />
        </div>
      </div>
    </PalmCard>
  )
}
