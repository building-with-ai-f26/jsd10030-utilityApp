import * as React from 'react'
import { roi } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { TrendingUp } from 'lucide-react'

export function RoiCalc() {
  const [initial, setInitial] = React.useState('10000')
  const [final, setFinal] = React.useState('18500')
  const [years, setYears] = React.useState('5')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setInitial('10000')
    setFinal('18500')
    setYears('5')
    setCurrency(getPreferredCurrency('USD'))
  }

  const { totalRoi, cagr, gain } = roi(n(initial), n(final), n(years))

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[var(--palm-accent)]" />
          ROI
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Total return on investment plus annualized growth rate (CAGR) over the holding period.
      </p>

      <div className="space-y-3">
        <Field label="Initial Investment" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={initial} onChange={setInitial} />
        <Field label="Final Value" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={final} onChange={setFinal} />
        <Field label="Holding Period" suffix="years" value={years} onChange={setYears} />

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Total ROI"
          value={`${formatNumber(totalRoi, 2)}%`}
          sub={`Gain of ${formatCurrency(gain, currency)} over ${years} years`}
        />
        <div className="px-1">
          <ResultRow label="Initial Investment" value={formatCurrency(n(initial), currency)} />
          <ResultRow label="Final Value" value={formatCurrency(n(final), currency)} />
          <ResultRow label="Absolute Gain" value={formatCurrency(gain, currency)} highlight />
          <ResultRow label="Total ROI" value={`${formatNumber(totalRoi, 2)}%`} highlight />
          <ResultRow
            label="Annualized (CAGR)"
            value={`${formatNumber(cagr, 2)}%`}
            sub="Geometric mean return / year"
          />
          <ResultRow
            label="Growth Multiple"
            value={`${formatNumber(n(final) / Math.max(n(initial), 1), 2)}×`}
          />
        </div>
      </div>
    </PalmCard>
  )
}
