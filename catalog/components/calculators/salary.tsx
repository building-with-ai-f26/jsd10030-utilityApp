import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { paycheck, salary, type TaxSlab } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { BadgeDollarSign } from 'lucide-react'

type Preset = 'US' | 'India' | 'UK' | 'Generic'
type Frequency = 'monthly' | 'semimonthly' | 'biweekly' | 'weekly'

const PRESETS: Record<Preset, { label: string; slabs: TaxSlab[]; currency: string; stateRate: number; ss: number; md: number }> = {
  US: {
    label: 'United States (2024 single)',
    currency: 'USD',
    stateRate: 4.5,
    ss: 6.2,
    md: 1.45,
    slabs: [
      { upTo: 11600, rate: 10 },
      { upTo: 47150, rate: 12 },
      { upTo: 100525, rate: 22 },
      { upTo: 191950, rate: 24 },
      { upTo: 243725, rate: 32 },
      { upTo: 609350, rate: 35 },
      { upTo: Infinity, rate: 37 },
    ],
  },
  India: {
    label: 'India (FY 2024-25 new regime)',
    currency: 'INR',
    stateRate: 0,
    ss: 0,
    md: 0,
    slabs: [
      { upTo: 300000, rate: 0 },
      { upTo: 700000, rate: 5 },
      { upTo: 1000000, rate: 10 },
      { upTo: 1200000, rate: 15 },
      { upTo: 1500000, rate: 20 },
      { upTo: Infinity, rate: 30 },
    ],
  },
  UK: {
    label: 'United Kingdom (2024-25)',
    currency: 'GBP',
    stateRate: 0,
    ss: 8, // National Insurance (Class 1, employee)
    md: 0,
    slabs: [
      { upTo: 12570, rate: 0 },
      { upTo: 50270, rate: 20 },
      { upTo: 125140, rate: 40 },
      { upTo: Infinity, rate: 45 },
    ],
  },
  Generic: {
    label: 'Generic 3-slab progressive',
    currency: 'USD',
    stateRate: 5,
    ss: 0,
    md: 0,
    slabs: [
      { upTo: 10000, rate: 10 },
      { upTo: 50000, rate: 20 },
      { upTo: Infinity, rate: 30 },
    ],
  },
}

const FREQ_OPTIONS: { value: Frequency; label: string }[] = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'semimonthly', label: 'Semi-monthly' },
  { value: 'biweekly', label: 'Bi-weekly' },
  { value: 'weekly', label: 'Weekly' },
]

const SALARY_PRESET_KEY = 'calc-salary-preset'
const SALARY_PRESETS: Preset[] = ['US', 'India', 'UK', 'Generic']

