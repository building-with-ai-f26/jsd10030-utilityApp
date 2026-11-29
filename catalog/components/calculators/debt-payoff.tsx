import * as React from 'react'
import { debtPayoff } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ExportButtons } from '@/components/palm/export-buttons'
import { haptic } from '@/lib/haptic'
import { CreditCard as CreditCardIcon } from 'lucide-react'

function fmtMonths(m: number): string {
  if (!isFinite(m)) return 'Never'
  const yrs = Math.floor(m / 12)
  const mos = Math.round(m % 12)
  if (yrs === 0) return `${mos} mo`
  if (mos === 0) return `${yrs} yr`
  return `${yrs} yr ${mos} mo`
}

/** Build a month-by-month payoff schedule for a debt at given monthly payment. */
function payoffSchedule(balance: number, apr: number, payment: number) {
  const r = apr / 12 / 100
  let bal = balance
  let month = 0
  const rows: { month: number; principal: number; interest: number; balance: number }[] = []
  while (bal > 0 && month < 1200) {
    const interest = bal * r
    let principal = payment - interest
    if (principal <= 0) break
    if (principal > bal) principal = bal
    bal -= principal
    month++
    rows.push({ month, principal, interest, balance: Math.max(0, bal) })
  }
  return rows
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
    () => payoffSchedule(n(balance), n(apr), n(current) + n(extra)),
    [balance, apr, current, extra],
  )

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
      : 'Current payment never pays off',
    breakdown: [
      { label: 'Without Extra', value: fmtMonths(monthsWithoutExtra) },
      { label: 'With Extra', value: fmtMonths(monthsWithExtra) },
      { label: 'Time Saved', value: fmtMonths(monthsSaved), highlight: true },
      { label: 'Interest Without Extra', value: formatCurrency(interestWithoutExtra, currency) },
      { label: 'Interest With Extra', value: formatCurrency(interestWithExtra, currency) },
      { label: 'Interest Saved', value: formatCurrency(interestSaved, currency), highlight: true, sub: `${formatNumber((interestSaved / Math.max(interestWithoutExtra, 1)) * 100, 1)}% reduction` },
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
        <PalmDisplay
          label="Time Saved"
          value={fmtMonths(monthsSaved)}
          sub={isFinite(monthsWithExtra)
            ? `${fmtMonths(monthsWithoutExtra)} → ${fmtMonths(monthsWithExtra)}`
            : 'Current payment never pays off'}
        />
        <div className="px-1">
          <ResultRow label="Without Extra" value={fmtMonths(monthsWithoutExtra)} />
          <ResultRow label="With Extra" value={fmtMonths(monthsWithExtra)} />
          <ResultRow label="Time Saved" value={fmtMonths(monthsSaved)} highlight />
          <ResultRow
            label="Interest Without Extra"
            value={formatCurrency(interestWithoutExtra, currency)}
          />
          <ResultRow
            label="Interest With Extra"
            value={formatCurrency(interestWithExtra, currency)}
          />
          <ResultRow
            label="Interest Saved"
            value={formatCurrency(interestSaved, currency)}
            highlight
            sub={`${formatNumber((interestSaved / Math.max(interestWithoutExtra, 1)) * 100, 1)}% reduction`}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end">
        <ExportButtons pdf={pdfSpec} csv={{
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
