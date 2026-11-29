import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { addTax, extractTax, formatCurrency, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { Receipt } from 'lucide-react'

const RATES = [0, 3, 5, 8, 12, 18, 25, 28]

const GST_MODE_KEY = 'calc-gst-mode'
const GST_MODES: ('add' | 'extract')[] = ['add', 'extract']

export function GstCalc() {
  const [amount, setAmount] = React.useState('1000')
  const [rate, setRate] = React.useState('18')
  const [mode, setMode] = React.useState<'add' | 'extract'>(() => {
    if (typeof window === 'undefined') return 'add'
    try {
      const v = catalogSession.getItem(GST_MODE_KEY) as 'add' | 'extract' | null
      return v && GST_MODES.includes(v) ? v : 'add'
    } catch { return 'add' }
  })
  React.useEffect(() => { try { catalogSession.setItem(GST_MODE_KEY, mode) } catch {} }, [mode])
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setAmount('1000')
    setRate('18')
    setMode('add')
    setCurrency(getPreferredCurrency('USD'))
  }

  // Compute base / tax / total separately for each mode so TypeScript can
  // narrow the union of addTax and extractTax return types correctly.
  let base: number
  let tax: number
  let total: number
  if (mode === 'add') {
    const r = addTax(n(amount), n(rate))
    base = n(amount)
    tax = r.tax
    total = r.total
  } else {
    const r = extractTax(n(amount), n(rate))
    base = r.amount
    tax = r.tax
    total = n(amount)
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Tax">
        <span className="flex items-center gap-2">
          <Receipt className="w-5 h-5 text-[var(--palm-accent)]" />
          GST / VAT Calculator
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Add tax to a base amount, or extract tax from a tax-inclusive total.
      </p>

      <div className="grid grid-cols-2 gap-1.5 mb-4">
        <button
          onClick={() => setMode('add')}
          className={
            'palm-btn-ghost palm-pressable text-sm py-2 px-3 ' +
            (mode === 'add' ? 'ring-2 ring-[var(--palm-accent)]' : '')
          }
        >
          Add Tax
        </button>
        <button
          onClick={() => setMode('extract')}
          className={
            'palm-btn-ghost palm-pressable text-sm py-2 px-3 ' +
            (mode === 'extract' ? 'ring-2 ring-[var(--palm-accent)]' : '')
          }
        >
          Extract Tax
        </button>
      </div>

      <div className="space-y-3">
        <Field
          label={mode === 'add' ? 'Net Amount' : 'Gross Amount'}
          prefix={currencySymbol(currency)} flag={currencyFlag(currency)}
          value={amount}
          onChange={setAmount}
          hint={mode === 'add' ? 'Before tax' : 'Tax-inclusive'}
        />

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-medium">Tax Rate</span>
            <span className="text-[11px] text-muted-foreground tabular-nums">{rate}%</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 mb-2">
            {RATES.map((r) => (
              <button
                key={r}
                onClick={() => setRate(String(r))}
                className={
                  'palm-btn-ghost palm-pressable text-xs py-1.5 ' +
                  (n(rate) === r ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {r}%
              </button>
            ))}
          </div>
          <Field label="" value={rate} onChange={setRate} suffix="%" />
        </div>

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label={mode === 'add' ? 'Gross Total' : 'Net Amount'}
          value={formatCurrency(mode === 'add' ? total : base, currency)}
          sub={`${mode === 'add' ? 'Including' : 'Excluding'} ${rate}% tax`}
        />
        <div className="px-1">
          <ResultRow label="Base Amount" value={formatCurrency(base, currency)} />
          <ResultRow label="Tax Amount" value={formatCurrency(tax, currency)} highlight />
          <ResultRow label="Gross Total" value={formatCurrency(total, currency)} />
          <ResultRow label="Effective Rate" value={`${formatNumber(n(rate), 2)}%`} />
        </div>
      </div>
    </PalmCard>
  )
}

function formatNumber(v: number, d = 2): string {
  if (!isFinite(v)) return '0'
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: d }).format(v)
}
