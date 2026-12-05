import * as React from 'react'
import { netProfit } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { Building2 } from 'lucide-react'

export function NetProfitCalc() {
  const [revenue, setRevenue] = React.useState('50000')
  const [cogs, setCogs] = React.useState('20000')
  const [opex, setOpex] = React.useState('12000')
  const [taxRate, setTaxRate] = React.useState('25')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setRevenue('50000')
    setCogs('20000')
    setOpex('12000')
    setTaxRate('25')
    setCurrency(getPreferredCurrency('USD'))
  }

  const r = netProfit(n(revenue), n(cogs), n(opex), n(taxRate))

  const margin = (value: number | null) => value === null ? 'Undefined — revenue is zero' : `${formatNumber(value, 2)}%`

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Business">
        <span className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[var(--palm-accent)]" />
          Net Profit (P&L)
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Build a mini income statement: revenue − COGS − OpEx − tax to arrive at net profit.
      </p>

      <div className="space-y-3">
        <Field label="Revenue" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={revenue} onChange={setRevenue} />
        <Field label="COGS" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={cogs} onChange={setCogs} hint="Cost of goods sold" />
        <Field label="Operating Expenses" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={opex} onChange={setOpex} />
        <Field label="Tax Rate" suffix="%" value={taxRate} onChange={setTaxRate} />
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Net Profit"
          value={formatCurrency(r.net, currency)}
          sub={`Net margin ${margin(r.netMargin)} · gross margin ${margin(r.grossMargin)}`}
        />
        <div className="px-1">
          <ResultRow label="Revenue" value={formatCurrency(n(revenue), currency)} />
          <ResultRow label="COGS" value={formatCurrency(n(cogs), currency)} />
          <ResultRow label="Gross Profit" value={formatCurrency(r.grossProfit, currency)} highlight />
          <ResultRow label="Operating Expenses" value={formatCurrency(n(opex), currency)} />
          <ResultRow label="Operating Profit" value={formatCurrency(r.operatingProfit, currency)} highlight />
          <ResultRow label={`Tax (${formatNumber(n(taxRate), 2)}%)`} value={formatCurrency(r.tax, currency)} />
          <ResultRow label="Net Profit" value={formatCurrency(r.net, currency)} highlight />
          <ResultRow label="Gross Margin" value={`${margin(r.grossMargin)}`} />
          <ResultRow label="Net Margin" value={`${margin(r.netMargin)}`} />
        </div>
      </div>
    </PalmCard>
  )
}
