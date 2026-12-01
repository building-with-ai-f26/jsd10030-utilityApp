import * as React from 'react'
import { breakEven } from '@/lib/extra'
import { formatCurrency, formatNumber } from '@/lib/calc'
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

  const r = breakEven(fixedCost, pricePerUnit, variableCostPerUnit)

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
        Find the first whole number of units whose sales cover your fixed and variable costs.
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

      {r ? (
        <div className="mt-5">
          <PalmDisplay
            label="Break-even Units"
            value={r.units === null ? '—' : formatNumber(r.units, 0)}
            sub={r.revenueAtBreakEven === null
              ? 'Sales cannot cover fixed costs at this price.'
              : `Revenue at this volume ${formatCurrency(r.revenueAtBreakEven, currency)}`}
          />
          <div className="px-1">
            <ResultRow label="Fixed Costs" value={formatCurrency(Number(fixedCost), currency)} />
            <ResultRow label="Price per Unit" value={formatCurrency(Number(pricePerUnit), currency)} />
            <ResultRow label="Variable Cost / Unit" value={formatCurrency(Number(variableCostPerUnit), currency)} />
            <ResultRow
              label="Contribution / Unit"
              value={formatCurrency(r.contribution, currency)}
              sub="Price − variable cost"
              highlight
            />
            {r.revenueAtBreakEven !== null && (
              <ResultRow label="Revenue at Break-even" value={formatCurrency(r.revenueAtBreakEven, currency)} />
            )}
          </div>
        </div>
      ) : (
        <p role="status" className="mt-5 text-sm">
          Enter a nonnegative amount in each field. Very large amounts or unit counts may exceed the calculator’s range.
        </p>
      )}
    </PalmCard>
  )
}
