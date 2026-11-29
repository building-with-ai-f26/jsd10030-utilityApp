import * as React from 'react'
import { homeAffordability } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { Building } from 'lucide-react'

export function HomeAffordabilityCalc() {
  const [income, setIncome] = React.useState('90000')
  const [debts, setDebts] = React.useState('500')
  const [down, setDown] = React.useState('60000')
  const [rate, setRate] = React.useState('6.5')
  const [term, setTerm] = React.useState('30')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setIncome('90000')
    setDebts('500')
    setDown('60000')
    setRate('6.5')
    setTerm('30')
    setCurrency(getPreferredCurrency('USD'))
  }

  const {
    monthlyIncome,
    maxHousingPmt,
    maxTotalDebtPmt,
    maxMortgagePmt,
    maxLoan,
    maxHomePrice,
    within28,
    within36,
  } = homeAffordability(n(income), n(debts), n(down), n(rate), n(term))

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <Building className="w-5 h-5 text-[var(--palm-accent)]" />
          Home Affordability
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Uses the 28/36 rule — housing payment ≤ 28% of gross income and total debts ≤ 36% of gross income.
      </p>

      <div className="space-y-3">
        <Field label="Annual Income" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={income} onChange={setIncome} />
        <Field label="Monthly Debts" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={debts} onChange={setDebts} />
        <Field label="Down Payment" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={down} onChange={setDown} />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Rate" suffix="% p.a." value={rate} onChange={setRate} />
          <Field label="Term" suffix="years" value={term} onChange={setTerm} />
        </div>

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Max Home Price"
          value={formatCurrency(maxHomePrice, currency)}
          sub={`${formatCurrency(maxMortgagePmt, currency)}/mo max payment at ${rate}% for ${term} yrs`}
        />
        <div className="px-1">
          <ResultRow label="Monthly Income" value={formatCurrency(monthlyIncome, currency)} />
          <ResultRow
            label="Max Housing (28%)"
            value={formatCurrency(maxHousingPmt, currency)}
            sub={within28 ? 'Within rule' : 'Exceeds 28%'}
          />
          <ResultRow
            label="Max Total Debt (36%)"
            value={formatCurrency(maxTotalDebtPmt, currency)}
            sub={within36 ? 'Within rule' : 'Exceeds 36%'}
          />
          <ResultRow
            label="Max Mortgage Payment"
            value={formatCurrency(maxMortgagePmt, currency)}
            highlight
          />
          <ResultRow label="Max Loan" value={formatCurrency(maxLoan, currency)} />
          <ResultRow label="Down Payment" value={formatCurrency(n(down), currency)} />
          <ResultRow label="Max Home Price" value={formatCurrency(maxHomePrice, currency)} highlight />
          <ResultRow
            label="Max Loan-to-Income"
            value={`${formatNumber((maxLoan / Math.max(n(income), 1)) * 100, 1)}%`}
          />
        </div>
      </div>
    </PalmCard>
  )
}
