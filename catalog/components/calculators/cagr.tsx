import * as React from 'react'
import { cagr } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { TrendingUp } from 'lucide-react'

export function CagrCalc() {
  const [start, setStart] = React.useState('10000')
  const [end, setEnd] = React.useState('25000')
  const [years, setYears] = React.useState('6')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setStart('10000')
    setEnd('25000')
    setYears('6')
    setCurrency(getPreferredCurrency('USD'))
  }

  const rate = cagr(n(start), n(end), n(years))
  const gain = n(end) - n(start)
  const totalRoi = n(start) > 0 ? (gain / n(start)) * 100 : null
  const multiple = n(start) > 0 ? n(end) / n(start) : null

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[var(--palm-accent)]" />
          CAGR
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Compound Annual Growth Rate — the constant yearly return that grows the start value into the end value.
      </p>

      <div className="space-y-3">
        <Field label="Starting Value" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={start} onChange={setStart} />
        <Field label="Ending Value" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={end} onChange={setEnd} />
        <Field label="Period" suffix="years" value={years} onChange={setYears} />

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      {n(start) === 0 && <p role="status">Annual growth rate, percentage ROI and growth multiple are undefined when the starting value is zero; absolute gain is still shown.</p>}
      <div className="mt-5">
        <PalmDisplay
          label="CAGR"
          value={rate === null ? 'Undefined' : `${formatNumber(rate, 2)}%`}
          sub={`${formatCurrency(n(start), currency)} → ${formatCurrency(n(end), currency)} over ${years} years`}
        />
        <div className="px-1">
          <ResultRow label="Starting Value" value={formatCurrency(n(start), currency)} />
          <ResultRow label="Ending Value" value={formatCurrency(n(end), currency)} />
          <ResultRow label="Absolute Gain" value={formatCurrency(gain, currency)} />
          <ResultRow label="Total ROI" value={totalRoi === null ? 'Undefined' : `${formatNumber(totalRoi, 2)}%`} />
          <ResultRow label="CAGR" value={rate === null ? 'Undefined' : `${formatNumber(rate, 2)}%`} highlight />
          <ResultRow label="Growth Multiple" value={multiple === null ? 'Undefined' : `${formatNumber(multiple, 2)}×`} />
        </div>
      </div>
    </PalmCard>
  )
}
