import * as React from 'react'
import { refinance } from '@/lib/extra'
import { emi, formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ExportButtons } from '@/components/palm/export-buttons'
import { haptic } from '@/lib/haptic'
import { Replace } from 'lucide-react'

export function RefinanceCalc() {
  const [balance, setBalance] = React.useState('250000')
  const [currentRate, setCurrentRate] = React.useState('7')
  const [remaining, setRemaining] = React.useState('300')
  const [newRate, setNewRate] = React.useState('5.5')
  const [newTerm, setNewTerm] = React.useState('360')
  const [closing, setClosing] = React.useState('4000')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setBalance('250000')
    setCurrentRate('7')
    setRemaining('300')
    setNewRate('5.5')
    setNewTerm('360')
    setClosing('4000')
    setCurrency(getPreferredCurrency('USD'))
  }

  const {
    oldMonthly,
    newMonthly,
    monthlySavings,
    oldTotalInterest,
    newTotalInterest,
    lifetimeSavings,
    breakEvenMonths,
    worthIt,
  } = refinance(
    n(balance),
    n(currentRate),
    n(remaining),
    n(newRate),
    n(newTerm),
    n(closing),
  )

  // Build new-loan amortization schedule for the PDF.
  const { schedule } = emi(n(balance), n(newRate), Math.max(1, Math.round(n(newTerm))))

  const pdfSpec = {
    title: 'Refinance Analysis',
    kicker: 'Finance',
    description: 'Compare your current mortgage with a refinanced loan — see monthly savings, break-even, and lifetime savings.',
    inputs: [
      { label: 'Current Balance', value: `${currencySymbol(currency)}${n(balance).toLocaleString()}` },
      { label: 'Current Rate', value: `${currentRate}% p.a.` },
      { label: 'Remaining Term', value: `${remaining} months` },
      { label: 'New Rate', value: `${newRate}% p.a.` },
      { label: 'New Term', value: `${newTerm} months` },
      { label: 'Closing Costs', value: `${currencySymbol(currency)}${n(closing).toLocaleString()}` },
      { label: 'Currency', value: currency },
    ],
    resultLabel: 'Monthly Savings',
    resultValue: formatCurrency(monthlySavings, currency),
    resultSub: worthIt ? `Break-even in ${formatNumber(breakEvenMonths, 1)} months` : 'Refinancing is not worthwhile',
    breakdown: [
      { label: 'Old Payment', value: formatCurrency(oldMonthly, currency) },
      { label: 'New Payment', value: formatCurrency(newMonthly, currency) },
      { label: 'Monthly Savings', value: formatCurrency(monthlySavings, currency), highlight: true },
      { label: 'Old Total Interest', value: formatCurrency(oldTotalInterest, currency) },
      { label: 'New Total Interest', value: formatCurrency(newTotalInterest, currency) },
      { label: 'Break-even', value: isFinite(breakEvenMonths) ? `${formatNumber(breakEvenMonths, 1)} months` : '—' },
      { label: 'Lifetime Savings', value: formatCurrency(lifetimeSavings, currency), highlight: true, sub: 'After closing costs' },
    ],
    schedule: schedule.map((row) => ({
      period: row.month,
      periodLabel: `M${row.month}`,
      principal: formatCurrency(row.principal, currency, 0),
      interest: formatCurrency(row.interest, currency, 0),
      balance: formatCurrency(row.balance, currency, 0),
    })),
    scheduleTitle: 'NEW LOAN AMORTIZATION SCHEDULE',
    currencySymbol: currencySymbol(currency),
    filename: `refinance-${currentRate}-to-${newRate}`,
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <Replace className="w-5 h-5 text-[var(--palm-accent)]" />
          Refinance
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Compare your current mortgage with a refinanced loan — see monthly savings, break-even, and lifetime savings.
      </p>

      <div className="space-y-3">
        <Field label="Current Balance" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={balance} onChange={setBalance} />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Current Rate" suffix="% p.a." value={currentRate} onChange={setCurrentRate} />
          <Field label="Remaining Term" suffix="months" value={remaining} onChange={setRemaining} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="New Rate" suffix="% p.a." value={newRate} onChange={setNewRate} />
          <Field label="New Term" suffix="months" value={newTerm} onChange={setNewTerm} />
        </div>
        <Field label="Closing Costs" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={closing} onChange={setClosing} />

        <CurrencySelect value={currency} onChange={(c) => { haptic('select'); setCurrency(c) }} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Monthly Savings"
          value={formatCurrency(monthlySavings, currency)}
          sub={worthIt
            ? `Break-even in ${formatNumber(breakEvenMonths, 1)} months`
            : 'Refinancing is not worthwhile'}
        />
        <div className="px-1">
          <ResultRow label="Old Payment" value={formatCurrency(oldMonthly, currency)} />
          <ResultRow label="New Payment" value={formatCurrency(newMonthly, currency)} />
          <ResultRow label="Monthly Savings" value={formatCurrency(monthlySavings, currency)} highlight />
          <ResultRow label="Old Total Interest" value={formatCurrency(oldTotalInterest, currency)} />
          <ResultRow label="New Total Interest" value={formatCurrency(newTotalInterest, currency)} />
          <ResultRow
            label="Break-even"
            value={isFinite(breakEvenMonths) ? `${formatNumber(breakEvenMonths, 1)} months` : '—'}
          />
          <ResultRow
            label="Lifetime Savings"
            value={formatCurrency(lifetimeSavings, currency)}
            highlight
            sub="After closing costs"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end">
        <ExportButtons pdf={pdfSpec} csv={{
          title: 'Refinance Analysis',
          inputs: pdfSpec.inputs,
          breakdown: pdfSpec.breakdown,
          schedule: pdfSpec.schedule,
          filename: pdfSpec.filename,
        }} />
      </div>
    </PalmCard>
  )
}
