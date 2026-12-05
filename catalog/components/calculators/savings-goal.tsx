import * as React from 'react'
import { formatCurrency, savingsGoal } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ExportButtons } from '@/components/palm/export-buttons'
import { Target } from 'lucide-react'

export function SavingsGoalCalc() {
  const [target, setTarget] = React.useState('100000')
  const [present, setPresent] = React.useState('10000')
  const [rate, setRate] = React.useState('7')
  const [years, setYears] = React.useState('5')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))
  const reset = () => { setTarget('100000'); setPresent('10000'); setRate('7'); setYears('5'); setCurrency(getPreferredCurrency('USD')) }
  const number = (text: string) => text.trim() === '' ? NaN : Number(text)
  const rawMonths = number(years) * 12
  const months = Math.abs(rawMonths - Math.round(rawMonths)) < 1e-8 ? Math.round(rawMonths) : NaN
  const result = savingsGoal(number(target), number(present), number(rate), months)
  const schedule = result?.schedule.map(row => ({
    period: row.month, periodLabel: `M${row.month}`,
    principal: formatCurrency(row.contribution, currency, 2),
    interest: formatCurrency(row.interest, currency, 2),
    balance: formatCurrency(row.balance, currency, 2),
  })) ?? []
  const inputs = [
    { label: 'Target Amount', value: `${currencySymbol(currency)}${target}` },
    { label: 'Already Saved', value: `${currencySymbol(currency)}${present}` },
    { label: 'Expected Return', value: `${rate}% p.a.` },
    { label: 'Time Horizon', value: `${months} months` },
    { label: 'Currency', value: currency },
  ]
  const breakdown = result ? [
    { label: 'Present Savings', value: formatCurrency(number(present), currency) },
    { label: 'Growth of Savings', value: formatCurrency(result.fvOfPresent, currency) },
    { label: 'Total Contributions', value: formatCurrency(result.totalContributions, currency) },
    { label: 'Interest Earned', value: formatCurrency(result.interestEarned, currency) },
    { label: 'Projected Total', value: formatCurrency(result.projectedTotal, currency) },
  ] : []
  const maximum = Math.max(1, number(target), number(present), result?.projectedTotal ?? 0)
  const points = result ? [{ month: 0, balance: number(present) }, ...result.schedule]
    .map(row => `${20 + 280 * row.month / months},${110 - 90 * row.balance / maximum}`).join(' ') : ''

  return <PalmCard className="palm-page-enter p-5">
    <SectionTitle kicker="Planning"><span className="flex items-center gap-2"><Target className="w-5 h-5"/>Savings Goal<ResetButton onClick={reset} className="ml-auto"/></span></SectionTitle>
    <p className="text-xs text-muted-foreground mb-4">Estimate month-end contributions to a savings goal with monthly compounding. Enter a time horizon in whole months; 0.5 years is six months.</p>
    <div className="space-y-3">
      <Field label="Target Amount" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={target} onChange={setTarget}/>
      <Field label="Already Saved" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={present} onChange={setPresent}/>
      <Field label="Expected Return" suffix="% p.a." value={rate} onChange={setRate}/>
      <Field label="Time Horizon" suffix="years" value={years} onChange={setYears}/>
      <CurrencySelect value={currency} onChange={setCurrency}/>
    </div>
    {result ? <>
      {result.goalMet && <p role="status" className="mt-4">Goal already met. No additional monthly saving is required.</p>}
      <div className="mt-5">
        <PalmDisplay label="Monthly Saving Needed" value={formatCurrency(result.pmt, currency)} sub={`${months} months · contributions at each month end`}/>
        {breakdown.map(row => <ResultRow key={row.label} label={row.label} value={row.value}/>)}
      </div>
      <figure className="mt-4" aria-label="Monthly savings projection">
        <svg viewBox="0 0 320 140" role="img" aria-label={`Savings projection ending at month ${months}: ${formatCurrency(result.projectedTotal, currency)}`} data-final-month={months} data-final-balance={result.projectedTotal.toFixed(2)}>
          <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2"/>
          <text x="20" y="132" fontSize="10">M0</text><text x="300" y="132" fontSize="10" textAnchor="end">M{months}</text>
        </svg>
        <figcaption>Month {months}: {formatCurrency(result.projectedTotal, currency)}. The chart and exports use the same monthly projection.</figcaption>
      </figure>
      <ExportButtons pdf={{ title: 'Savings Goal Calculator', inputs, resultLabel: 'Monthly Saving Needed', resultValue: formatCurrency(result.pmt, currency), breakdown, schedule, scheduleTitle: 'MONTHLY GROWTH PROJECTION', filename: 'savings-goal', currencySymbol: currencySymbol(currency) }}
        csv={{ title: 'Savings Goal Calculator', inputs, breakdown, schedule, filename: 'savings-goal' }}/>
    </> : <p role="status" className="mt-4">Enter nonnegative amounts and interest, and a positive horizon in whole months (up to 1,000 years).</p>}
  </PalmCard>
}
