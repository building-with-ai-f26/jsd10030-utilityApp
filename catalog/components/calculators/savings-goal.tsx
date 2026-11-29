import * as React from 'react'
import { formatCurrency, n, savingsGoal } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ExportButtons } from '@/components/palm/export-buttons'
import { haptic } from '@/lib/haptic'
import { Target, TrendingUp } from 'lucide-react'

export function SavingsGoalCalc() {
  const [target, setTarget] = React.useState('100000')
  const [present, setPresent] = React.useState('10000')
  const [rate, setRate] = React.useState('7')
  const [years, setYears] = React.useState('5')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setTarget('100000')
    setPresent('10000')
    setRate('7')
    setYears('5')
    setCurrency(getPreferredCurrency('USD'))
  }

  const months = Math.max(1, Math.round(n(years) * 12))
  const {
    pmt,
    totalContributions,
    interestEarned,
    fvOfPresent,
    projectedTotal,
  } = savingsGoal(n(target), n(present), n(rate), months)

  // Year-by-year growth projection: present savings growing + monthly contributions.
  const yearlySchedule = React.useMemo(() => {
    const r = n(rate) / 100
    const monthlyR = r / 12
    const monthlyPmt = n(pmt)
    let bal = n(present)
    const rows: { period: number; periodLabel: string; principal: string; interest: string; balance: string }[] = []
    for (let y = 1; y <= Math.max(1, Math.round(n(years))); y++) {
      const startBal = bal
      const fvOfStart = startBal * (1 + r)
      const fvOfContrib = monthlyR === 0 ? monthlyPmt * 12 : monthlyPmt * ((Math.pow(1 + monthlyR, 12) - 1) / monthlyR)
      const endBal = fvOfStart + fvOfContrib
      const yearInterest = endBal - startBal - monthlyPmt * 12
      rows.push({
        period: y,
        periodLabel: `Y${y}`,
        principal: formatCurrency(monthlyPmt * 12, currency, 0),
        interest: formatCurrency(yearInterest, currency, 0),
        balance: formatCurrency(endBal, currency, 0),
      })
      bal = endBal
    }
    return rows
  }, [present, pmt, rate, years, currency])

  const pdfSpec = {
    title: 'Savings Goal Calculator',
    kicker: 'Planning',
    description: 'Find the monthly contribution needed to hit a future target — interest + lump sum combined.',
    inputs: [
      { label: 'Target Amount', value: `${currencySymbol(currency)}${n(target).toLocaleString()}` },
      { label: 'Already Saved', value: `${currencySymbol(currency)}${n(present).toLocaleString()}` },
      { label: 'Expected Return', value: `${rate}% p.a.` },
      { label: 'Time Horizon', value: `${years} years (${months} months)` },
      { label: 'Currency', value: currency },
    ],
    resultLabel: 'Monthly Saving Needed',
    resultValue: formatCurrency(pmt, currency),
    resultSub: `For ${years} years at ${rate}% p.a. to reach ${formatCurrency(n(target), currency)}`,
    breakdown: [
      { label: 'Present Savings', value: formatCurrency(n(present), currency) },
      { label: 'Growth of Savings', value: formatCurrency(fvOfPresent, currency) },
      { label: 'Total Contributions', value: formatCurrency(totalContributions, currency) },
      { label: 'Interest Earned', value: formatCurrency(interestEarned, currency), highlight: true },
      { label: 'Projected Total', value: formatCurrency(projectedTotal, currency) },
    ],
    schedule: yearlySchedule,
    scheduleTitle: 'YEARLY GROWTH PROJECTION',
    currencySymbol: currencySymbol(currency),
    filename: `savings-goal-${years}yr-${rate}pct`,
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Planning">
        <span className="flex items-center gap-2">
          <Target className="w-5 h-5 text-[var(--palm-accent)]" />
          Savings Goal
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Find the monthly contribution needed to hit a future target — interest + lump sum combined.
      </p>

      <div className="space-y-3">
        <Field label="Target Amount" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={target} onChange={setTarget} />
        <Field label="Already Saved" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={present} onChange={setPresent} />
        <Field label="Expected Return" suffix="% p.a." value={rate} onChange={setRate} />
        <Field label="Time Horizon" suffix="years" value={years} onChange={setYears} />

        <CurrencySelect value={currency} onChange={(c) => { haptic('select'); setCurrency(c) }} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Monthly Saving Needed"
          value={formatCurrency(pmt, currency)}
          sub={`For ${years} years at ${rate}% p.a. to reach ${formatCurrency(n(target), currency)}`}
        />
        <div className="px-1">
          <ResultRow label="Present Savings" value={formatCurrency(n(present), currency)} />
          <ResultRow label="Growth of Savings" value={formatCurrency(fvOfPresent, currency)} />
          <ResultRow label="Total Contributions" value={formatCurrency(totalContributions, currency)} />
          <ResultRow label="Interest Earned" value={formatCurrency(interestEarned, currency)} highlight />
          <ResultRow label="Projected Total" value={formatCurrency(projectedTotal, currency)} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end">
        <ExportButtons pdf={pdfSpec} csv={{
          title: 'Savings Goal Calculator',
          inputs: pdfSpec.inputs,
          breakdown: pdfSpec.breakdown,
          schedule: pdfSpec.schedule,
          filename: pdfSpec.filename,
        }} />
      </div>
    </PalmCard>
  )
}
