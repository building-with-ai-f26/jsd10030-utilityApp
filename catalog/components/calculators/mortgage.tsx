import * as React from 'react'
import { mortgage } from '@/lib/extra'
import { emi, formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ExportButtons } from '@/components/palm/export-buttons'
import { haptic } from '@/lib/haptic'
import { Home as HomeIcon } from 'lucide-react'

export function MortgageCalc() {
  const [price, setPrice] = React.useState('400000')
  const [downPct, setDownPct] = React.useState('20')
  const [rate, setRate] = React.useState('6.5')
  const [term, setTerm] = React.useState('30')
  const [propTax, setPropTax] = React.useState('1.2')
  const [insurance, setInsurance] = React.useState('1500')
  const [pmi, setPmi] = React.useState('0.5')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setPrice('400000')
    setDownPct('20')
    setRate('6.5')
    setTerm('30')
    setPropTax('1.2')
    setInsurance('1500')
    setPmi('0.5')
    setCurrency(getPreferredCurrency('USD'))
  }

  const downPayment = (n(price) * n(downPct)) / 100

  const {
    loan,
    ltv,
    principalAndInterest,
    monthlyTax,
    monthlyInsurance,
    monthlyPmi,
    totalMonthly,
    totalPaid,
    totalInterest,
  } = mortgage(
    n(price),
    downPayment,
    n(rate),
    n(term),
    n(propTax),
    n(insurance),
    n(pmi),
  )

  // Build amortization schedule for the P&I portion of the mortgage.
  const months = Math.max(1, Math.round(n(term) * 12))
  const { schedule } = emi(loan, n(rate), months)

  const pdfSpec = {
    title: 'Mortgage Calculator',
    kicker: 'Finance',
    description: 'Full PITI payment — principal, interest, property tax, insurance, and PMI when LTV > 80%.',
    inputs: [
      { label: 'Home Price', value: `${currencySymbol(currency)}${n(price).toLocaleString()}` },
      { label: 'Down Payment', value: `${downPct}% (${currencySymbol(currency)}${downPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })})` },
      { label: 'Interest Rate', value: `${rate}% p.a.` },
      { label: 'Term', value: `${term} years` },
      { label: 'Property Tax', value: `${propTax}% / yr` },
      { label: 'Insurance', value: `${currencySymbol(currency)}${n(insurance).toLocaleString()} / yr` },
      { label: 'PMI Rate', value: `${pmi}%` },
      { label: 'Currency', value: currency },
    ],
    resultLabel: 'Monthly Payment (PITI)',
    resultValue: formatCurrency(totalMonthly, currency),
    resultSub: `P&I ${formatCurrency(principalAndInterest, currency)} · LTV ${formatNumber(ltv * 100, 1)}%`,
    breakdown: [
      { label: 'Loan Amount', value: formatCurrency(loan, currency) },
      { label: 'Down Payment', value: formatCurrency(downPayment, currency) },
      { label: 'Principal & Interest', value: formatCurrency(principalAndInterest, currency) },
      { label: 'Property Tax / mo', value: formatCurrency(monthlyTax, currency) },
      { label: 'Insurance / mo', value: formatCurrency(monthlyInsurance, currency) },
      { label: 'PMI / mo', value: monthlyPmi > 0 ? formatCurrency(monthlyPmi, currency) : '—', sub: ltv > 0.8 ? 'Active (LTV > 80%)' : 'Not required' },
      { label: 'Total Interest', value: formatCurrency(totalInterest, currency), highlight: true },
      { label: 'Total Paid', value: formatCurrency(totalPaid, currency) },
    ],
    schedule: schedule.map((row) => ({
      period: row.month,
      periodLabel: `M${row.month}`,
      principal: formatCurrency(row.principal, currency, 0),
      interest: formatCurrency(row.interest, currency, 0),
      balance: formatCurrency(row.balance, currency, 0),
    })),
    scheduleTitle: 'AMORTIZATION SCHEDULE (P&I ONLY)',
    currencySymbol: currencySymbol(currency),
    filename: `mortgage-${term}yr-${rate}pct`,
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <HomeIcon className="w-5 h-5 text-[var(--palm-accent)]" />
          Mortgage
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Full PITI payment — principal, interest, property tax, insurance, and PMI when LTV &gt; 80%.
      </p>

      <div className="space-y-3">
        <Field label="Home Price" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={price} onChange={setPrice} />
        <Field label="Down Payment" suffix="%" value={downPct} onChange={setDownPct} />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Rate" suffix="% p.a." value={rate} onChange={setRate} />
          <Field label="Term" suffix="years" value={term} onChange={setTerm} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Property Tax" suffix="%/yr" value={propTax} onChange={setPropTax} />
          <Field label="Insurance" suffix="/yr" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={insurance} onChange={setInsurance} />
        </div>
        <Field label="PMI Rate" suffix="%" value={pmi} onChange={setPmi} />

        <CurrencySelect value={currency} onChange={(c) => { haptic('select'); setCurrency(c) }} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Monthly Payment"
          value={formatCurrency(totalMonthly, currency)}
          sub={`P&I ${formatCurrency(principalAndInterest, currency)} · LTV ${formatNumber(ltv * 100, 1)}%`}
        />
        <div className="px-1">
          <ResultRow label="Loan Amount" value={formatCurrency(loan, currency)} />
          <ResultRow label="Down Payment" value={formatCurrency(downPayment, currency)} />
          <ResultRow
            label="Principal & Interest"
            value={formatCurrency(principalAndInterest, currency)}
          />
          <ResultRow label="Property Tax / mo" value={formatCurrency(monthlyTax, currency)} />
          <ResultRow label="Insurance / mo" value={formatCurrency(monthlyInsurance, currency)} />
          <ResultRow
            label="PMI / mo"
            value={monthlyPmi > 0 ? formatCurrency(monthlyPmi, currency) : '—'}
            sub={ltv > 0.8 ? 'Active (LTV > 80%)' : 'Not required'}
          />
          <ResultRow label="Total Interest" value={formatCurrency(totalInterest, currency)} highlight />
          <ResultRow label="Total Paid" value={formatCurrency(totalPaid, currency)} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end">
        <ExportButtons pdf={pdfSpec} csv={{
          title: 'Mortgage Calculator',
          inputs: pdfSpec.inputs,
          breakdown: pdfSpec.breakdown,
          schedule: pdfSpec.schedule,
          filename: pdfSpec.filename,
        }} />
      </div>
    </PalmCard>
  )
}
