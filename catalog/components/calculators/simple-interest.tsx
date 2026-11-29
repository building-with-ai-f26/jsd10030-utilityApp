import * as React from 'react'
import { formatCurrency, n, simpleInterest } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ExportButtons } from '@/components/palm/export-buttons'
import { haptic } from '@/lib/haptic'
import { LineChart } from 'lucide-react'

export function SimpleInterestCalc() {
  const [principal, setPrincipal] = React.useState('5000')
  const [rate, setRate] = React.useState('6')
  const [years, setYears] = React.useState('3')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setPrincipal('5000')
    setRate('6')
    setYears('3')
    setCurrency(getPreferredCurrency('USD'))
  }

  const { interest, amount } = simpleInterest(n(principal), n(rate), n(years))

  // Year-by-year simple interest accrual (constant each year).
  const yearlySchedule = React.useMemo(() => {
    const p = n(principal)
    const r = n(rate)
    const yrs = Math.max(1, Math.round(n(years)))
    const rows: { period: number; periodLabel: string; principal: string; interest: string; balance: string }[] = []
    for (let y = 1; y <= yrs; y++) {
      const yearInterest = (p * r) / 100
      const endBal = p + yearInterest * y
      rows.push({
        period: y,
        periodLabel: `Y${y}`,
        principal: formatCurrency(0, currency, 0),
        interest: formatCurrency(yearInterest, currency, 0),
        balance: formatCurrency(endBal, currency, 0),
      })
    }
    return rows
  }, [principal, rate, years, currency])

  const pdfSpec = {
    title: 'Simple Interest Calculator',
    kicker: 'Interest',
    description: 'Uses I = (P × R × T) / 100 — interest that does not compound.',
    inputs: [
      { label: 'Principal', value: `${currencySymbol(currency)}${n(principal).toLocaleString()}` },
      { label: 'Interest Rate', value: `${rate}% p.a.` },
      { label: 'Time', value: `${years} years` },
      { label: 'Currency', value: currency },
    ],
    resultLabel: 'Total Amount',
    resultValue: formatCurrency(amount, currency),
    resultSub: `Principal + simple interest at ${rate}% for ${years} years`,
    breakdown: [
      { label: 'Principal', value: formatCurrency(n(principal), currency) },
      { label: 'Interest Earned', value: formatCurrency(interest, currency), highlight: true },
      { label: 'Per Year Interest', value: formatCurrency((n(principal) * n(rate)) / 100, currency), sub: 'Constant each year — no compounding' },
    ],
    schedule: yearlySchedule,
    scheduleTitle: 'YEARLY INTEREST ACCRUAL',
    currencySymbol: currencySymbol(currency),
    filename: `simple-interest-${years}yr-${rate}pct`,
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Interest">
        <span className="flex items-center gap-2">
          <LineChart className="w-5 h-5 text-[var(--palm-accent)]" />
          Simple Int.
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Uses I = (P × R × T) / 100 — interest that does not compound.
      </p>

      <div className="space-y-3">
        <Field label="Principal" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={principal} onChange={setPrincipal} />
        <Field label="Interest Rate" suffix="% p.a." value={rate} onChange={setRate} />
        <Field label="Time" suffix="years" value={years} onChange={setYears} />
        <CurrencySelect value={currency} onChange={(c) => { haptic('select'); setCurrency(c) }} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Total Amount"
          value={formatCurrency(amount, currency)}
          sub={`Principal + simple interest at ${rate}% for ${years} years`}
        />
        <div className="px-1">
          <ResultRow label="Principal" value={formatCurrency(n(principal), currency)} />
          <ResultRow label="Interest Earned" value={formatCurrency(interest, currency)} highlight />
          <ResultRow
            label="Per Year Interest"
            value={formatCurrency((n(principal) * n(rate)) / 100, currency)}
            sub="Constant each year — no compounding"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end">
        <ExportButtons pdf={pdfSpec} csv={{
          title: 'Simple Interest Calculator',
          inputs: pdfSpec.inputs,
          breakdown: pdfSpec.breakdown,
          schedule: pdfSpec.schedule,
          filename: pdfSpec.filename,
        }} />
      </div>
    </PalmCard>
  )
}
