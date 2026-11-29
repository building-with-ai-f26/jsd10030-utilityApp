import * as React from 'react'
import { cashback } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { Gift } from 'lucide-react'

const QUICK = [1, 1.5, 2, 3, 5, 10]

export function CashbackCalc() {
  const [spend, setSpend] = React.useState('1000')
  const [rate, setRate] = React.useState('5')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setSpend('1000')
    setRate('5')
    setCurrency(getPreferredCurrency('USD'))
  }

  const { earned, netCost } = cashback(n(spend), n(rate))

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <Gift className="w-5 h-5 text-[var(--palm-accent)]" />
          Cashback
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        How much cashback you earn on a purchase and the effective net cost after the rebate.
      </p>

      <div className="space-y-3">
        <Field
          label="Purchase Amount"
          prefix={currencySymbol(currency)} flag={currencyFlag(currency)}
          value={spend}
          onChange={setSpend}
        />

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-medium">Cashback Rate</span>
            <span className="text-[11px] text-muted-foreground tabular-nums">{rate}%</span>
          </div>
          <div className="grid grid-cols-6 gap-1.5 mb-2">
            {QUICK.map((q) => (
              <button
                key={q}
                onClick={() => setRate(String(q))}
                className={
                  'palm-btn-ghost palm-pressable text-xs py-1.5 ' +
                  (n(rate) === q ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {q}%
              </button>
            ))}
          </div>
          <Field label="" suffix="%" value={rate} onChange={setRate} />
        </div>

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Cashback Earned"
          value={formatCurrency(earned, currency)}
          sub={`${formatNumber(n(rate), 2)}% on a ${formatCurrency(n(spend), currency)} purchase`}
        />
        <div className="px-1">
          <ResultRow label="Purchase Amount" value={formatCurrency(n(spend), currency)} />
          <ResultRow label="Cashback Rate" value={`${formatNumber(n(rate), 2)}%`} />
          <ResultRow label="Cashback Earned" value={formatCurrency(earned, currency)} highlight />
          <ResultRow label="Net Cost" value={formatCurrency(netCost, currency)} />
        </div>
      </div>
    </PalmCard>
  )
}
