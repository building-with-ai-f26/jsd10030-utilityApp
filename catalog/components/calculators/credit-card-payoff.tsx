import * as React from 'react'
import { creditCardPayoff, type CreditCard } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { ExportButtons } from '@/components/palm/export-buttons'
import { haptic } from '@/lib/haptic'
import { CreditCard as CreditCardIcon, Info, Plus, X } from 'lucide-react'

function fmtMonths(m: number): string {
  if (!isFinite(m)) return 'Never'
  const yrs = Math.floor(m / 12)
  const mos = Math.round(m % 12)
  if (yrs === 0) return `${mos} mo`
  if (mos === 0) return `${yrs} yr`
  return `${yrs} yr ${mos} mo`
}

interface CardState {
  balance: string
  apr: string
  minPayment: string
}

const DEFAULT_CARDS: CardState[] = [
  { balance: '5000', apr: '19', minPayment: '150' },
  { balance: '3000', apr: '24', minPayment: '90' },
]

export function CreditCardPayoffCalc() {
  const [cards, setCards] = React.useState<CardState[]>(DEFAULT_CARDS)
  const [extra, setExtra] = React.useState('200')
  const [showInfo, setShowInfo] = React.useState(false)

  function addCard() {
    if (cards.length >= 10) return
    setCards([...cards, { balance: '1000', apr: '18', minPayment: '30' }])
  }

  function removeCard(index: number) {
    if (cards.length <= 1) return
    setCards(cards.filter((_, i) => i !== index))
  }

  function updateCard(index: number, field: keyof CardState, value: string) {
    setCards(cards.map((c, i) => (i === index ? { ...c, [field]: value } : c)))
  }

  function reset() {
    setCards(DEFAULT_CARDS)
    setExtra('200')
    setShowInfo(false)
  }

  const ccards: CreditCard[] = cards.map((c, i) => ({
    name: `Card ${i + 1}`,
    balance: n(c.balance),
    apr: n(c.apr),
    minPayment: n(c.minPayment),
  }))

  const { avalanche, snowball, recommended } = creditCardPayoff(ccards, n(extra))
  const savings = snowball.totalInterest - avalanche.totalInterest

  // Persist history snapshot
  const pdfSpec = {
    title: 'Credit Card Payoff',
    kicker: 'Finance',
    description: 'Compare avalanche (highest APR first) and snowball (lowest balance first) strategies.',
    inputs: ccards.map((c, i) => ({ label: `Card ${i + 1} Balance`, value: formatCurrency(c.balance, 'USD') }))
      .concat(ccards.map((c, i) => ({ label: `Card ${i + 1} APR`, value: `${c.apr}%` })))
      .concat([{ label: 'Extra Payment', value: formatCurrency(n(extra), 'USD') }]),
    resultLabel: 'Avalanche Savings',
    resultValue: formatCurrency(savings, 'USD'),
    resultSub: `${recommended === 'avalanche' ? 'Avalanche' : 'Snowball'} is recommended · ${fmtMonths(avalanche.monthsToPayoff)} to debt-free`,
    breakdown: [
      { label: 'Total Debt', value: formatCurrency(ccards.reduce((s, c) => s + c.balance, 0), 'USD') },
      { label: 'Cards', value: `${cards.length} card${cards.length !== 1 ? 's' : ''}` },
      { label: 'Avalanche Months', value: fmtMonths(avalanche.monthsToPayoff) },
      { label: 'Avalanche Interest', value: formatCurrency(avalanche.totalInterest, 'USD') },
      { label: 'Avalanche Total Paid', value: formatCurrency(avalanche.totalPaid, 'USD') },
      { label: 'Snowball Months', value: fmtMonths(snowball.monthsToPayoff) },
      { label: 'Snowball Interest', value: formatCurrency(snowball.totalInterest, 'USD') },
      { label: 'Avalanche Interest Saved', value: formatCurrency(savings, 'USD'), highlight: true, sub: snowball.totalInterest > 0 ? `${formatNumber((savings / Math.max(snowball.totalInterest, 1)) * 100, 1)}% less than snowball` : undefined },
      { label: 'Recommended Strategy', value: recommended === 'avalanche' ? 'Avalanche' : 'Snowball', highlight: true },
    ],
    schedule: [],
    scheduleTitle: '',
    currencySymbol: '$',
    filename: `cc-payoff-${cards.length}cards`,
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <CreditCardIcon className="w-5 h-5 text-[var(--palm-accent)]" />
          Credit Card Payoff
          <button
            onClick={() => setShowInfo((s) => !s)}
            aria-label="Avalanche vs snowball explanation"
            title="Avalanche vs snowball"
            className="palm-btn-ghost palm-pressable h-7 w-7 flex items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <Info className="w-4 h-4" />
          </button>
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Compare avalanche (highest APR first) and snowball (lowest balance first) strategies.
        Add or remove cards as needed.
      </p>

      {showInfo && (
        <div className="mb-4 rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground space-y-1.5">
          <div>
            <span className="font-semibold text-foreground">Avalanche:</span> pay extra on the
            card with the highest APR — mathematically the lowest total interest.
          </div>
          <div>
            <span className="font-semibold text-foreground">Snowball:</span> pay extra on the
            card with the smallest balance — fast wins that build momentum.
          </div>
          <div>
            <span className="font-semibold text-foreground">Recommendation:</span> avalanche
            usually saves the most money; snowball may keep you motivated.
          </div>
        </div>
      )}

      <div className="space-y-3">
        {cards.map((card, index) => (
          <div key={index} className="rounded-lg border border-border/60 p-3 relative">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Card {index + 1}
              </div>
              {cards.length > 1 && (
                <button
                  onClick={() => removeCard(index)}
                  aria-label={`Remove card ${index + 1}`}
                  className="text-muted-foreground hover:text-destructive p-1 -mr-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="space-y-2">
              <Field
                label="Balance"
                prefix="$"
                value={card.balance}
                onChange={(v) => updateCard(index, 'balance', v)}
              />
              <div className="grid grid-cols-2 gap-2">
                <Field
                  label="APR"
                  suffix="%"
                  value={card.apr}
                  onChange={(v) => updateCard(index, 'apr', v)}
                />
                <Field
                  label="Min Payment"
                  prefix="$"
                  value={card.minPayment}
                  onChange={(v) => updateCard(index, 'minPayment', v)}
                />
              </div>
            </div>
          </div>
        ))}

        {cards.length < 10 && (
          <button
            onClick={addCard}
            className="palm-btn-ghost palm-pressable w-full text-sm py-2.5 flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Card ({cards.length}/10)
          </button>
        )}

        <Field label="Extra Monthly Payment" prefix="$" value={extra} onChange={setExtra} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Avalanche Savings"
          value={formatCurrency(savings, 'USD')}
          sub={`${recommended === 'avalanche' ? 'Avalanche' : 'Snowball'} is recommended · ${fmtMonths(avalanche.monthsToPayoff)} to debt-free`}
        />
        <div className="px-1">
          <ResultRow label="Total Debt" value={formatCurrency(ccards.reduce((s, c) => s + c.balance, 0), 'USD')} />
          <ResultRow label="Cards" value={`${cards.length} card${cards.length !== 1 ? 's' : ''}`} />
          <ResultRow
            label="Avalanche Months"
            value={fmtMonths(avalanche.monthsToPayoff)}
          />
          <ResultRow
            label="Avalanche Interest"
            value={formatCurrency(avalanche.totalInterest, 'USD')}
          />
          <ResultRow
            label="Avalanche Total Paid"
            value={formatCurrency(avalanche.totalPaid, 'USD')}
          />
          <ResultRow
            label="Snowball Months"
            value={fmtMonths(snowball.monthsToPayoff)}
          />
          <ResultRow
            label="Snowball Interest"
            value={formatCurrency(snowball.totalInterest, 'USD')}
          />
          <ResultRow
            label="Avalanche Interest Saved"
            value={formatCurrency(savings, 'USD')}
            highlight
            sub={snowball.totalInterest > 0 ? `${formatNumber((savings / Math.max(snowball.totalInterest, 1)) * 100, 1)}% less than snowball` : undefined}
          />
          <ResultRow
            label="Recommended Strategy"
            value={recommended === 'avalanche' ? 'Avalanche' : 'Snowball'}
            highlight
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end">
        <ExportButtons pdf={pdfSpec} csv={{
          title: 'Credit Card Payoff',
          inputs: pdfSpec.inputs,
          breakdown: pdfSpec.breakdown,
          schedule: [],
          filename: pdfSpec.filename,
        }} />
      </div>
    </PalmCard>
  )
}
