import * as React from 'react'
import { emi, formatCurrency, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ExportButtons } from '@/components/palm/export-buttons'
import { haptic } from '@/lib/haptic'
import { Calculator, CalendarClock, Percent, Wallet } from 'lucide-react'

export function EmiCalc() {
  const [principal, setPrincipal] = React.useState('500000')
  const [rate, setRate] = React.useState('9.5')
  const [years, setYears] = React.useState('5')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setPrincipal('500000')
    setRate('9.5')
    setYears('5')
    setCurrency(getPreferredCurrency('USD'))
  }

  const months = Math.max(1, Math.round(n(years) * 12))
  const { emi: emiVal, totalInterest, totalPayment, schedule } = emi(
    n(principal),
    n(rate),
    months,
  )

  // sample rows for visualization
  const sample = schedule.filter((_, i) => i % Math.max(1, Math.floor(schedule.length / 8)) === 0).slice(0, 8)

  // Build the PDF export spec once per render
  const pdfSpec = {
    title: 'EMI Calculator',
    kicker: 'Loan',
    description: 'Equated Monthly Installment schedule for any loan — mortgage, auto, or personal.',
    inputs: [
      { label: 'Loan Amount', value: `${currencySymbol(currency)}${n(principal).toLocaleString()}` },
      { label: 'Interest Rate', value: `${rate}% p.a.` },
      { label: 'Tenure', value: `${years} years (${months} months)` },
      { label: 'Currency', value: currency },
    ],
    resultLabel: 'Monthly EMI',
    resultValue: formatCurrency(emiVal, currency),
    resultSub: `For ${years} years (${months} months) at ${rate}% p.a.`,
    breakdown: [
      { label: 'Principal', value: formatCurrency(n(principal), currency) },
      { label: 'Total Interest', value: formatCurrency(totalInterest, currency), highlight: true },
      { label: 'Total Payment', value: formatCurrency(totalPayment, currency) },
      { label: 'Interest % of Payment', value: `${((totalInterest / Math.max(totalPayment, 1)) * 100).toFixed(1)}%` },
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
    filename: `emi-${years}yr-${rate}pct`,
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Loan">
        <span className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-[var(--palm-accent)]" />
          EMI Calculator
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Equated Monthly Installment for any loan — mortgage, auto, or personal.
      </p>

      <div className="space-y-3">
        <Field label="Loan Amount" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={principal} onChange={setPrincipal} />
        <Field label="Interest Rate" suffix="% p.a." value={rate} onChange={setRate} />
        <Field label="Tenure" suffix="years" value={years} onChange={setYears} />

        <CurrencySelect value={currency} onChange={(c) => { haptic('select'); setCurrency(c) }} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Monthly EMI"
          value={formatCurrency(emiVal, currency)}
          sub={`For ${years} years (${months} months) at ${rate}% p.a.`}
        />

        <div className="px-1">
          <ResultRow
            label="Principal"
            value={formatCurrency(n(principal), currency)}
          />
          <ResultRow
            label="Total Interest"
            value={formatCurrency(totalInterest, currency)}
            highlight
          />
          <ResultRow
            label="Total Payment"
            value={formatCurrency(totalPayment, currency)}
          />
          <ResultRow
            label="Interest % of Payment"
            value={`${((totalInterest / Math.max(totalPayment, 1)) * 100).toFixed(1)}%`}
          />
        </div>
      </div>

      {sample.length > 0 && (
        <div className="mt-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
            <CalendarClock className="w-3.5 h-3.5" /> Amortization Sample
            <span className="ml-auto text-[10px] font-normal normal-case tracking-normal text-muted-foreground/70">
              Full {schedule.length}-month schedule in PDF ↓
            </span>
          </div>
          <div className="rounded-lg border border-border overflow-hidden">
            <div className="grid grid-cols-4 bg-muted/50 text-[10px] font-semibold uppercase tracking-wide px-2 py-1.5">
              <div>Month</div>
              <div className="text-right">Principal</div>
              <div className="text-right">Interest</div>
              <div className="text-right">Balance</div>
            </div>
            {sample.map((row) => (
              <div
                key={row.month}
                className="grid grid-cols-4 px-2 py-1.5 text-xs tabular-nums border-t border-border/50"
              >
                <div className="font-medium">{row.month}</div>
                <div className="text-right">{formatCurrency(row.principal, currency, 0)}</div>
                <div className="text-right text-[var(--palm-accent-2)]">{formatCurrency(row.interest, currency, 0)}</div>
                <div className="text-right">{formatCurrency(row.balance, currency, 0)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 flex items-center justify-end">
        <ExportButtons pdf={pdfSpec} csv={{
          title: 'EMI Calculator',
          inputs: pdfSpec.inputs,
          breakdown: pdfSpec.breakdown,
          schedule: pdfSpec.schedule,
          filename: pdfSpec.filename,
        }} />
      </div>
    </PalmCard>
  )
}
