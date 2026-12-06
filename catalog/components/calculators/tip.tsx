import * as React from 'react'
import { formatCurrency, n, tip } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { Utensils } from 'lucide-react'

const QUICK = [10, 12, 15, 18, 20, 25]

export function TipCalc() {
  const [bill, setBill] = React.useState('')
  const [tipInput, setTipPct] = React.useState('')
  const tipPct = tipInput || '15'
  const [peopleInput, setPeople] = React.useState('')
  const people = peopleInput || '2'
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setBill('')
    setTipPct('')
    setPeople('')
    setCurrency(getPreferredCurrency('USD'))
  }

  const result = tip(bill, tipPct, people)

  return (
    <PalmCard className="palm-page-enter p-5 tipping-fields">
      <SectionTitle kicker="Dining">
        <span className="flex items-center gap-2">
          <Utensils className="w-5 h-5 text-[var(--palm-accent)]" />
          Tip Calculator
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Split the bill and tip fairly across any number of diners.
      </p>

      <div className="space-y-3">
        <Field label="Bill Amount" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={bill} placeholder="0.00" onChange={setBill} />

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-medium">Tip Percentage</span>
            <span className="text-[11px] text-muted-foreground tabular-nums">{tipPct}%</span>
          </div>
          <div className="grid grid-cols-6 gap-1.5 mb-2">
            {QUICK.map((q) => (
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
          <Field label="Custom tip" placeholder="15" value={tipInput} onChange={setTipPct} suffix="%" />
        </div>

        <Field label="Number of People" suffix="pax" value={peopleInput} placeholder="2" onChange={setPeople} />

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      {result ? <div className="mt-5">
        <PalmDisplay label="Per Person" value={result.shares.every(n => n === result.shares[0]) ? formatCurrency(result.shares[0], currency) : `${formatCurrency(Math.min(...result.shares), currency)} – ${formatCurrency(Math.max(...result.shares), currency)}`}
          sub="Exact-cent payments below add up to the grand total; first diners receive remainder cents."/>
        <ResultRow label="Bill Subtotal" value={formatCurrency(Number(bill), currency)}/>
        <ResultRow label="Tip Amount" value={formatCurrency(result.tipAmt, currency)}/>
        <ResultRow label="Grand Total" value={formatCurrency(result.total, currency)}/>
        {result.shares.map((amount, index) => <ResultRow key={index} label={`Diner ${index + 1}`} value={new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(amount)}/>)}
      </div> : <p role="status" className="mt-5">Enter a valid bill, tip from 0–100% and a positive whole number of people (up to 1,000).</p>}
    </PalmCard>
  )
}
