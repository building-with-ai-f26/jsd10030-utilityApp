import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import {
  ACTIVITY_MULTIPLIERS,
  macros,
  type ActivityLevel,
} from '@/lib/extra'
import { formatNumber } from '@/lib/calc'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Apple } from 'lucide-react'

type Sex = 'male' | 'female'
type Goal = 'lose' | 'maintain' | 'gain'
type Diet = 'balanced' | 'lowCarb' | 'keto' | 'highProtein'
type Unit = 'kg' | 'lb'

const ACTIVITY_OPTIONS: { value: ActivityLevel; label: string }[] = [
  { value: 'sedentary', label: 'Sedentary (little or no exercise)' },
  { value: 'light', label: 'Light (1–3 days/week)' },
  { value: 'moderate', label: 'Moderate (3–5 days/week)' },
  { value: 'active', label: 'Active (6–7 days/week)' },
  { value: 'veryActive', label: 'Very Active (physical job)' },
]

const GOAL_OPTIONS: { value: Goal; label: string }[] = [
  { value: 'lose', label: 'Lose' },
  { value: 'maintain', label: 'Maintain' },
  { value: 'gain', label: 'Gain' },
]

const DIET_OPTIONS: { value: Diet; label: string }[] = [
  { value: 'balanced', label: 'Balanced' },
  { value: 'lowCarb', label: 'Low-Carb' },
  { value: 'keto', label: 'Keto' },
  { value: 'highProtein', label: 'High-Protein' },
]

const LB_TO_KG = 0.45359237

const MACRO_WUNIT_KEY = 'calc-macro-wunit'
const MACRO_GOAL_KEY = 'calc-macro-goal'
const MACRO_DIET_KEY = 'calc-macro-diet'
const MACRO_ACTIVITY_KEY = 'calc-macro-activity'
const MACRO_UNITS: Unit[] = ['kg', 'lb']
const MACRO_GOALS: Goal[] = ['lose', 'maintain', 'gain']
const MACRO_DIETS: Diet[] = ['balanced', 'lowCarb', 'keto', 'highProtein']
const MACRO_ACTIVITIES: ActivityLevel[] = ['sedentary', 'light', 'moderate', 'active', 'veryActive']

