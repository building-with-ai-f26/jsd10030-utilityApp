import * as React from 'react'
import { profitMargin } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { PieChart } from 'lucide-react'

export function ProfitMarginCalc() {
  const [revenue, setRevenue] = React.useState('200')
  const [cost, setCost] = React.useState('120')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setRevenue('200')
    setCost('120')
    setCurrency(getPreferredCurrency('USD'))
  }

  const { margin, markup: markupPct } = profitMargin(n(revenue), n(cost))
  const profit = n(revenue) - n(cost)

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Business">
        <span className="flex items-center gap-2">
          <PieChart className="w-5 h-5 text-[var(--palm-accent)]" />
          Profit Margin
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Compute your profit margin from revenue and cost — and the matching markup percentage on cost.
      </p>

      <div className="space-y-3">
        <Field label="Revenue" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={revenue} onChange={setRevenue} />
        <Field label="Cost" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={cost} onChange={setCost} />
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      {margin === null && <p role="status">Margin percentage is undefined when revenue is zero. The monetary profit or loss is still shown.</p>}
      <div className="mt-5">
        <PalmDisplay
          label="Profit Margin"
          value={margin === null ? 'Undefined' : `${formatNumber(margin, 2)}%`}
          sub={`Profit ${formatCurrency(profit, currency)} on revenue ${formatCurrency(n(revenue), currency)}`}
        />
        <div className="px-1">
          <ResultRow label="Revenue" value={formatCurrency(n(revenue), currency)} />
          <ResultRow label="Cost" value={formatCurrency(n(cost), currency)} />
          <ResultRow label="Profit" value={formatCurrency(profit, currency)} highlight />
          <ResultRow label="Margin" value={margin === null ? 'Undefined' : `${formatNumber(margin, 2)}%`} sub="Profit ÷ revenue" highlight />
          <ResultRow label="Markup" value={markupPct === null ? 'Undefined' : `${formatNumber(markupPct, 2)}%`} sub="Profit ÷ cost" />
        </div>
      </div>
    </PalmCard>
  )
}
