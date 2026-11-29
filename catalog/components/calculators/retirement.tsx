import * as React from 'react'
import { retirement } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ExportButtons } from '@/components/palm/export-buttons'
import { haptic } from '@/lib/haptic'
import { PiggyBank } from 'lucide-react'

export function RetirementCalc() {
  const [currentAge, setCurrentAge] = React.useState('30')
  const [retireAge, setRetireAge] = React.useState('65')
  const [savings, setSavings] = React.useState('50000')
  const [monthly, setMonthly] = React.useState('500')
  const [rate, setRate] = React.useState('7')
  const [withdrawal, setWithdrawal] = React.useState('4')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setCurrentAge('30')
    setRetireAge('65')
    setSavings('50000')
    setMonthly('500')
    setRate('7')
    setWithdrawal('4')
    setCurrency(getPreferredCurrency('USD'))
  }

  const {
    years,
    corpus,
    fvSavings,
    fvAnnuity,
    annualWithdrawal,
    monthlyWithdrawal,
    yearsOfWithdrawal,
  } = retirement(
    n(currentAge),
    n(retireAge),
    n(savings),
    n(monthly),
    n(rate),
    n(withdrawal),
  )

  // Build a year-by-year growth projection for the PDF.
  const yearlySchedule = React.useMemo(() => {
    const r = n(rate) / 100
    const monthlyR = r / 12
    let bal = n(savings)
    const rows: { period: number; periodLabel: string; principal: string; interest: string; balance: string }[] = []
    for (let y = 1; y <= years; y++) {
      const startBal = bal
      const fvOfStartSavings = startBal * (1 + r)
      const fvOfThisYearContrib = monthlyR === 0 ? n(monthly) * 12 : n(monthly) * ((Math.pow(1 + monthlyR, 12) - 1) / monthlyR)
      const endBal = fvOfStartSavings + fvOfThisYearContrib
      const interestGained = endBal - startBal - n(monthly) * 12
      rows.push({
        period: y,
        periodLabel: `Y${y}`,
        principal: formatCurrency(n(monthly) * 12, currency, 0),
        interest: formatCurrency(interestGained, currency, 0),
        balance: formatCurrency(endBal, currency, 0),
      })
      bal = endBal
    }
    return rows
  }, [savings, monthly, rate, years, currency])

  const pdfSpec = {
    title: 'Retirement Calculator',
    kicker: 'Finance',
    description: 'Project your nest egg from current savings plus monthly contributions, then apply the 4% withdrawal rule.',
    inputs: [
      { label: 'Current Age', value: `${currentAge} yrs` },
      { label: 'Retire Age', value: `${retireAge} yrs` },
      { label: 'Current Savings', value: `${currencySymbol(currency)}${n(savings).toLocaleString()}` },
      { label: 'Monthly Contribution', value: `${currencySymbol(currency)}${n(monthly).toLocaleString()}` },
      { label: 'Annual Return', value: `${rate}% p.a.` },
      { label: 'Withdrawal Rate', value: `${withdrawal}%` },
      { label: 'Currency', value: currency },
    ],
    resultLabel: 'Retirement Nest Egg',
    resultValue: formatCurrency(corpus, currency),
    resultSub: `${years} years of growth · ${formatCurrency(monthlyWithdrawal, currency)}/mo income`,
    breakdown: [
      { label: 'FV of Current Savings', value: formatCurrency(fvSavings, currency), sub: `From ${formatCurrency(n(savings), currency)} today` },
      { label: 'FV of Contributions', value: formatCurrency(fvAnnuity, currency), sub: `${formatCurrency(n(monthly), currency)}/mo for ${years} yrs` },
      { label: 'Annual Withdrawal', value: formatCurrency(annualWithdrawal, currency), highlight: true },
      { label: 'Monthly Withdrawal', value: formatCurrency(monthlyWithdrawal, currency) },
      { label: 'Years of Payout', value: isFinite(yearsOfWithdrawal) ? `${formatNumber(yearsOfWithdrawal, 1)} yrs` : '∞', sub: 'Corpus ÷ annual withdrawal' },
    ],
    schedule: yearlySchedule,
    scheduleTitle: 'YEARLY GROWTH PROJECTION',
    currencySymbol: currencySymbol(currency),
    filename: `retirement-${currentAge}-to-${retireAge}`,
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <PiggyBank className="w-5 h-5 text-[var(--palm-accent)]" />
          Retirement
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Project your nest egg from current savings plus monthly contributions, then apply the 4% withdrawal rule.
      </p>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Current Age" suffix="yrs" value={currentAge} onChange={setCurrentAge} />
          <Field label="Retire Age" suffix="yrs" value={retireAge} onChange={setRetireAge} />
        </div>
        <Field label="Current Savings" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={savings} onChange={setSavings} />
        <Field label="Monthly Contribution" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={monthly} onChange={setMonthly} />
        <Field label="Annual Return" suffix="% p.a." value={rate} onChange={setRate} />
        <Field label="Withdrawal Rate" suffix="%" value={withdrawal} onChange={setWithdrawal} />

        <CurrencySelect value={currency} onChange={(c) => { haptic('select'); setCurrency(c) }} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Nest Egg"
          value={formatCurrency(corpus, currency)}
          sub={`${years} years of growth · ${formatCurrency(monthlyWithdrawal, currency)}/mo income`}
        />
        <div className="px-1">
          <ResultRow
            label="FV of Current Savings"
            value={formatCurrency(fvSavings, currency)}
            sub={`From ${formatCurrency(n(savings), currency)} today`}
          />
          <ResultRow
            label="FV of Contributions"
            value={formatCurrency(fvAnnuity, currency)}
            sub={`${formatCurrency(n(monthly), currency)}/mo for ${years} yrs`}
          />
          <ResultRow
            label="Annual Withdrawal"
            value={formatCurrency(annualWithdrawal, currency)}
            highlight
          />
          <ResultRow
            label="Monthly Withdrawal"
            value={formatCurrency(monthlyWithdrawal, currency)}
          />
          <ResultRow
            label="Years of Payout"
            value={isFinite(yearsOfWithdrawal) ? `${formatNumber(yearsOfWithdrawal, 1)} yrs` : '∞'}
            sub="Corpus ÷ annual withdrawal"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end">
        <ExportButtons pdf={pdfSpec} csv={{
          title: 'Retirement Calculator',
          inputs: pdfSpec.inputs,
          breakdown: pdfSpec.breakdown,
          schedule: pdfSpec.schedule,
          filename: pdfSpec.filename,
        }} />
      </div>
    </PalmCard>
  )
}