export function MacroCalc() {
  const [unit, setUnit] = React.useState<Unit>(() => {
    if (typeof window === 'undefined') return 'kg'
    try {
      const v = catalogSession.getItem(MACRO_WUNIT_KEY) as Unit | null
      return v && MACRO_UNITS.includes(v) ? v : 'kg'
    } catch { return 'kg' }
  })
  React.useEffect(() => { try { catalogSession.setItem(MACRO_WUNIT_KEY, unit) } catch {} }, [unit])
  const [weightEntry, setWeightEntry] = React.useState<{ text: string; unit: Unit }>({ text: '75', unit: 'kg' })
  const [height, setHeight] = React.useState('175')
  const [age, setAge] = React.useState('30')
  const [sex, setSex] = React.useState<Sex>('male')
  const [activity, setActivity] = React.useState<ActivityLevel>(() => {
    if (typeof window === 'undefined') return 'moderate'
    try {
      const v = catalogSession.getItem(MACRO_ACTIVITY_KEY) as ActivityLevel | null
      return v && MACRO_ACTIVITIES.includes(v) ? v : 'moderate'
    } catch { return 'moderate' }
  })
  React.useEffect(() => { try { catalogSession.setItem(MACRO_ACTIVITY_KEY, activity) } catch {} }, [activity])
  const [goal, setGoal] = React.useState<Goal>(() => {
    if (typeof window === 'undefined') return 'lose'
    try {
      const v = catalogSession.getItem(MACRO_GOAL_KEY) as Goal | null
      return v && MACRO_GOALS.includes(v) ? v : 'lose'
    } catch { return 'lose' }
  })
  React.useEffect(() => { try { catalogSession.setItem(MACRO_GOAL_KEY, goal) } catch {} }, [goal])
  const [diet, setDiet] = React.useState<Diet>(() => {
    if (typeof window === 'undefined') return 'balanced'
    try {
      const v = catalogSession.getItem(MACRO_DIET_KEY) as Diet | null
      return v && MACRO_DIETS.includes(v) ? v : 'balanced'
    } catch { return 'balanced' }
  })
  React.useEffect(() => { try { catalogSession.setItem(MACRO_DIET_KEY, diet) } catch {} }, [diet])
  const [weeklyRate, setWeeklyRate] = React.useState('0.5')

  const reset = () => {
    setUnit('kg')
    setWeightEntry({ text: '75', unit: 'kg' })
    setHeight('175')
    setAge('30')
    setSex('male')
    setActivity('moderate')
    setGoal('lose')
    setDiet('balanced')
    setWeeklyRate('0.5')
  }

  const enteredWeight = Number.parseFloat(weightEntry.text)
  const weightKg = weightEntry.unit === 'kg' ? enteredWeight : enteredWeight * LB_TO_KG
  const convertedWeight = unit === 'kg' ? weightKg : weightKg / LB_TO_KG
  const weight = weightEntry.unit === unit ? weightEntry.text
    : Number.isFinite(convertedWeight) ? String(Number(convertedWeight.toFixed(4))) : ''
  const showRate = goal !== 'maintain'
  const r = macros(weightKg, Number.parseFloat(height), Number.parseFloat(age),
    sex, activity, goal, diet, Number(weeklyRate))

  // All three calorie rows display whole kcal and must add up at that precision.
  const displayedDelta = r ? Math.round(r.targetCalories) - Math.round(r.tdee) : 0
  const dietLabel = DIET_OPTIONS.find(option => option.value === diet)?.label
  const goalLabel = GOAL_OPTIONS.find(option => option.value === goal)?.label
  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <Apple className="w-5 h-5 text-[var(--palm-accent)]" />
          Macro Calculator
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Estimate daily calories, protein, carbs and fat from your activity and goal. For adults aged 18 and over.
      </p>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block">
              <div className="text-sm font-medium mb-1.5">Weight</div>
              <div className="relative">
                <input
                  type="number"
                  inputMode="decimal"
                  value={weight}
                  onChange={(e) => setWeightEntry({ text: e.target.value, unit })}
                  className="palm-input w-full h-11 px-3 py-2 text-base font-medium tabular-nums pr-10"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-medium">
                  {unit}
                </span>
              </div>
            </label>
          </div>
          <div>
            <div className="text-sm font-medium mb-1.5">Unit</div>
            <div className="grid grid-cols-2 gap-1">
              {(['kg', 'lb'] as Unit[]).map((u) => (
                <button
                  key={u}
                  aria-pressed={unit === u}
                  onClick={() => setUnit(u)}
                  className={
                    'palm-btn-ghost palm-pressable text-sm py-1.5 ' +
                    (unit === u ? 'ring-2 ring-[var(--palm-accent)]' : '')
                  }
                >
                  {u}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Height" suffix="cm" value={height} onChange={setHeight} />
          <Field label="Age" suffix="yrs" value={age} onChange={setAge} />
        </div>

        <div role="group" aria-label="Sex">
          <div className="text-sm font-medium mb-1.5">Sex</div>
          <div className="grid grid-cols-2 gap-1">
            {(['male', 'female'] as Sex[]).map((s) => (
              <button
                key={s}
                aria-pressed={sex === s}
                onClick={() => setSex(s)}
                className={
                  'palm-btn-ghost palm-pressable text-sm py-1.5 capitalize ' +
                  (sex === s ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <div className="text-sm font-medium mb-1.5">Activity Level</div>
          <select
            value={activity}
            onChange={(e) => setActivity(e.target.value as ActivityLevel)}
            className="palm-input w-full h-11 px-3 py-2 text-base font-medium"
          >
            {ACTIVITY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </label>

        <div role="group" aria-label="Goal">
          <div className="text-sm font-medium mb-1.5">Goal</div>
          <div className="grid grid-cols-3 gap-1">
            {GOAL_OPTIONS.map((g) => (
              <button
                key={g.value}
                aria-pressed={goal === g.value}
                onClick={() => setGoal(g.value)}
                className={
                  'palm-btn-ghost palm-pressable text-sm py-1.5 ' +
                  (goal === g.value ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div role="group" aria-label="Diet">
          <div className="text-sm font-medium mb-1.5">Diet</div>
          <div className="grid grid-cols-4 gap-1">
            {DIET_OPTIONS.map((d) => (
              <button
                key={d.value}
                aria-pressed={diet === d.value}
                onClick={() => setDiet(d.value)}
                className={
                  'palm-btn-ghost palm-pressable text-[11px] py-1.5 ' +
                  (diet === d.value ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {showRate && (
          <label className="block">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium">Weekly Rate</span>
              <span className="text-[11px] text-muted-foreground tabular-nums">
                {formatNumber(Number(weeklyRate), 2)}% / wk
              </span>
            </div>
            <input
              type="range"
              min={0.1}
              max={1.5}
              step={0.05}
              value={weeklyRate}
              onChange={(e) => setWeeklyRate(e.target.value)}
              className="w-full accent-[var(--palm-accent)]"
            />
            <div className="flex justify-between text-[10px] text-muted-foreground/70 mt-1">
              <span>0.1%</span>
              <span>1.5%</span>
            </div>
          </label>
        )}
      </div>

      {r ? (
        <div className="mt-5">
          <PalmDisplay
            label="Daily Macros"
            value={`${formatNumber(r.protein, 0)}P / ${formatNumber(r.carbs, 0)}C / ${formatNumber(r.fat, 0)}F g`}
            sub={`${formatNumber(r.targetCalories, 0)} kcal · ${goalLabel} · ${dietLabel} (${r.split.protein}/${r.split.carbs}/${r.split.fat})`}
          />
          <div className="px-1">
            <ResultRow label="BMR" value={`${formatNumber(r.bmr, 0)} kcal`} />
            <ResultRow label="TDEE" value={`${formatNumber(r.tdee, 0)} kcal`} sub={`Estimated maintenance · ${ACTIVITY_MULTIPLIERS[activity]}× activity factor`} />
            <ResultRow label="Target Calories" value={`${formatNumber(r.targetCalories, 0)} kcal`} highlight
              sub={r.floorApplied ? `The calculator applied its minimum of ${formatNumber(r.minimum, 0)} kcal.` : undefined} />
            <ResultRow label="Daily Calorie Change" value={`${displayedDelta > 0 ? '+' : ''}${formatNumber(displayedDelta, 0)} kcal`} sub="Target minus estimated maintenance, in whole kcal" />
            <ResultRow label="Requested Weekly Change" value={`${goal === 'maintain' ? '0' : (goal === 'lose' ? '−' : '+') + formatNumber(r.weeklyWeightChangeKg, 2)} kg/wk`} sub={`${formatNumber(r.weeklyRatePct, 2)}% of body weight`} />
            <ResultRow label="Protein" value={`${formatNumber(r.protein, 0)} g`} sub={`${r.split.protein}% of calories`} />
            <ResultRow label="Carbs" value={`${formatNumber(r.carbs, 0)} g`} sub={`${r.split.carbs}% of calories`} />
            <ResultRow label="Fat" value={`${formatNumber(r.fat, 0)} g`} sub={`${r.split.fat}% of calories`} />
          </div>
        </div>
      ) : (
        <p role="status" className="mt-5 text-sm">Enter a valid weight, height and adult age to see an estimate.</p>
      )}
    </PalmCard>
  )
}
