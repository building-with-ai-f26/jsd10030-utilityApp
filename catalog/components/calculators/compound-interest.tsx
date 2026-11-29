import * as React from 'react'
import {
  compoundInterest,
  formatCurrency,
  formatNumber,
  n,
} from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { ExportButtons } from '@/components/palm/export-buttons'
import { haptic } from '@/lib/haptic'
import { Percent, TrendingUp, Layers } from 'lucide-react'

const FREQ = [
  { label: 'Yearly', value: '1' },
  { label: 'Half-yearly', value: '2' },
  { label: 'Quarterly', value: '4' },
  { label: 'Monthly', value: '12' },
  { label: 'Daily', value: '365' },
]

export function CompoundInterestCalc() {
  const [principal, setPrincipal] = React.useState('10000')
  const [rate, setRate] = React.useState('8')
  const [years, setYears] = React.useState('5')
  const [freq, setFreq] = React.useState('12')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setPrincipal('10000')
    setRate('8')
    setYears('5')
    setFreq('12')
    setCurrency(getPreferredCurrency('USD'))
  }

  const { amount, interest } = compoundInterest(
    n(principal),
    n(rate),
    n(freq),
    n(years),
  )

  // Year-by-year compounding schedule for the PDF.
  const yearlySchedule = React.useMemo(() => {
    const p = n(principal)
    const r = n(rate) / 100
    const f = n(freq)
    let prev = p
    const rows: { period: number; periodLabel: string; principal: string; interest: string; balance: string }[] = []
    for (let y = 1; y <= Math.max(1, Math.round(n(years))); y++) {
      const startBal = prev
      const endBal = p * Math.pow(1 + r / f, f * y)
      const yearInterest = endBal - startBal
      rows.push({
        period: y,
        periodLabel: `Y${y}`,
        principal: formatCurrency(0, currency, 0), // no contributions — show 0
        interest: formatCurrency(yearInterest, currency, 0),
        balance: formatCurrency(endBal, currency, 0),
      })
      prev = endBal
    }
    return rows
  }, [principal, rate, freq, years, currency])

  const pdfSpec = {
    title: 'Compound Interest Calculator',
    kicker: 'Investment',
    description: 'Compute the maturity value of an investment using the formula A = P (1 + r/n)^(nt).',
    inputs: [
      { label: 'Principal', value: `${currencySymbol(currency)}${n(principal).toLocaleString()}` },
      { label: 'Annual Rate', value: `${rate}% p.a.` },
      { label: 'Time', value: `${years} years` },
      { label: 'Compounding', value: `${freq}× / yr (${FREQ.find((f) => f.value === freq)?.label ?? freq})` },
      { label: 'Currency', value: currency },
    ],
    resultLabel: 'Maturity Value',
    resultValue: formatCurrency(amount, currency),
    resultSub: `Invested ${formatCurrency(n(principal), currency)} for ${years} years at ${rate}% compounded ${FREQ.find((f) => f.value === freq)?.label?.toLowerCase()}`,
    breakdown: [
      { label: 'Principal Invested', value: formatCurrency(n(principal), currency) },
      { label: 'Total Interest Earned', value: formatCurrency(interest, currency), highlight: true },
      { label: 'Growth Multiple', value: `${formatNumber(amount / Math.max(n(principal), 1), 2)}×`, sub: 'Maturity ÷ Principal' },
    ],
    schedule: yearlySchedule,
    scheduleTitle: 'YEARLY GROWTH (BALANCE × COMPOUNDING)',
    currencySymbol: currencySymbol(currency),
    filename: `compound-interest-${years}yr-${rate}pct`,
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Investment">
        <span className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-[var(--palm-accent)]" />
          Compound Int.
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Compute the maturity value of an investment using the formula A = P (1 + r/n)<sup>nt</sup>.
      </p>

      <div className="space-y-3">
        <Field label="Principal" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={principal} onChange={setPrincipal} />
        <Field label="Annual Rate" suffix="% p.a." value={rate} onChange={setRate} />
        <Field label="Time" suffix="years" value={years} onChange={setYears} />

        <label className="block">
          <div className="text-sm font-medium mb-1.5">Compounding Frequency</div>
          <div className="grid grid-cols-5 gap-1">
            {FREQ.map((f) => (
              <button
                key={f.value}
                onClick={() => { haptic('select'); setFreq(f.value) }}
                className={
                  'palm-btn-ghost palm-pressable text-[11px] py-1.5 px-1 text-center ' +
                  (freq === f.value ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        </label>

        <CurrencySelect value={currency} onChange={(c) => { haptic('select'); setCurrency(c) }} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Maturity Value"
          value={formatCurrency(amount, currency)}
          sub={`Invested ${formatCurrency(n(principal), currency)} for ${years} years at ${rate}% compounded ${FREQ.find((f) => f.value === freq)?.label?.toLowerCase()}`}
        />
        <div className="px-1">
          <ResultRow
            label="Principal Invested"
            value={formatCurrency(n(principal), currency)}
          />
          <ResultRow
            label="Total Interest Earned"
            value={formatCurrency(interest, currency)}
            highlight
          />
          <ResultRow
            label="Growth Multiple"
            value={`${formatNumber(amount / Math.max(n(principal), 1), 2)}×`}
            sub="Maturity ÷ Principal"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end">
        <ExportButtons pdf={pdfSpec} csv={{
          title: 'Compound Interest Calculator',
          inputs: pdfSpec.inputs,
          breakdown: pdfSpec.breakdown,
          schedule: pdfSpec.schedule,
          filename: pdfSpec.filename,
        }} />
      </div>
    </PalmCard>
  )
}
