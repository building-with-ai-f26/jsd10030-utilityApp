import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import {
  ACTIVITY_MULTIPLIERS,
  bmrTdee,
  macros,
  type ActivityLevel,
} from '@/lib/extra'
import { formatNumber, n } from '@/lib/calc'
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
  const [weight, setWeight] = React.useState('75')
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
    setWeight('75')
    setHeight('175')
    setAge('30')
    setSex('male')
    setActivity('moderate')
    setGoal('lose')
    setDiet('balanced')
    setWeeklyRate('0.5')
  }

  const weightKg = unit === 'kg' ? n(weight) : n(weight) * LB_TO_KG

  const showRate = goal !== 'maintain'
  const rate = showRate ? n(weeklyRate) : 0

  const r = macros(
    weightKg,
    n(height),
    n(age),
    sex,
    activity,
    goal,
    diet,
    rate,
  )

  const { bmr, tdee } = bmrTdee(n(age), sex, weightKg, n(height), activity)
  void bmr
  void tdee

  const safetyFloor = sex === 'female' ? 1200 : 1500
  const belowFloor = r.targetCalories <= safetyFloor + 0.01

  const switchUnit = (u: Unit) => {
    if (u === unit) return
    if (u === 'kg') {
      setWeight(formatNumber(n(weight) * LB_TO_KG, 1))
    } else {
      setWeight(formatNumber(n(weight) / LB_TO_KG, 1))
    }
    setUnit(u)
  }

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
        Daily calorie and macro targets (protein / carbs / fat) from your TDEE, goal and chosen diet split.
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
                  onChange={(e) => setWeight(e.target.value)}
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
                  onClick={() => switchUnit(u)}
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

        <label className="block">
          <div className="text-sm font-medium mb-1.5">Sex</div>
          <div className="grid grid-cols-2 gap-1">
            {(['male', 'female'] as Sex[]).map((s) => (
              <button
                key={s}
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
        </label>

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

        <label className="block">
          <div className="text-sm font-medium mb-1.5">Goal</div>
          <div className="grid grid-cols-3 gap-1">
            {GOAL_OPTIONS.map((g) => (
              <button
                key={g.value}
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
        </label>

        <label className="block">
          <div className="text-sm font-medium mb-1.5">Diet</div>
          <div className="grid grid-cols-4 gap-1">
            {DIET_OPTIONS.map((d) => (
              <button
                key={d.value}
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
        </label>

        {showRate && (
          <label className="block">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium">Weekly Rate</span>
              <span className="text-[11px] text-muted-foreground tabular-nums">
                {formatNumber(r.weeklyRatePct, 2)}% / wk
              </span>
            </div>
            <input
              type="range"
              min={0.1}
              max={1.5}
              step={0.05}
              value={r.weeklyRatePct}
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

      <div className="mt-5">
        <PalmDisplay
          label="Daily Macros"
          value={`${formatNumber(r.protein, 0)}P / ${formatNumber(r.carbs, 0)}C / ${formatNumber(r.fat, 0)}F g`}
          sub={`${formatNumber(r.targetCalories, 0)} kcal · ${diet} split (${r.split.protein}/${r.split.carbs}/${r.split.fat})`}
        />
        <div className="px-1">
          <ResultRow label="BMR" value={`${formatNumber(r.bmr, 0)} kcal`} />
          <ResultRow label="TDEE" value={`${formatNumber(r.tdee, 0)} kcal`} sub={`× ${ACTIVITY_MULTIPLIERS[activity]} activity`} />
          <ResultRow label="Target Calories" value={`${formatNumber(r.targetCalories, 0)} kcal`} highlight />
          <ResultRow label="Daily Calorie Change" value={`${r.dailyCalorieChange >= 0 ? '+' : ''}${formatNumber(r.dailyCalorieChange, 0)} kcal`} />
          <ResultRow label="Weekly Weight Change" value={`${goal === 'maintain' ? '0' : (goal === 'lose' ? '−' : '+')}${formatNumber(r.weeklyWeightChangeKg, 2)} kg/wk`} sub={`${formatNumber(r.weeklyRatePct, 2)}% of body weight`} />
          <ResultRow label="Protein" value={`${formatNumber(r.protein, 0)} g`} sub={`${r.split.protein}% of cals`} />
          <ResultRow label="Carbs" value={`${formatNumber(r.carbs, 0)} g`} sub={`${r.split.carbs}% of cals`} />
          <ResultRow label="Fat" value={`${formatNumber(r.fat, 0)} g`} sub={`${r.split.fat}% of cals`} />
        </div>
        {belowFloor && (
          <div className="text-[11px] text-[var(--palm-accent-bright)] mt-2 leading-snug border-l-2 border-[var(--palm-accent)] pl-2">
            ⚠ Calorie target is at the safety floor ({safetyFloor} kcal) — do not eat less than this without medical advice.
          </div>
        )}
      </div>
    </PalmCard>
  )
}
