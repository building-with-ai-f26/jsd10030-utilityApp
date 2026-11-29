import * as React from 'react'
import { markup } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { Tag } from 'lucide-react'

const QUICK = [10, 15, 20, 25, 30, 50, 75, 100]

export function MarkupCalc() {
  const [cost, setCost] = React.useState('100')
  const [markupPct, setMarkupPct] = React.useState('40')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setCost('100')
    setMarkupPct('40')
    setCurrency(getPreferredCurrency('USD'))
  }

  const { sellingPrice, margin } = markup(n(cost), n(markupPct))
  const profit = sellingPrice - n(cost)

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Business">
        <span className="flex items-center gap-2">
          <Tag className="w-5 h-5 text-[var(--palm-accent)]" />
          Markup Calculator
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Set the cost and a markup percentage to compute the selling price and the resulting profit margin.
      </p>

      <div className="space-y-3">
        <Field label="Cost" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={cost} onChange={setCost} />

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-medium">Markup</span>
            <span className="text-[11px] text-muted-foreground tabular-nums">{markupPct}%</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 mb-2">
            {QUICK.map((q) => (
              <button
                key={q}
                onClick={() => setMarkupPct(String(q))}
                className={
                  'palm-btn-ghost palm-pressable text-xs py-1.5 ' +
                  (n(markupPct) === q ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {q}%
              </button>
            ))}
          </div>
          <Field label="" value={markupPct} onChange={setMarkupPct} suffix="%" />
        </div>

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Selling Price"
          value={formatCurrency(sellingPrice, currency)}
          sub={`Cost ${formatCurrency(n(cost), currency)} + ${formatNumber(n(markupPct), 2)}% markup`}
        />
        <div className="px-1">
          <ResultRow label="Cost" value={formatCurrency(n(cost), currency)} />
          <ResultRow label="Markup Applied" value={`${formatNumber(n(markupPct), 2)}%`} />
          <ResultRow label="Profit" value={formatCurrency(profit, currency)} highlight />
          <ResultRow
            label="Resulting Margin"
            value={`${formatNumber(margin, 2)}%`}
            sub="Profit ÷ selling price"
            highlight
          />
        </div>
      </div>
    </PalmCard>
  )
}
