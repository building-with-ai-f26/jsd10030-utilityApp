import * as React from 'react'
import { realReturn } from '@/lib/extra'
import { formatNumber, n } from '@/lib/calc'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { ArrowDownUp } from 'lucide-react'

const QUICK_NOMINAL = [4, 6, 8, 10, 12]
const QUICK_INFLATION = [2, 3, 5, 7]

export function RealReturnCalc() {
  // getPreferredCurrency is imported for parity with other calculators (no currency state here).
  void getPreferredCurrency
  const [nominalReturn, setNominalReturn] = React.useState('8')
  const [inflationRate, setInflationRate] = React.useState('3')

  const reset = () => {
    setNominalReturn('8')
    setInflationRate('3')
  }

  const { realReturn: real } = realReturn(n(nominalReturn), n(inflationRate))
  // Purchasing power loss: a $100 nominal gain at inflation g is worth this much in real terms.
  // Loss = (1 - (1+nominal)/(1+inflation)) * 100 expressed as a percentage of nominal gain.
  const purchasingPowerLoss = n(nominalReturn) - real

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <ArrowDownUp className="w-5 h-5 text-[var(--palm-accent)]" />
          Real Return
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Fisher equation: real return = (1 + nominal) ÷ (1 + inflation) − 1. Inflation quietly eats your gains.
      </p>

      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-medium">Nominal Return</span>
            <span className="text-[11px] text-muted-foreground tabular-nums">{nominalReturn}%</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5 mb-2">
            {QUICK_NOMINAL.map((q) => (
              <button
                key={q}
                onClick={() => setNominalReturn(String(q))}
                className={
                  'palm-btn-ghost palm-pressable text-xs py-1.5 ' +
                  (n(nominalReturn) === q ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {q}%
              </button>
            ))}
          </div>
          <Field label="" value={nominalReturn} onChange={setNominalReturn} suffix="%" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-medium">Inflation Rate</span>
            <span className="text-[11px] text-muted-foreground tabular-nums">{inflationRate}%</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 mb-2">
            {QUICK_INFLATION.map((q) => (
              <button
                key={q}
                onClick={() => setInflationRate(String(q))}
                className={
                  'palm-btn-ghost palm-pressable text-xs py-1.5 ' +
                  (n(inflationRate) === q ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {q}%
              </button>
            ))}
          </div>
          <Field label="" value={inflationRate} onChange={setInflationRate} suffix="%" />
        </div>
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Real Return"
          value={`${formatNumber(real, 2)}%`}
          sub={`Nominal ${formatNumber(n(nominalReturn), 2)}% − inflation ${formatNumber(n(inflationRate), 2)}%`}
        />
        <div className="px-1">
          <ResultRow label="Nominal Return" value={`${formatNumber(n(nominalReturn), 2)}%`} />
          <ResultRow label="Inflation Rate" value={`${formatNumber(n(inflationRate), 2)}%`} />
          <ResultRow label="Real Return" value={`${formatNumber(real, 2)}%`} highlight />
          <ResultRow
            label="Purchasing Power Loss"
            value={`${formatNumber(purchasingPowerLoss, 2)}%`}
            sub="Nominal − real return"
            highlight
          />
        </div>
      </div>
    </PalmCard>
  )
}
