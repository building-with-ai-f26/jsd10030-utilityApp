import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { PalmCard, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Dices } from 'lucide-react'

type Tab = 'dice' | 'coin' | 'pick'

const DICE_FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅']

const RANDOM_TAB_KEY = 'calc-random-tab'
const RANDOM_TABS: Tab[] = ['dice', 'coin', 'pick']

export function RandomGeneratorCalc() {
  const [tab, setTab] = React.useState<Tab>(() => {
    if (typeof window === 'undefined') return 'dice'
    try {
      const v = catalogSession.getItem(RANDOM_TAB_KEY) as Tab | null
      return v && RANDOM_TABS.includes(v) ? v : 'dice'
    } catch { return 'dice' }
  })
  React.useEffect(() => { try { catalogSession.setItem(RANDOM_TAB_KEY, tab) } catch {} }, [tab])

  // Dice state
  const [numDice, setNumDice] = React.useState(2)
  const [diceRolls, setDiceRolls] = React.useState<number[]>([3, 5])
  const [diceTotal, setDiceTotal] = React.useState(8)

  // Coin state
  const [coinResult, setCoinResult] = React.useState<string | null>(null)
  const [coinHistory, setCoinHistory] = React.useState<string[]>([])

  // Pick state
  const [pickList, setPickList] = React.useState('pizza, sushi, tacos, ramen, curry')
  const [pickCount, setPickCount] = React.useState(1)
  const [pickResult, setPickResult] = React.useState<string[]>([])

  const resetDice = () => {
    setNumDice(2)
    setDiceRolls([3, 5])
    setDiceTotal(8)
  }
  const resetCoin = () => {
    setCoinResult(null)
    setCoinHistory([])
  }
  const resetPick = () => {
    setPickList('pizza, sushi, tacos, ramen, curry')
    setPickCount(1)
    setPickResult([])
  }

  const rollDice = () => {
    const rolls = Array.from({ length: numDice }, () => Math.floor(Math.random() * 6) + 1)
    setDiceRolls(rolls)
    setDiceTotal(rolls.reduce((a, b) => a + b, 0))
  }

  const flipCoin = () => {
    const result = Math.random() < 0.5 ? 'Heads' : 'Tails'
    setCoinResult(result)
    setCoinHistory((h) => [result, ...h].slice(0, 12))
  }

  const pickRandom = () => {
    const items = pickList
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
    if (items.length === 0) {
      setPickResult([])
      return
    }
    const shuffled = [...items]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    setPickResult(shuffled.slice(0, Math.min(pickCount, shuffled.length)))
  }

  const TABS: { id: Tab; label: string }[] = [
    { id: 'dice', label: 'Dice' },
    { id: 'coin', label: 'Coin' },
    { id: 'pick', label: 'Pick' },
  ]

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <Dices className="w-5 h-5 text-[var(--palm-accent)]" />
          Random Generator
          <ResetButton
            onClick={() => {
              if (tab === 'dice') resetDice()
              else if (tab === 'coin') resetCoin()
              else resetPick()
            }}
            className="ml-auto -mr-2"
          />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Roll dice, flip a coin, or pick N random items from a list — useful little helpers.
      </p>

      <div className="grid grid-cols-3 gap-1 mb-4">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={
              'palm-btn-ghost palm-pressable text-sm py-1.5 ' +
              (tab === t.id ? 'ring-2 ring-[var(--palm-accent)]' : '')
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'dice' && (
        <div className="space-y-3">
          <label className="block">
            <div className="text-sm font-medium mb-1.5">Number of Dice</div>
            <div className="grid grid-cols-6 gap-1">
              {[1, 2, 3, 4, 5, 6].map((d) => (
                <button
                  key={d}
                  onClick={() => setNumDice(d)}
                  className={
                    'palm-btn-ghost palm-pressable text-sm py-1.5 ' +
                    (numDice === d ? 'ring-2 ring-[var(--palm-accent)]' : '')
                  }
                >
                  {d}
                </button>
              ))}
            </div>
          </label>

          <div data-result-label="Dice" data-result-value={diceRolls.join(', ')} data-result-note={`Total ${diceTotal}`} className="palm-display p-4 text-center">
            <div className="text-5xl tracking-wide">
              {diceRolls.map((r, i) => (
                <span key={i} className="inline-block mx-0.5">
                  {DICE_FACES[r - 1]}
                </span>
              ))}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Total: <span className="tabular-nums font-semibold">{diceTotal}</span>
            </div>
          </div>

          <button
            onClick={rollDice}
            className="palm-btn-ghost palm-pressable text-sm py-2 w-full ring-2 ring-[var(--palm-accent)]"
          >
            Roll
          </button>
        </div>
      )}

      {tab === 'coin' && (
        <div className="space-y-3">
          <div data-result-label="Coin toss" data-result-value={coinResult ?? undefined} className="palm-display p-6 text-center">
            <div className="text-5xl font-semibold tracking-tight">
              {coinResult ?? '—'}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {coinResult ? 'Tap Flip to toss again' : 'Tap Flip to toss the coin'}
            </div>
          </div>

          <button
            onClick={flipCoin}
            className="palm-btn-ghost palm-pressable text-sm py-2 w-full ring-2 ring-[var(--palm-accent)]"
          >
            Flip
          </button>

          {coinHistory.length > 0 && (
            <div>
              <div className="text-xs font-medium text-muted-foreground mb-1.5">
                History (last {coinHistory.length})
              </div>
              <div className="flex flex-wrap gap-1">
                {coinHistory.map((r, i) => (
                  <span
                    key={i}
                    className="text-[11px] px-2 py-0.5 rounded bg-muted/50 tabular-nums"
                  >
                    {r === 'Heads' ? 'H' : 'T'}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'pick' && (
        <div className="space-y-3">
          <label className="block">
            <div className="text-sm font-medium mb-1.5">List (comma-separated)</div>
            <textarea
              value={pickList}
              onChange={(e) => setPickList(e.target.value)}
              rows={3}
              className="palm-input w-full px-3 py-2 text-base font-medium resize-none"
            />
          </label>

          <label className="block">
            <div className="text-sm font-medium mb-1.5">Pick Count</div>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={20}
              value={pickCount}
              onChange={(e) => setPickCount(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
              className="palm-input w-full h-11 px-3 py-2 text-base font-medium tabular-nums"
            />
          </label>

          <button
            onClick={pickRandom}
            className="palm-btn-ghost palm-pressable text-sm py-2 w-full ring-2 ring-[var(--palm-accent)]"
          >
            Pick Random
          </button>

          {pickResult.length > 0 && (
            <div data-result-label="Random selection" data-result-value={pickResult.join(', ')} className="palm-display p-4 text-center">
              <div className="text-xl font-semibold">
                {pickResult.map((r, i) => (
                  <span key={i} className="inline-block mx-1">
                    {r}
                    {i < pickResult.length - 1 ? ',' : ''}
                  </span>
                ))}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {pickResult.length} pick{pickResult.length === 1 ? '' : 's'}
              </div>
            </div>
          )}
        </div>
      )}
    </PalmCard>
  )
}
