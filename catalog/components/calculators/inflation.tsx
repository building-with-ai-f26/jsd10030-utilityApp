import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { inflation } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ArrowDownUp } from 'lucide-react'

type Mode = 'forward' | 'backward'

const INFLATION_DIR_KEY = 'calc-inflation-dir'
const INFLATION_MODES: Mode[] = ['forward', 'backward']

export function InflationCalc() {
  const [mode, setMode] = React.useState<Mode>(() => {
    if (typeof window === 'undefined') return 'forward'
    try {
      const v = catalogSession.getItem(INFLATION_DIR_KEY) as Mode | null
      return v && INFLATION_MODES.includes(v) ? v : 'forward'
    } catch { return 'forward' }
  })
  React.useEffect(() => { try { catalogSession.setItem(INFLATION_DIR_KEY, mode) } catch {} }, [mode])
  const [amount, setAmount] = React.useState('10000')
  const [rate, setRate] = React.useState('3')
  const [years, setYears] = React.useState('10')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setMode('forward')
    setAmount('10000')
    setRate('3')
    setYears('10')
    setCurrency(getPreferredCurrency('USD'))
  }

  const { futureValue, realValue, purchasingPowerLost } = inflation(
    n(amount),
    n(rate),
    n(years),
  )

  const forward = mode === 'forward'
  const display = forward ? futureValue : realValue
  const displayLabel = forward ? 'Future Value' : 'Real Value (Today)'

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <ArrowDownUp className="w-5 h-5 text-[var(--palm-accent)]" />
          Inflation
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        See what an amount becomes in the future at a given inflation rate, or what a future amount is worth today.
      </p>

      <div className="grid grid-cols-2 gap-1.5 mb-4">
        <button
          onClick={() => setMode('forward')}
          className={
            'palm-btn-ghost palm-pressable text-sm py-2 px-3 ' +
            (forward ? 'ring-2 ring-[var(--palm-accent)]' : '')
          }
        >
          Forward
          <div className="text-[11px] text-muted-foreground">Today → Future</div>
        </button>
        <button
          onClick={() => setMode('backward')}
          className={
            'palm-btn-ghost palm-pressable text-sm py-2 px-3 ' +
            (!forward ? 'ring-2 ring-[var(--palm-accent)]' : '')
          }
        >
          Backward
          <div className="text-[11px] text-muted-foreground">Future → Today</div>
        </button>
      </div>

      <div className="space-y-3">
        <Field
          label={forward ? 'Amount Today' : 'Future Amount'}
          prefix={currencySymbol(currency)} flag={currencyFlag(currency)}
          value={amount}
          onChange={setAmount}
        />
        <Field label="Inflation Rate" suffix="% p.a." value={rate} onChange={setRate} />
        <Field label="Time" suffix="years" value={years} onChange={setYears} />

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label={displayLabel}
          value={formatCurrency(display, currency)}
          sub={`${formatCurrency(n(amount), currency)} ${forward ? 'grows to' : 'is worth'} in ${years} years at ${rate}% inflation`}
        />
        <div className="px-1">
          <ResultRow
            label={forward ? 'Amount Today' : 'Future Amount'}
            value={formatCurrency(n(amount), currency)}
          />
          <ResultRow
            label={forward ? 'Future Value' : 'Real Value'}
            value={formatCurrency(display, currency)}
            highlight
          />
          <ResultRow
            label="Purchasing Power Lost"
            value={formatCurrency(Math.abs(purchasingPowerLost), currency)}
            sub="Erosion from inflation"
          />
          <ResultRow
            label="Inflation Multiple"
            value={`${formatNumber(Math.pow(1 + n(rate) / 100, n(years)), 3)}×`}
          />
        </div>
      </div>
    </PalmCard>
  )
}
