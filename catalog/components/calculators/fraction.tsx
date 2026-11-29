import * as React from 'react'
import {
  fractionAdd,
  fractionDiv,
  fractionMul,
  fractionSub,
  simplifyFraction,
  type Fraction,
} from '@/lib/extra'
import { formatNumber, n } from '@/lib/calc'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Divide } from 'lucide-react'

type Op = 'add' | 'sub' | 'mul' | 'div'

const OPS: { id: Op; label: string; symbol: string }[] = [
  { id: 'add', label: 'Add', symbol: '+' },
  { id: 'sub', label: 'Subtract', symbol: '−' },
  { id: 'mul', label: 'Multiply', symbol: '×' },
  { id: 'div', label: 'Divide', symbol: '÷' },
]

function fracDecimal(f: Fraction): number {
  if (f.denominator === 0) return NaN
  return f.numerator / f.denominator
}

function fracString(f: Fraction): string {
  const s = simplifyFraction(f)
  if (s.denominator === 0) return 'NaN'
  if (s.denominator === 1) return `${s.numerator}`
  return `${s.numerator}/${s.denominator}`
}

export function FractionCalc() {
  // getPreferredCurrency is imported for parity with other calculators (no currency state here).
  void getPreferredCurrency
  const [an, setAn] = React.useState('3')
  const [ad, setAd] = React.useState('4')
  const [bn, setBn] = React.useState('2')
  const [bd, setBd] = React.useState('3')
  const [op, setOp] = React.useState<Op>('add')

  const reset = () => {
    setAn('3')
    setAd('4')
    setBn('2')
    setBd('3')
    setOp('add')
  }

  const a: Fraction = { numerator: n(an), denominator: n(ad) }
  const b: Fraction = { numerator: n(bn), denominator: n(bd) }

  const raw: Fraction =
    op === 'add'
      ? fractionAdd(a, b)
      : op === 'sub'
      ? fractionSub(a, b)
      : op === 'mul'
      ? fractionMul(a, b)
      : fractionDiv(a, b)

  const result = simplifyFraction(raw)
  const decimal = fracDecimal(result)
  const valid = a.denominator !== 0 && b.denominator !== 0 && (op !== 'div' || b.numerator !== 0)
  const opSymbol = OPS.find((o) => o.id === op)?.symbol ?? '+'

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Convert">
        <span className="flex items-center gap-2">
          <Divide className="w-5 h-5 text-[var(--palm-accent)]" />
          Fraction Calculator
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Add, subtract, multiply, or divide two fractions. Results are simplified to lowest terms.
      </p>

      <div className="space-y-3">
        <div>
          <div className="text-sm font-medium mb-1.5">Fraction A</div>
          <div className="flex gap-2 items-center">
            <Field label="" value={an} onChange={setAn} />
            <span className="text-lg text-muted-foreground">/</span>
            <Field label="" value={ad} onChange={setAd} />
          </div>
        </div>

        <div>
          <div className="text-sm font-medium mb-1.5">Operation</div>
          <div className="grid grid-cols-4 gap-1">
            {OPS.map((o) => (
              <button
                key={o.id}
                onClick={() => setOp(o.id)}
                className={
                  'palm-btn-ghost palm-pressable text-sm py-1.5 font-semibold ' +
                  (op === o.id ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
                title={o.label}
              >
                {o.symbol}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-sm font-medium mb-1.5">Fraction B</div>
          <div className="flex gap-2 items-center">
            <Field label="" value={bn} onChange={setBn} />
            <span className="text-lg text-muted-foreground">/</span>
            <Field label="" value={bd} onChange={setBd} />
          </div>
        </div>
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Result"
          value={valid ? fracString(result) : 'Undefined'}
          sub={valid ? `≈ ${formatNumber(decimal, 5)}` : 'Cannot divide by zero'}
        />
        <div className="px-1">
          <ResultRow label="Fraction A" value={fracString(a)} sub={`≈ ${formatNumber(fracDecimal(a), 5)}`} />
          <ResultRow label="Operation" value={opSymbol} />
          <ResultRow label="Fraction B" value={fracString(b)} sub={`≈ ${formatNumber(fracDecimal(b), 5)}`} />
          <ResultRow
            label="Simplified Result"
            value={valid ? fracString(result) : 'Undefined'}
            highlight
          />
          <ResultRow
            label="As Decimal"
            value={valid ? formatNumber(decimal, 5) : 'NaN'}
            highlight
          />
        </div>
      </div>
    </PalmCard>
  )
}
