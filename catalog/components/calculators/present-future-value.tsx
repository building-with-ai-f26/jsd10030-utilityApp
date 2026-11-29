import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { presentValue, futureValue } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ArrowLeftRight } from 'lucide-react'

type Mode = 'pv2fv' | 'fv2pv'

const PVFV_DIR_KEY = 'calc-pvfv-dir'
const PVFV_MODES: Mode[] = ['pv2fv', 'fv2pv']

export function PresentFutureValueCalc() {
  const [mode, setMode] = React.useState<Mode>(() => {
    if (typeof window === 'undefined') return 'pv2fv'
    try {
      const v = catalogSession.getItem(PVFV_DIR_KEY) as Mode | null
      return v && PVFV_MODES.includes(v) ? v : 'pv2fv'
    } catch { return 'pv2fv' }
  })
  React.useEffect(() => { try { catalogSession.setItem(PVFV_DIR_KEY, mode) } catch {} }, [mode])
  const [amount, setAmount] = React.useState('10000')
  const [rate, setRate] = React.useState('6')
  const [periods, setPeriods] = React.useState('10')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setMode('pv2fv')
    setAmount('10000')
    setRate('6')
    setPeriods('10')
    setCurrency(getPreferredCurrency('USD'))
  }

  const pv2fv = mode === 'pv2fv'
  const result = pv2fv
    ? futureValue(n(amount), n(rate), n(periods))
    : presentValue(n(amount), n(rate), n(periods))
  const displayLabel = pv2fv ? 'Future Value' : 'Present Value'
  const factor = Math.pow(1 + n(rate) / 100, n(periods))

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <ArrowLeftRight className="w-5 h-5 text-[var(--palm-accent)]" />
          PV ↔ FV
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Discount or compound a single cash flow. PV→FV grows money forward; FV→PV discounts it back to today.
      </p>

      <div className="grid grid-cols-2 gap-1.5 mb-4">
        <button
          onClick={() => setMode('pv2fv')}
          className={
            'palm-btn-ghost palm-pressable text-sm py-2 px-3 ' +
            (pv2fv ? 'ring-2 ring-[var(--palm-accent)]' : '')
          }
        >
          PV → FV
          <div className="text-[11px] text-muted-foreground">Grow forward</div>
        </button>
        <button
          onClick={() => setMode('fv2pv')}
          className={
            'palm-btn-ghost palm-pressable text-sm py-2 px-3 ' +
            (!pv2fv ? 'ring-2 ring-[var(--palm-accent)]' : '')
          }
        >
          FV → PV
          <div className="text-[11px] text-muted-foreground">Discount back</div>
        </button>
      </div>

      <div className="space-y-3">
        <Field
          label={pv2fv ? 'Present Value' : 'Future Value'}
          prefix={currencySymbol(currency)} flag={currencyFlag(currency)}
          value={amount}
          onChange={setAmount}
        />
        <Field label="Rate per Period" suffix="%" value={rate} onChange={setRate} />
        <Field label="Periods" suffix="n" value={periods} onChange={setPeriods} />

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label={displayLabel}
          value={formatCurrency(result, currency)}
          sub={`${formatCurrency(n(amount), currency)} ${pv2fv ? 'compounded' : 'discounted'} at ${rate}% for ${periods} periods`}
        />
        <div className="px-1">
          <ResultRow
            label={pv2fv ? 'Present Value' : 'Future Value'}
            value={formatCurrency(n(amount), currency)}
          />
          <ResultRow
            label={pv2fv ? 'Future Value' : 'Present Value'}
            value={formatCurrency(result, currency)}
            highlight
          />
          <ResultRow
            label="Growth / Discount Factor"
            value={`${formatNumber(factor, 4)}×`}
            sub={`(1 + r)^n at ${rate}%`}
          />
          <ResultRow
            label="Difference"
            value={formatCurrency(result - n(amount), currency)}
            sub={pv2fv ? 'Interest earned' : 'Discount amount'}
          />
        </div>
      </div>
    </PalmCard>
  )
}
