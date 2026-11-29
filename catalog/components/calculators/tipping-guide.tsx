import * as React from 'react'
import { TIPPING_COUNTRIES, type TippingCountry } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { HandCoins } from 'lucide-react'

const CUSTOM_LABEL: Record<TippingCountry['custom'], string> = {
  expected: 'Expected',
  common: 'Common',
  optional: 'Optional',
  service_included: 'Service Included',
  not_expected: 'Not Expected',
}

const CUSTOM_COLOR: Record<TippingCountry['custom'], string> = {
  expected: 'text-amber-500',
  common: 'text-emerald-600',
  optional: 'text-muted-foreground',
  service_included: 'text-blue-500',
  not_expected: 'text-rose-500',
}

const QUICK_BILL = [10, 25, 50, 75, 100, 150, 200, 250]

export function TippingGuideCalc() {
  const [countryCode, setCountryCode] = React.useState('US')
  const [bill, setBill] = React.useState('')
  const [tipInput, setTipPct] = React.useState('')
  const tipPct = tipInput || '18'
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setCountryCode('US')
    setBill('')
    setTipPct('')
    setCurrency(getPreferredCurrency('USD'))
  }

  const country = TIPPING_COUNTRIES.find((c) => c.code === countryCode) ?? TIPPING_COUNTRIES[0]
  const billNum = n(bill)
  const tipNum = (billNum * n(tipPct)) / 100
  const total = billNum + tipNum

  const applyCountryRate = () => {
    if (country.rateRange) {
      // Use the midpoint of the typical range as a suggested tip.
      const mid = (country.rateRange[0] + country.rateRange[1]) / 2
      setTipPct(String(Math.round(mid * 10) / 10))
    } else {
      setTipPct('0')
    }
  }

  return (
    <PalmCard className="palm-page-enter p-5 tipping-fields">
      <SectionTitle kicker="Travel">
        <span className="flex items-center gap-2">
          <HandCoins className="w-5 h-5 text-[var(--palm-accent)]" />
          Tipping Guide
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Find out what to tip in 30 popular countries, then size the tip and total for your bill.
      </p>

      <label className="block mb-3">
        <div className="text-sm font-medium mb-1.5">Country</div>
        <select
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
          className="palm-input w-full h-11 px-3 py-2 text-base font-medium"
        >
          {TIPPING_COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.country}
            </option>
          ))}
        </select>
      </label>

      <div className="palm-btn-ghost px-3 py-3 mb-4">
        <div className="flex items-baseline justify-between mb-1">
          <div className="text-sm font-semibold">{country.country}</div>
          <div className={'text-xs font-semibold ' + (CUSTOM_COLOR[country.custom] ?? '')}>
            {CUSTOM_LABEL[country.custom]}
          </div>
        </div>
        <div className="text-sm tabular-nums">
          {country.rateRange
            ? `Typical tip ${formatNumber(country.rateRange[0], 0)}–${formatNumber(country.rateRange[1], 0)}%`
            : 'No percentage tip expected'}
        </div>
        <p className="text-[11px] text-muted-foreground leading-relaxed mt-1">{country.notes}</p>
      </div>

      {/* Bill calculator */}
      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
        Bill Calculator
      </div>

      <div className="space-y-3">
        <Field
          label="Bill Amount"
          prefix={currencySymbol(currency)} flag={currencyFlag(currency)}
          value={bill} placeholder="0.00"
          onChange={setBill}
        />

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-medium">Tip %</span>
            <button
              onClick={applyCountryRate}
              className="text-[11px] palm-btn-ghost palm-pressable px-2 py-0.5 text-[var(--palm-accent)]"
              title="Apply this country's typical tip"
            >
              Use country rate
            </button>
          </div>
          <div className="grid grid-cols-4 gap-1.5 mb-2">
            {QUICK_BILL.map((q) => (
              <button
                key={q}
                onClick={() => setTipPct(String(q))}
                className={
                  'palm-btn-ghost palm-pressable text-xs py-1.5 ' +
                  (n(tipPct) === q ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {q}%
              </button>
            ))}
          </div>
          <Field label="Custom tip" placeholder="18" value={tipInput} onChange={setTipPct} suffix="%" />
        </div>

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      {bill.trim() ? <div className="mt-5">
        <PalmDisplay
          label="Total (with tip)"
          value={formatCurrency(total, currency)}
          sub={`Tip ${formatCurrency(tipNum, currency)} on ${formatCurrency(billNum, currency)}`}
        />
        <div className="px-1">
          <ResultRow label="Country" value={country.country} />
          <ResultRow label="Custom" value={CUSTOM_LABEL[country.custom]} />
          <ResultRow
            label="Expected Range"
            value={country.rateRange ? `${formatNumber(country.rateRange[0], 0)}–${formatNumber(country.rateRange[1], 0)}%` : '—'}
          />
          <ResultRow label="Bill" value={formatCurrency(billNum, currency)} />
          <ResultRow
            label="Tip"
            value={`${formatCurrency(tipNum, currency)} (${formatNumber(n(tipPct), 2)}%)`}
            highlight
          />
          <ResultRow label="Total" value={formatCurrency(total, currency)} highlight />
        </div>
      </div> : <p className="mt-5 text-sm text-muted-foreground">Enter a bill amount to see your result.</p>}
    </PalmCard>
  )
}
