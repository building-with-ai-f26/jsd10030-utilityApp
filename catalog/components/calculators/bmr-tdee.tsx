import { validHeight } from '@/lib/accuracy.js'
import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import {
  ACTIVITY_MULTIPLIERS,
  bmrTdee,
  type ActivityLevel,
} from '@/lib/extra'
import { formatNumber, n } from '@/lib/calc'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Flame } from 'lucide-react'

type Sex = 'male' | 'female'

const ACTIVITY_OPTIONS: { value: ActivityLevel; label: string }[] = [
  { value: 'sedentary', label: 'Sedentary (little or no exercise)' },
  { value: 'light', label: 'Light (1–3 days/week)' },
  { value: 'moderate', label: 'Moderate (3–5 days/week)' },
  { value: 'active', label: 'Active (6–7 days/week)' },
  { value: 'veryActive', label: 'Very Active (physical job)' },
]

const BMR_SEX_KEY = 'calc-bmr-sex'
const BMR_ACTIVITY_KEY = 'calc-bmr-activity'
const BMR_SEXES: Sex[] = ['male', 'female']
const BMR_ACTIVITIES: ActivityLevel[] = ['sedentary', 'light', 'moderate', 'active', 'veryActive']

export function BmrTdeeCalc() {
  const [age, setAge] = React.useState('30')
  const [sex, setSex] = React.useState<Sex>(() => {
    if (typeof window === 'undefined') return 'male'
    try {
      const v = catalogSession.getItem(BMR_SEX_KEY) as Sex | null
      return v && BMR_SEXES.includes(v) ? v : 'male'
    } catch { return 'male' }
  })
  React.useEffect(() => { try { catalogSession.setItem(BMR_SEX_KEY, sex) } catch {} }, [sex])
  const [weight, setWeight] = React.useState('75')
  const [height, setHeight] = React.useState('175')
  const [activity, setActivity] = React.useState<ActivityLevel>(() => {
    if (typeof window === 'undefined') return 'moderate'
    try {
      const v = catalogSession.getItem(BMR_ACTIVITY_KEY) as ActivityLevel | null
      return v && BMR_ACTIVITIES.includes(v) ? v : 'moderate'
    } catch { return 'moderate' }
  })
  React.useEffect(() => { try { catalogSession.setItem(BMR_ACTIVITY_KEY, activity) } catch {} }, [activity])

  const heightValid = validHeight(height)
  const heightError = heightValid ? undefined : 'Enter a height greater than zero.'

  const reset = () => {
    setAge('30')
    setSex('male')
    setWeight('75')
    setHeight('175')
    setActivity('moderate')
  }

  const { bmr, tdee } = heightValid ? bmrTdee(n(age), sex, n(weight), n(height), activity) : { bmr: 0, tdee: 0 }

  // Calorie targets: ~500 kcal/day deficit to lose, +500 to gain.
  const lose = Math.max(bmr * 0.9, tdee - 500)
  const gain = tdee + 500
  const maintain = tdee

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-[var(--palm-accent)]" />
          BMR / TDEE
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Mifflin-St Jeor BMR scaled by your activity level to find your Total Daily Energy Expenditure.
      </p>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Age" suffix="yrs" value={age} onChange={setAge} />
          <Field label="Weight" suffix="kg" value={weight} onChange={setWeight} />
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

        <Field label="Height" suffix="cm" value={height} onChange={setHeight} error={heightError} />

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
      </div>

      {heightValid && <div className="mt-5">
        <PalmDisplay
          label="Total Daily Energy"
          value={`${formatNumber(tdee, 0)} kcal`}
          sub={`BMR ${formatNumber(bmr, 0)} kcal × ${ACTIVITY_MULTIPLIERS[activity]} activity`}
        />
        <div className="px-1">
          <ResultRow label="BMR (at rest)" value={`${formatNumber(bmr, 0)} kcal`} />
          <ResultRow label="Maintenance" value={`${formatNumber(maintain, 0)} kcal`} />
          <ResultRow label="Lose (~0.5 kg/wk)" value={`${formatNumber(lose, 0)} kcal`} highlight />
          <ResultRow label="Gain (~0.5 kg/wk)" value={`${formatNumber(gain, 0)} kcal`} highlight />
        </div>
      </div>}
    </PalmCard>
  )
}
