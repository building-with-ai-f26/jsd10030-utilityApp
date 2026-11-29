import * as React from 'react'
import { formatNumber, n } from '@/lib/calc'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { ChefHat } from 'lucide-react'

/* ============================================================================
 * Ingredient density table.
 * Values are grams per 1 US cup (240 mL). Volume→mass conversion uses the
 * ingredient's grams-per-cup. tbsp = 1/16 cup, tsp = 1/6 tbsp = 1/48 cup.
 * Source: King Arthur / USDA common references (approximate, level measures).
 * ======================================================================== */
interface Ingredient {
  name: string
  gramsPerCup: number
}

const INGREDIENTS: Ingredient[] = [
  { name: 'All-purpose flour', gramsPerCup: 120 },
  { name: 'Whole wheat flour', gramsPerCup: 120 },
  { name: 'Bread flour', gramsPerCup: 120 },
  { name: 'Cake flour', gramsPerCup: 114 },
  { name: 'Granulated sugar', gramsPerCup: 200 },
  { name: 'Brown sugar (packed)', gramsPerCup: 220 },
  { name: 'Powdered sugar', gramsPerCup: 120 },
  { name: 'Butter', gramsPerCup: 227 },
  { name: 'Milk', gramsPerCup: 240 },
  { name: 'Water', gramsPerCup: 240 },
  { name: 'Oil (vegetable)', gramsPerCup: 218 },
  { name: 'Olive oil', gramsPerCup: 216 },
  { name: 'Honey', gramsPerCup: 340 },
  { name: 'Maple syrup', gramsPerCup: 320 },
  { name: 'Cocoa powder', gramsPerCup: 85 },
  { name: 'Baking powder', gramsPerCup: 220 },
  { name: 'Baking soda', gramsPerCup: 220 },
  { name: 'Salt (table)', gramsPerCup: 273 },
  { name: 'Rice (raw)', gramsPerCup: 185 },
  { name: 'Rolled oats', gramsPerCup: 90 },
  { name: 'Cornstarch', gramsPerCup: 120 },
  { name: 'Chocolate chips', gramsPerCup: 170 },
  { name: 'Heavy cream', gramsPerCup: 240 },
  { name: 'Sour cream', gramsPerCup: 230 },
  { name: 'Yogurt', gramsPerCup: 245 },
  { name: 'Cream cheese', gramsPerCup: 225 },
]

type UnitKey = 'cup' | 'tbsp' | 'tsp' | 'g'

const UNITS: { key: UnitKey; label: string; symbol: string }[] = [
  { key: 'cup', label: 'Cup', symbol: 'cup' },
  { key: 'tbsp', label: 'Tablespoon', symbol: 'tbsp' },
  { key: 'tsp', label: 'Teaspoon', symbol: 'tsp' },
  { key: 'g', label: 'Gram', symbol: 'g' },
]

// Conversion: 1 cup = 16 tbsp = 48 tsp. grams = volume_in_cups * gramsPerCup.
const CUPS_PER_UNIT: Record<UnitKey, number> = {
  cup: 1,
  tbsp: 1 / 16,
  tsp: 1 / 48,
  g: 0, // handled separately
}

function convertIngredient(value: number, ingredient: Ingredient, from: UnitKey, to: UnitKey): number {
  if (from === to) return value
  // First convert to grams.
  let grams: number
  if (from === 'g') {
    grams = value
  } else {
    grams = value * CUPS_PER_UNIT[from] * ingredient.gramsPerCup
  }
  // Then convert grams to the target unit.
  if (to === 'g') return grams
  return grams / (CUPS_PER_UNIT[to] * ingredient.gramsPerCup)
}

export function IngredientConverterCalc() {
  // getPreferredCurrency is imported for parity with other calculators (no currency state here).
  void getPreferredCurrency
  const [ingredientName, setIngredientName] = React.useState(INGREDIENTS[0].name)
  const [value, setValue] = React.useState('1')
  const [fromUnit, setFromUnit] = React.useState<UnitKey>('cup')
  const [toUnit, setToUnit] = React.useState<UnitKey>('g')

  const reset = () => {
    setIngredientName(INGREDIENTS[0].name)
    setValue('1')
    setFromUnit('cup')
    setToUnit('g')
  }

  const ingredient =
    INGREDIENTS.find((i) => i.name === ingredientName) ?? INGREDIENTS[0]
  const result = convertIngredient(n(value), ingredient, fromUnit, toUnit)
  const fromSymbol = UNITS.find((u) => u.key === fromUnit)?.symbol ?? ''
  const toSymbol = UNITS.find((u) => u.key === toUnit)?.symbol ?? ''

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Convert">
        <span className="flex items-center gap-2">
          <ChefHat className="w-5 h-5 text-[var(--palm-accent)]" />
          Ingredient Converter
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Convert common baking ingredients between cups, tablespoons, teaspoons, and grams. Values use level-measured density.
      </p>

      <div className="space-y-3">
        <label className="block">
          <div className="text-sm font-medium mb-1.5">Ingredient</div>
          <select
            value={ingredientName}
            onChange={(e) => setIngredientName(e.target.value)}
            className="palm-input w-full h-11 px-3 py-2 text-base font-medium"
          >
            {INGREDIENTS.map((i) => (
              <option key={i.name} value={i.name}>
                {i.name} ({formatNumber(i.gramsPerCup, 0)} g/cup)
              </option>
            ))}
          </select>
        </label>

        <Field
          label={`Value (${fromSymbol})`}
          value={value}
          onChange={setValue}
          suffix={fromSymbol}
        />

        <div className="flex items-end gap-2">
          <label className="block flex-1">
            <div className="text-sm font-medium mb-1.5">From Unit</div>
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value as UnitKey)}
              className="palm-input w-full h-11 px-3 py-2 text-base font-medium"
            >
              {UNITS.map((u) => (
                <option key={u.key} value={u.key}>
                  {u.label} ({u.symbol})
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
            <div className="text-sm font-medium mb-1.5">To Unit</div>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value as UnitKey)}
              className="palm-input w-full h-11 px-3 py-2 text-base font-medium"
            >
              {UNITS.map((u) => (
                <option key={u.key} value={u.key}>
                  {u.label} ({u.symbol})
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Converted Value"
          value={`${formatNumber(result, 2)} ${toSymbol}`}
          sub={`${formatNumber(n(value), 4)} ${fromSymbol} of ${ingredient.name}`}
        />
        <div className="px-1">
          <ResultRow label="Ingredient" value={ingredient.name} />
          <ResultRow label="Density" value={`${formatNumber(ingredient.gramsPerCup, 0)} g/cup`} />
          <ResultRow
            label="From"
            value={`${formatNumber(n(value), 4)} ${fromSymbol}`}
          />
          <ResultRow
            label="To"
            value={`${formatNumber(result, 2)} ${toSymbol}`}
            highlight
          />
          <ResultRow
            label="In Grams"
            value={`${formatNumber(
              convertIngredient(n(value), ingredient, fromUnit, 'g'),
              2,
            )} g`}
            sub="Reference mass"
          />
        </div>
      </div>
    </PalmCard>
  )
}
