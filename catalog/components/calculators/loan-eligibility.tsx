import * as React from 'react'
import { formatCurrency, loanEligibility } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { BadgeCheck } from 'lucide-react'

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

  const months = Math.round(Number.parseFloat(years) * 12)
  const monthlyObligations = Number.parseFloat(obligations)
  const result = loanEligibility(
    Number.parseFloat(income),
    monthlyObligations,
    Number.parseFloat(rate),
    months,
    Number.parseFloat(foir) / 100,
  )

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
        Choose how much of your net monthly income can go toward fixed payments. Existing obligations use part of that cap. The rest is available for a new loan payment.
      </p>

      <div className="space-y-3">
        <Field label="Monthly Net Income" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={income} onChange={setIncome} />
        <Field label="Monthly Obligations" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={obligations} onChange={setObligations} hint="Existing fixed payments" />
        <Field label="Interest Rate" suffix="% p.a." value={rate} onChange={setRate} />
        <Field label="Tenure" suffix="years" value={years} onChange={setYears} />
        <Field label="Payment Cap (FOIR)" suffix="%" value={foir} onChange={setFoir} hint="Share of net income" />

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      {result ? (
        <div className="mt-5">
          <PalmDisplay
            label="Estimated Maximum Loan"
            value={formatCurrency(result.maxPrincipal, currency)}
            sub={`At ${rate}% for ${months} ${months === 1 ? 'month' : 'months'}`}
          />
          <div className="px-1">
            <ResultRow label="Total Monthly Payment Cap" value={formatCurrency(result.paymentCap, currency)} />
            <ResultRow label="Existing Monthly Obligations" value={formatCurrency(monthlyObligations, currency)} />
            <ResultRow label="Max New Monthly Payment" value={formatCurrency(result.maxEmi, currency)} highlight />
            <ResultRow label="Total Repaid on New Loan" value={formatCurrency(result.totalPayment, currency)} />
            <ResultRow label="Total Interest" value={formatCurrency(result.totalInterest, currency)} />
          </div>
        </div>
      ) : (
        <p role="status" className="mt-5 text-sm">
          Enter nonnegative amounts and interest, a positive loan term, and a payment cap from 0% to 100%.
        </p>
      )}
    </PalmCard>
  )
}
