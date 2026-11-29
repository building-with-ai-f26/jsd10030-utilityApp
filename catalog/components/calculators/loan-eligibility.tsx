import * as React from 'react'
import { formatCurrency, loanEligibility, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { BadgeCheck, Wallet } from 'lucide-react'

export function LoanEligibilityCalc() {
  const [income, setIncome] = React.useState('8000')
  const [obligations, setObligations] = React.useState('1500')
  const [rate, setRate] = React.useState('9')
  const [years, setYears] = React.useState('20')
  const [foir, setFoir] = React.useState('50')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setIncome('8000')
    setObligations('1500')
    setRate('9')
    setYears('20')
    setFoir('50')
    setCurrency(getPreferredCurrency('USD'))
  }

  const months = Math.max(1, Math.round(n(years) * 12))
  const {
    availableMonthly,
    maxEmi,
    maxPrincipal,
    totalInterest,
    totalPayment,
  } = loanEligibility(n(income), n(obligations), n(rate), months, n(foir) / 100)

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Borrowing">
        <span className="flex items-center gap-2">
          <BadgeCheck className="w-5 h-5 text-[var(--palm-accent)]" />
          Loan Eligibility
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Estimate the maximum loan you can borrow using the FOIR method — assumes a safe EMI-to-income ratio.
      </p>

      <div className="space-y-3">
        <Field label="Monthly Income" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={income} onChange={setIncome} />
        <Field label="Monthly Obligations" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={obligations} onChange={setObligations} hint="Other EMIs / rent" />
        <Field label="Interest Rate" suffix="% p.a." value={rate} onChange={setRate} />
        <Field label="Tenure" suffix="years" value={years} onChange={setYears} />
        <Field label="FOIR Cap" suffix="%" value={foir} onChange={setFoir} hint="Max EMI / net income" />

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Maximum Loan Eligible"
          value={formatCurrency(maxPrincipal, currency)}
          sub={`At ${rate}% for ${years} years · FOIR ${foir}%`}
        />
        <div className="px-1">
          <ResultRow label="Net Monthly Income" value={formatCurrency(n(income), currency)} />
          <ResultRow label="Available for EMI" value={formatCurrency(availableMonthly, currency)} />
          <ResultRow label="Max EMI Affordable" value={formatCurrency(maxEmi, currency)} highlight />
          <ResultRow label="Total Payment" value={formatCurrency(totalPayment, currency)} />
          <ResultRow label="Total Interest" value={formatCurrency(totalInterest, currency)} />
        </div>
      </div>
    </PalmCard>
  )
}
