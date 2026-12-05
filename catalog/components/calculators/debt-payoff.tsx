import * as React from 'react'
import { debtPayoff, payoffSchedule, maxScheduleMonths } from '@/lib/payoff.js'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ExportButtons } from '@/components/palm/export-buttons'
import { haptic } from '@/lib/haptic'
import { CreditCard as CreditCardIcon } from 'lucide-react'

function fmtMonths(m: number | null): string {
  if (m === null) return 'Unavailable'
  if (!isFinite(m)) return 'Never'
  const yrs = Math.floor(m / 12)
  const mos = Math.round(m % 12)
  if (yrs === 0) return `${mos} mo`
  if (mos === 0) return `${yrs} yr`
  return `${yrs} yr ${mos} mo`
}

export function DebtPayoffCalc() {
  const [balance, setBalance] = React.useState('10000')
  const [apr, setApr] = React.useState('18')
  const [current, setCurrent] = React.useState('250')
  const [extra, setExtra] = React.useState('100')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setBalance('10000')
    setApr('18')
    setCurrent('250')
    setExtra('100')
    setCurrency(getPreferredCurrency('USD'))
  }

  const {
    monthsWithoutExtra,
    monthsWithExtra,
    monthsSaved,
    interestWithoutExtra,
    interestWithExtra,
    interestSaved,
  } = debtPayoff(n(balance), n(apr), n(current), n(extra))

  // Build the "with extra" schedule for the PDF.
  const schedule = React.useMemo(
    () => payoffSchedule(n(balance), n(apr), n(current) + n(extra), monthsWithExtra),
    [balance, apr, current, extra, monthsWithExtra],
  )

  const amount = (value: number | null) =>
    value !== null && Number.isFinite(value) ? formatCurrency(value, currency) : 'Unavailable'
  const reduction = interestSaved !== null && interestWithoutExtra > 0
    ? `${formatNumber(interestSaved / interestWithoutExtra * 100, 1)}% reduction` : undefined
  const pdfSpec = {
    title: 'Debt Payoff Calculator',
    kicker: 'Finance',
    description: "See how much sooner you'll be debt-free by adding an extra monthly payment on top of your minimum.",
    inputs: [
      { label: 'Balance', value: `${currencySymbol(currency)}${n(balance).toLocaleString()}` },
      { label: 'APR', value: `${apr}%` },
      { label: 'Current Payment', value: `${currencySymbol(currency)}${n(current).toLocaleString()}` },
      { label: 'Extra Payment', value: `${currencySymbol(currency)}${n(extra).toLocaleString()}` },
      { label: 'Total Payment', value: `${currencySymbol(currency)}${(n(current) + n(extra)).toLocaleString()} / mo` },
      { label: 'Currency', value: currency },
    ],
    resultLabel: 'Time Saved',
    resultValue: fmtMonths(monthsSaved),
    resultSub: isFinite(monthsWithExtra)
      ? `${fmtMonths(monthsWithoutExtra)} → ${fmtMonths(monthsWithExtra)}`
      : 'The monthly payments do not cover the interest.',
    breakdown: [
      { label: 'Without Extra', value: fmtMonths(monthsWithoutExtra) },
      { label: 'With Extra', value: fmtMonths(monthsWithExtra) },
      { label: 'Time Saved', value: fmtMonths(monthsSaved), highlight: true },
      { label: 'Interest Without Extra', value: amount(interestWithoutExtra) },
      { label: 'Interest With Extra', value: amount(interestWithExtra) },
      ...(Number.isFinite(monthsWithExtra) && monthsWithExtra > maxScheduleMonths
        ? [{ label: 'Schedule', value: `Full schedule exceeds the ${maxScheduleMonths}-month export limit.` }] : []),
      { label: 'Interest Saved', value: amount(interestSaved), highlight: true, sub: reduction },
    ],
    schedule: schedule.map((row) => ({
      period: row.month,
      periodLabel: `M${row.month}`,
      principal: formatCurrency(row.principal, currency, 0),
      interest: formatCurrency(row.interest, currency, 0),
      balance: formatCurrency(row.balance, currency, 0),
    })),
    scheduleTitle: 'PAYOFF SCHEDULE (WITH EXTRA PAYMENT)',
    currencySymbol: currencySymbol(currency),
    filename: `debt-payoff-${apr}pct`,
  }

  const pdfPreview = pdfSpec.schedule.length > 24
    ? { ...pdfSpec, scheduleTitle: 'PAYOFF SCHEDULE: FIRST AND LAST 6 MONTHS (FULL SCHEDULE IN CSV)',
        schedule: [...pdfSpec.schedule.slice(0, 6), ...pdfSpec.schedule.slice(-6)] }
    : pdfSpec

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <CreditCardIcon className="w-5 h-5 text-[var(--palm-accent)]" />
          Debt Payoff
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        See how much sooner you'll be debt-free by adding an extra monthly payment on top of your minimum.
      </p>

      <div className="space-y-3">
        <Field label="Balance" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={balance} onChange={setBalance} />
        <Field label="APR" suffix="%" value={apr} onChange={setApr} />
        <Field label="Current Payment" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={current} onChange={setCurrent} />
        <Field label="Extra Payment" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={extra} onChange={setExtra} />

        <CurrencySelect value={currency} onChange={(c) => { haptic('select'); setCurrency(c) }} />
      </div>

      <div className="mt-5">
        <PalmDisplay label={pdfSpec.resultLabel} value={pdfSpec.resultValue} sub={pdfSpec.resultSub} />
        <div className="px-1">
          {pdfSpec.breakdown.map(row => <ResultRow key={row.label} {...row} />)}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end">
        <ExportButtons pdf={pdfPreview} csv={{
          title: 'Debt Payoff Calculator',
          inputs: pdfSpec.inputs,
          breakdown: pdfSpec.breakdown,
          schedule: pdfSpec.schedule,
          filename: pdfSpec.filename,
        }} />
      </div>
    </PalmCard>
  )
}
