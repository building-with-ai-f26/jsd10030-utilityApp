import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { UNIT_CATEGORIES, convertUnit } from '@/lib/extra'
import { formatNumber, n } from '@/lib/calc'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Ruler } from 'lucide-react'

const CATEGORY_KEYS = Object.keys(UNIT_CATEGORIES)

const UNIT_CAT_KEY = 'calc-unit-cat'
const UNIT_FROM_KEY = 'calc-unit-from'
const UNIT_TO_KEY = 'calc-unit-to'

// Returns the first unit key of a category (used to reset on category change).
function firstUnitKey(category: string): string {
  return Object.keys(UNIT_CATEGORIES[category].units)[0]
}

// Returns the second unit key of a category (different from the first if possible).
function secondUnitKey(category: string, first: string): string {
  const keys = Object.keys(UNIT_CATEGORIES[category].units)
  return keys.find((k) => k !== first) ?? first
}

// Returns the persisted value if it exists in the given category's units, else null.
function persistedUnitInCategory(key: string, category: string): string | null {
  if (typeof window === 'undefined') return null
  try {
    const v = catalogSession.getItem(key)
    if (!v) return null
    const cat = UNIT_CATEGORIES[category]
    if (cat && v in cat.units) return v
    return null
  } catch { return null }
}

// Reads a current unit preference for the given session key + category, falling
// back to a sensible default derived from the category if the stored value is
// missing or stale.
function readUnitWithFallback(key: string, category: string, fallback: string): string {
  return persistedUnitInCategory(key, category) ?? fallback
}

// Reads the persisted category (or null) without throwing.
function readPersistedCategory(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const v = catalogSession.getItem(UNIT_CAT_KEY)
    return v && CATEGORY_KEYS.includes(v) ? v : null
  } catch { return null }
}

export function UnitConverter() {
  // getPreferredCurrency is imported for parity with other calculators (no currency state here).
  void getPreferredCurrency
  const [category, setCategory] = React.useState(() => readPersistedCategory() ?? 'Length')
  const [value, setValue] = React.useState('1')
  const [fromUnit, setFromUnit] = React.useState(() => {
    const cat = readPersistedCategory() ?? 'Length'
    return readUnitWithFallback(UNIT_FROM_KEY, cat, firstUnitKey(cat))
  })
  const [toUnit, setToUnit] = React.useState(() => {
    const cat = readPersistedCategory() ?? 'Length'
    const first = firstUnitKey(cat)
    return readUnitWithFallback(UNIT_TO_KEY, cat, secondUnitKey(cat, first))
  })

  React.useEffect(() => { try { catalogSession.setItem(UNIT_CAT_KEY, category) } catch {} }, [category])
  React.useEffect(() => { try { catalogSession.setItem(UNIT_FROM_KEY, fromUnit) } catch {} }, [fromUnit])
  React.useEffect(() => { try { catalogSession.setItem(UNIT_TO_KEY, toUnit) } catch {} }, [toUnit])

  const reset = () => {
    setCategory('Length')
    setValue('1')
    setFromUnit('m')
    setToUnit('ft')
  }

  const cat = UNIT_CATEGORIES[category]
  const unitKeys = Object.keys(cat.units)

  const onCategoryChange = (c: string) => {
    setCategory(c)
    const f = firstUnitKey(c)
    setFromUnit(f)
    setToUnit(secondUnitKey(c, f))
  }

  const result = convertUnit(n(value), fromUnit, toUnit)
  const fromDef = cat.units[fromUnit]
  const toDef = cat.units[toUnit]

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Convert">
        <span className="flex items-center gap-2">
          <Ruler className="w-5 h-5 text-[var(--palm-accent)]" />
          Unit Converter
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Convert across 8 categories — length, weight, temperature, area, volume, speed, time, and data size.
      </p>

      <label className="block mb-3">
        <div className="text-sm font-medium mb-1.5">Category</div>
        <div className="grid grid-cols-4 gap-1">
          {CATEGORY_KEYS.map((c) => (
            <button
              key={c}
              onClick={() => onCategoryChange(c)}
              className={
                'palm-btn-ghost palm-pressable text-[11px] py-1.5 px-1 text-center ' +
                (category === c ? 'ring-2 ring-[var(--palm-accent)]' : '')
              }
            >
              {c}
            </button>
          ))}
        </div>
      </label>

      <div className="space-y-3">
        <Field label="Value" value={value} onChange={setValue} suffix={fromDef?.symbol} />

        <div className="flex items-end gap-2">
          <label className="block flex-1">
            <div className="text-sm font-medium mb-1.5">From</div>
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="palm-input w-full h-11 px-3 py-2 text-base font-medium"
            >
              {unitKeys.map((k) => (
                <option key={k} value={k}>
                  {cat.units[k].name} ({cat.units[k].symbol})
                </option>
              ))}
            </select>
          </label>

          <button
            onClick={() => {
              setFromUnit(toUnit)
              setToUnit(fromUnit)
            }}
            aria-label="Swap units"
            title="Swap"
            className="palm-btn-ghost palm-pressable h-11 w-11 flex items-center justify-center shrink-0 mb-0.5"
          >
            ⇄
          </button>

          <label className="block flex-1">
            <div className="text-sm font-medium mb-1.5">To</div>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="palm-input w-full h-11 px-3 py-2 text-base font-medium"
            >
              {unitKeys.map((k) => (
                <option key={k} value={k}>
                  {cat.units[k].name} ({cat.units[k].symbol})
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Result"
          value={`${formatNumber(result, 5)} ${toDef?.symbol ?? ''}`}
          sub={`${formatNumber(n(value), 4)} ${fromDef?.symbol ?? ''} → ${toDef?.name ?? ''}`}
        />
        <div className="px-1">
          <ResultRow label="Category" value={cat.name} />
          <ResultRow label="From" value={`${formatNumber(n(value), 4)} ${fromDef?.symbol ?? ''}`} />
          <ResultRow
            label="To"
            value={`${formatNumber(result, 5)} ${toDef?.symbol ?? ''}`}
            highlight
          />
          <ResultRow
            label="Base Unit"
            value={`${cat.base} = ${formatNumber(cat.units[fromUnit]?.toBase(n(value)) ?? 0, 5)}`}
            sub={`Reference unit for ${cat.name}`}
          />
        </div>
      </div>
    </PalmCard>
  )
}
