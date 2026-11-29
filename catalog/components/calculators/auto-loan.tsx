import * as React from 'react'
import { autoLoan } from '@/lib/extra'
import { emi, formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ExportButtons } from '@/components/palm/export-buttons'
import { haptic } from '@/lib/haptic'
import { Car } from 'lucide-react'

const TERM_PICKS = [24, 36, 48, 60, 72, 84]

export function AutoLoanCalc() {
  const [price, setPrice] = React.useState('35000')
  const [down, setDown] = React.useState('5000')
  const [trade, setTrade] = React.useState('8000')
  const [rate, setRate] = React.useState('6')
  const [term, setTerm] = React.useState('60')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setPrice('35000')
    setDown('5000')
    setTrade('8000')
    setRate('6')
    setTerm('60')
    setCurrency(getPreferredCurrency('USD'))
  }

  const { principal, monthly, totalPaid, totalInterest } = autoLoan(
    n(price),
    n(down),
    n(trade),
    n(rate),
    n(term),
  )

  const { schedule } = emi(principal, n(rate), Math.max(1, Math.round(n(term))))

  const pdfSpec = {
    title: 'Auto Loan Calculator',
    kicker: 'Finance',
    description: 'Car loan monthly payment — subtracts down payment and trade-in from the sticker price.',
    inputs: [
      { label: 'Vehicle Price', value: `${currencySymbol(currency)}${n(price).toLocaleString()}` },
      { label: 'Down Payment', value: `${currencySymbol(currency)}${n(down).toLocaleString()}` },
      { label: 'Trade-In', value: `${currencySymbol(currency)}${n(trade).toLocaleString()}` },
      { label: 'Interest Rate', value: `${rate}% p.a.` },
      { label: 'Term', value: `${term} months` },
      { label: 'Currency', value: currency },
    ],
    resultLabel: 'Monthly Payment',
    resultValue: formatCurrency(monthly, currency),
    resultSub: `${formatNumber(n(term), 0)} months at ${rate}% p.a.`,
    breakdown: [
      { label: 'Loan Principal', value: formatCurrency(principal, currency) },
      { label: 'Total Interest', value: formatCurrency(totalInterest, currency), highlight: true },
      { label: 'Total Paid', value: formatCurrency(totalPaid, currency) },
      { label: 'Cost per $1000', value: formatCurrency((monthly / Math.max(principal, 1)) * 1000, currency) },
    ],
    schedule: schedule.map((row) => ({
      period: row.month,
      periodLabel: `M${row.month}`,
      principal: formatCurrency(row.principal, currency, 0),
      interest: formatCurrency(row.interest, currency, 0),
      balance: formatCurrency(row.balance, currency, 0),
    })),
    scheduleTitle: 'AMORTIZATION SCHEDULE (MONTHLY)',
    currencySymbol: currencySymbol(currency),
    filename: `auto-loan-${term}mo-${rate}pct`,
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <Car className="w-5 h-5 text-[var(--palm-accent)]" />
          Auto Loan
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Car loan monthly payment — subtracts down payment and trade-in from the sticker price.
      </p>

      <div className="space-y-3">
        <Field label="Vehicle Price" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={price} onChange={setPrice} />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Down Payment" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={down} onChange={setDown} />
          <Field label="Trade-In" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={trade} onChange={setTrade} />
        </div>
        <Field label="Interest Rate" suffix="% p.a." value={rate} onChange={setRate} />

        <label className="block">
          <div className="text-sm font-medium mb-1.5">Term (months)</div>
          <div className="grid grid-cols-6 gap-1">
            {TERM_PICKS.map((m) => (
              <button
                key={m}
                onClick={() => { haptic('select'); setTerm(String(m)) }}
                className={
                  'palm-btn-ghost palm-pressable text-xs py-1.5 px-1 text-center ' +
                  (n(term) === m ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {m}
              </button>
            ))}
          </div>
        </label>

        <Field label="Custom Term" suffix="months" value={term} onChange={setTerm} />

        <CurrencySelect value={currency} onChange={(c) => { haptic('select'); setCurrency(c) }} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Monthly Payment"
          value={formatCurrency(monthly, currency)}
          sub={`${formatNumber(n(term), 0)} months at ${rate}% p.a.`}
        />
        <div className="px-1">
          <ResultRow label="Loan Principal" value={formatCurrency(principal, currency)} />
          <ResultRow label="Total Interest" value={formatCurrency(totalInterest, currency)} highlight />
          <ResultRow label="Total Paid" value={formatCurrency(totalPaid, currency)} />
          <ResultRow
            label="Cost per $1000"
            value={formatCurrency((monthly / Math.max(principal, 1)) * 1000, currency)}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end">
        <ExportButtons pdf={pdfSpec} csv={{
          title: 'Auto Loan Calculator',
          inputs: pdfSpec.inputs,
          breakdown: pdfSpec.breakdown,
          schedule: pdfSpec.schedule,
          filename: pdfSpec.filename,
        }} />
      </div>
    </PalmCard>
  )
}