export function SalaryCalc() {
  const [annual, setAnnual] = React.useState('75000')
  const [hoursPerWeek, setHoursPerWeek] = React.useState('40')
  const [weeksPerYear, setWeeksPerYear] = React.useState('52')
  const [preTaxPct, setPreTaxPct] = React.useState('5')
  const [postTaxPct, setPostTaxPct] = React.useState('2')
  const [preset, setPreset] = React.useState<Preset>(() => {
    if (typeof window === 'undefined') return 'US'
    try {
      const v = catalogSession.getItem(SALARY_PRESET_KEY) as Preset | null
      return v && SALARY_PRESETS.includes(v) ? v : 'US'
    } catch { return 'US' }
  })
  React.useEffect(() => { try { catalogSession.setItem(SALARY_PRESET_KEY, preset) } catch {} }, [preset])
  const [freq, setFreq] = React.useState<Frequency>('biweekly')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))
  const [currencyLocked, setCurrencyLocked] = React.useState(false)

  const reset = () => {
    setAnnual('75000')
    setHoursPerWeek('40')
    setWeeksPerYear('52')
    setPreTaxPct('5')
    setPostTaxPct('2')
    setPreset('US')
    setFreq('biweekly')
    setCurrency(getPreferredCurrency('USD'))
    setCurrencyLocked(false)
  }

  const active = PRESETS[preset]
  const grossAnnual = n(annual)
  const preTax = (grossAnnual * n(preTaxPct)) / 100
  const postTax = (grossAnnual * n(postTaxPct)) / 100

  const result = paycheck({
    grossAnnual,
    hoursPerWeek: n(hoursPerWeek),
    payFrequency: freq,
    preTaxDeductions: preTax,
    postTaxDeductions: postTax,
    socialSecurityRate: active.ss,
    medicareRate: active.md,
    federalSlabs: active.slabs,
    stateRate: active.stateRate,
  })

  // Salary conversions using weeksPerYear (not the hardcoded 52 inside salary()).
  const conversions = salary(grossAnnual, n(hoursPerWeek))
  const wpy = Math.max(1, n(weeksPerYear))
  const weekly = grossAnnual / wpy
  const daily = grossAnnual / (wpy * Math.max(1, Math.min(7, n(hoursPerWeek) > 0 ? 5 : 5)))
  const hourly = grossAnnual / (wpy * Math.max(1, n(hoursPerWeek)))

  const handlePresetChange = (p: Preset) => {
    setPreset(p)
    if (!currencyLocked) {
      setCurrency(PRESETS[p].currency)
    }
  }

  const handleCurrencyChange = (code: string) => {
    setCurrencyLocked(true)
    setCurrency(code)
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <BadgeDollarSign className="w-5 h-5 text-[var(--palm-accent)]" />
          Salary / Paycheck
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Full paycheck calculator — gross → pre-tax → payroll → income tax → post-tax → take-home, with gross conversions.
      </p>

      <div className="space-y-3">
        <Field
          label="Annual Gross Salary"
          prefix={currencySymbol(currency)} flag={currencyFlag(currency)}
          value={annual}
          onChange={setAnnual}
        />

        <div className="grid grid-cols-2 gap-3">
          <Field label="Hours / Week" value={hoursPerWeek} onChange={setHoursPerWeek} />
          <Field label="Weeks / Year" value={weeksPerYear} onChange={setWeeksPerYear} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Pre-tax Deductions" suffix="%" value={preTaxPct} onChange={setPreTaxPct} />
          <Field label="Post-tax Deductions" suffix="%" value={postTaxPct} onChange={setPostTaxPct} />
        </div>

        <label className="block">
          <div className="text-sm font-medium mb-1.5">Tax Preset</div>
          <select
            value={preset}
            onChange={(e) => handlePresetChange(e.target.value as Preset)}
            className="palm-input w-full h-11 px-3 py-2 text-base font-medium"
          >
            {(Object.keys(PRESETS) as Preset[]).map((p) => (
              <option key={p} value={p}>{PRESETS[p].label}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <div className="text-sm font-medium mb-1.5">Pay Frequency</div>
          <div className="grid grid-cols-4 gap-1">
            {FREQ_OPTIONS.map((f) => (
              <button
                key={f.value}
                onClick={() => setFreq(f.value)}
                className={
                  'palm-btn-ghost palm-pressable text-[11px] py-1.5 ' +
                  (freq === f.value ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        </label>

        <CurrencySelect value={currency} onChange={handleCurrencyChange} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Take-Home Pay"
          value={formatCurrency(result.netAnnual, currency)}
          sub={`${formatCurrency(result.netPerPay, currency)} per ${freq} · effective ${formatNumber(result.effectiveTaxRate, 2)}%`}
        />
        <div className="px-1">
          <ResultRow label="Gross Annual" value={formatCurrency(result.grossAnnual, currency)} />
          <ResultRow label="Pre-tax Deductions" value={formatCurrency(result.preTaxDeductions, currency)} />
          <ResultRow label="Social Security" value={formatCurrency(result.socialSecurity, currency)} />
          <ResultRow label="Medicare" value={formatCurrency(result.medicare, currency)} />
          <ResultRow label="Taxable Income" value={formatCurrency(result.taxableIncome, currency)} />
          <ResultRow label="Income Tax" value={formatCurrency(result.federalTax, currency)} />
          <ResultRow label={`State Tax (${formatNumber(active.stateRate, 1)}%)`} value={formatCurrency(result.stateTax, currency)} />
          <ResultRow label="Post-tax Deductions" value={formatCurrency(result.postTaxDeductions, currency)} />
          <ResultRow label="Net Annual" value={formatCurrency(result.netAnnual, currency)} highlight />
          <ResultRow label="Net per Pay" value={formatCurrency(result.netPerPay, currency)} highlight />
          <ResultRow label="Marginal Rate" value={`${formatNumber(result.marginalRate, 1)}%`} />
        </div>
      </div>

      <div className="mt-5">
        <div className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
          Gross Conversions
        </div>
        <div className="px-1">
          <ResultRow label="Monthly" value={formatCurrency(conversions.monthly, currency)} />
          <ResultRow label="Semi-monthly" value={formatCurrency(conversions.semimonthly, currency)} />
          <ResultRow label="Bi-weekly" value={formatCurrency(conversions.biweekly, currency)} />
          <ResultRow label="Weekly" value={formatCurrency(weekly, currency)} sub={`${wpy} weeks/yr`} />
          <ResultRow label="Daily" value={formatCurrency(daily, currency)} sub={`${n(hoursPerWeek)} hrs/wk`} />
          <ResultRow label="Hourly" value={formatCurrency(hourly, currency)} highlight />
        </div>
      </div>
    </PalmCard>
  )
}
