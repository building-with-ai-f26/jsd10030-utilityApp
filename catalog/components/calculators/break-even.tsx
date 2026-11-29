import * as React from 'react'
import { breakEven } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { Scale } from 'lucide-react'

export function BreakEvenCalc() {
  const [fixedCost, setFixedCost] = React.useState('10000')
  const [pricePerUnit, setPricePerUnit] = React.useState('25')
  const [variableCostPerUnit, setVariableCostPerUnit] = React.useState('10')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setFixedCost('10000')
    setPricePerUnit('25')
    setVariableCostPerUnit('10')
    setCurrency(getPreferredCurrency('USD'))
  }

  const r = breakEven(n(fixedCost), n(pricePerUnit), n(variableCostPerUnit))
  const viable = isFinite(r.units) && r.contribution > 0

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Business">
        <span className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-[var(--palm-accent)]" />
          Break-even Units
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Find the unit sales needed to cover fixed costs. Break-even = Fixed Cost ÷ (Price − Variable Cost).
      </p>

      <div className="space-y-3">
        <Field
          label="Fixed Costs"
          prefix={currencySymbol(currency)} flag={currencyFlag(currency)}
          value={fixedCost}
          onChange={setFixedCost}
          hint="Rent, salaries, etc."
        />
        <Field
          label="Price per Unit"
          prefix={currencySymbol(currency)} flag={currencyFlag(currency)}
          value={pricePerUnit}
          onChange={setPricePerUnit}
        />
        <Field
          label="Variable Cost per Unit"
          prefix={currencySymbol(currency)} flag={currencyFlag(currency)}
          value={variableCostPerUnit}
          onChange={setVariableCostPerUnit}
        />
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Break-even Units"
          value={viable ? formatNumber(r.units, 0) : '—'}
          sub={
            viable
              ? `Revenue at break-even ${formatCurrency(r.revenueAtBreakEven, currency)}`
              : 'Price must exceed variable cost'
          }
        />
        <div className="px-1">
          <ResultRow label="Fixed Costs" value={formatCurrency(n(fixedCost), currency)} />
          <ResultRow label="Price per Unit" value={formatCurrency(n(pricePerUnit), currency)} />
          <ResultRow label="Variable Cost / Unit" value={formatCurrency(n(variableCostPerUnit), currency)} />
          <ResultRow
            label="Contribution / Unit"
            value={formatCurrency(r.contribution, currency)}
            sub="Price − variable cost"
            highlight
          />
          <ResultRow label="Break-even Units" value={viable ? formatNumber(r.units, 0) : '—'} highlight />
          <ResultRow label="Revenue at Break-even" value={formatCurrency(r.revenueAtBreakEven, currency)} />
        </div>
      </div>
    </PalmCard>
  )
}
