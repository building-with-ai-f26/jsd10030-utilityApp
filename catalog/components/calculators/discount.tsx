import * as React from 'react'
import { formatNumber, n } from '@/lib/calc'
import { currencySymbol } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Tags } from 'lucide-react'

const DISCOUNTS = [5, 10, 15, 20, 25, 30, 40, 50]

export function DiscountCalc() {
  const [price, setPrice] = React.useState('200')
  const [discount, setDiscount] = React.useState('25')
  const [extraOff, setExtraOff] = React.useState('0')
  const [qty, setQty] = React.useState('1')
  // getPreferredCurrency is imported for parity with other calculators (no currency state here).
  void getPreferredCurrency

  const reset = () => {
    setPrice('200')
    setDiscount('25')
    setExtraOff('0')
    setQty('1')
  }

  const base = n(price) * Math.max(1, n(qty))
  const afterFirst = base * (1 - n(discount) / 100)
  const final = afterFirst * (1 - n(extraOff) / 100)
  const saved = base - final
  const effectiveDiscount = base > 0 ? (saved / base) * 100 : 0
  const unitPrice = final / Math.max(1, n(qty))

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Shopping">
        <span className="flex items-center gap-2">
          <Tags className="w-5 h-5 text-[var(--palm-accent)]" />
          Discount Calculator
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Stack two discounts, factor in quantity, and find the effective saving — useful for sale-day shopping.
      </p>

      <div className="space-y-3">
        <Field label="List Price" prefix={currencySymbol('USD')} value={price} onChange={setPrice} suffix="each" />
        <Field label="Quantity" value={qty} onChange={setQty} suffix="×" />

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-medium">Primary Discount</span>
            <span className="text-[11px] text-muted-foreground tabular-nums">{discount}%</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 mb-2">
            {DISCOUNTS.slice(0, 8).map((d) => (
              <button
                key={d}
                onClick={() => setDiscount(String(d))}
                className={
                  'palm-btn-ghost palm-pressable text-xs py-1.5 ' +
                  (n(discount) === d ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {d}%
              </button>
            ))}
          </div>
          <Field label="" value={discount} onChange={setDiscount} suffix="%" />
        </div>

        <Field label="Extra / Coupon Discount" suffix="%" value={extraOff} onChange={setExtraOff} hint="Stacked on top" />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="You Pay"
          value={`$${formatNumber(final, 2)}`}
          sub={`Effective ${formatNumber(effectiveDiscount, 1)}% off · ${qty} unit(s)`}
        />
        <div className="px-1">
          <ResultRow label="List Total" value={`$${formatNumber(base, 2)}`} />
          <ResultRow label="After First Discount" value={`$${formatNumber(afterFirst, 2)}`} />
          <ResultRow label="You Saved" value={`$${formatNumber(saved, 2)}`} highlight />
          <ResultRow label="Per Unit Price" value={`$${formatNumber(unitPrice, 2)}`} />
          <ResultRow label="Effective Discount" value={`${formatNumber(effectiveDiscount, 2)}%`} />
        </div>
      </div>
    </PalmCard>
  )
}
