import * as React from 'react'
import { incomeTax, type TaxSlab } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { Landmark } from 'lucide-react'

type Preset = 'US' | 'India' | 'UK' | 'Generic'

const PRESETS: Record<Preset, { label: string; slabs: TaxSlab[]; currency: string }> = {
  US: {
    label: 'United States (2024 single filer)',
    currency: 'USD',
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
    slabs: [
      { upTo: 10000, rate: 10 },
      { upTo: 50000, rate: 20 },
      { upTo: Infinity, rate: 30 },
    ],
  },
}

export function IncomeTaxCalc() {
  const [income, setIncome] = React.useState('75000')
  const [preset, setPreset] = React.useState<Preset>('US')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setIncome('75000')
    setPreset('US')
    setCurrency(getPreferredCurrency('USD'))
  }

  const active = PRESETS[preset]
  const slabs = active.slabs
  const { tax, effectiveRate, marginalRate } = incomeTax(n(income), slabs)
  const netIncome = n(income) - tax

  // Build the slab breakdown for display.
  const breakdown = slabs.map((slab, i) => {
    const cap = isFinite(slab.upTo) ? slab.upTo : Infinity
    const lowerBound = i > 0 ? (isFinite(slabs[i - 1].upTo) ? slabs[i - 1].upTo : 0) : 0
    const taxable = Math.max(0, Math.min(n(income), cap) - lowerBound)
    const slabTax = (taxable * slab.rate) / 100
    return { slab, taxable, slabTax }
  })

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <Landmark className="w-5 h-5 text-[var(--palm-accent)]" />
          Income Tax
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Explore historical example brackets or enter your own rates. Includes only the income and slabs shown.
      </p>

      <div className="space-y-3">
        <Field label="Annual Income" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={income} onChange={setIncome} />

        <label className="block">
          <div className="text-sm font-medium mb-1.5">Tax Slab Preset</div>
          <select
            value={preset}
            onChange={(e) => {
              const p = e.target.value as Preset
              setPreset(p)
              setCurrency(PRESETS[p].currency)
            }}
            className="palm-input w-full h-11 px-3 py-2 text-base font-medium"
          >
            {(Object.keys(PRESETS) as Preset[]).map((p) => (
              <option key={p} value={p}>{PRESETS[p].label}</option>
            ))}
          </select>
        </label>

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Tax Owed"
          value={formatCurrency(tax, currency)}
          sub={`Effective ${formatNumber(effectiveRate, 2)}% · Marginal ${formatNumber(marginalRate, 1)}% bracket`}
        />
        <div className="px-1">
          <ResultRow label="Gross Income" value={formatCurrency(n(income), currency)} />
          <ResultRow label="Total Tax" value={formatCurrency(tax, currency)} highlight />
          <ResultRow label="Net Income" value={formatCurrency(netIncome, currency)} />
          <ResultRow label="Effective Rate" value={`${formatNumber(effectiveRate, 2)}%`} />
          <ResultRow label="Marginal Rate" value={`${formatNumber(marginalRate, 1)}%`} />
        </div>
      </div>

      <div className="mt-5">
        <div className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
          Slab Breakdown
        </div>
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="grid grid-cols-4 bg-muted/50 text-[10px] font-semibold uppercase tracking-wide px-2 py-1.5">
            <div>Bracket</div>
            <div className="text-right">Rate</div>
            <div className="text-right">Taxable</div>
            <div className="text-right">Tax</div>
          </div>
          {breakdown.map((row, i) => (
            <div
              key={i}
              className="grid grid-cols-4 px-2 py-1.5 text-xs tabular-nums border-t border-border/50"
            >
              <div className="font-medium">
                {isFinite(row.slab.upTo)
                  ? `Up to ${formatCurrency(row.slab.upTo, currency, 0)}`
                  : `Above ${formatCurrency(slabs[i - 1]?.upTo ?? 0, currency, 0)}`}
              </div>
              <div className="text-right">{formatNumber(row.slab.rate, 1)}%</div>
              <div className="text-right">{formatCurrency(row.taxable, currency, 0)}</div>
              <div className="text-right text-[var(--palm-accent-bright)]">
                {formatCurrency(row.slabTax, currency, 0)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PalmCard>
  )
}
