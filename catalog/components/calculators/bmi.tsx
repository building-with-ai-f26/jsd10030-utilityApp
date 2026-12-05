import { validHeight } from '@/lib/accuracy.js'
import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { bmi } from '@/lib/extra'
import { formatNumber, n } from '@/lib/calc'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { HeartPulse } from 'lucide-react'

type Unit = 'metric' | 'imperial'

const BMI_METRIC_KEY = 'calc-bmi-metric'

export function BmiCalc() {
  const [unit, setUnit] = React.useState<Unit>(() => {
    if (typeof window === 'undefined') return 'metric'
    try {
      const v = catalogSession.getItem(BMI_METRIC_KEY)
      if (v === 'false') return 'imperial'
      return 'metric'
    } catch { return 'metric' }
  })
  React.useEffect(() => { try { catalogSession.setItem(BMI_METRIC_KEY, String(unit === 'metric')) } catch {} }, [unit])
  const [weight, setWeight] = React.useState('70')
  const [height, setHeight] = React.useState('170')

  const heightValid = validHeight(height)
  const heightError = heightValid ? undefined : 'Enter a height greater than zero.'

  const reset = () => {
    setUnit('metric')
    setWeight('70')
    setHeight('170')
  }

  const isMetric = unit === 'metric'
  const { value, category } = heightValid ? bmi(
    n(weight),
    n(height),
    isMetric,
  ) : { value: 0, category: '' }

  const weightSuffix = isMetric ? 'kg' : 'lb'
  const heightSuffix = isMetric ? 'cm' : 'in'

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-[var(--palm-accent)]" />
          BMI
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Body Mass Index from weight and height, with the standard WHO weight category.
      </p>

      <label className="block mb-3">
        <div className="text-sm font-medium mb-1.5">Units</div>
        <div className="grid grid-cols-2 gap-1">
          {(['metric', 'imperial'] as Unit[]).map((u) => (
            <button
              key={u}
              onClick={() => {
                setUnit(u)
                if (u === 'metric') {
                  setWeight('70')
                  setHeight('170')
                } else {
                  setWeight('154')
                  setHeight('67')
                }
              }}
              className={
                'palm-btn-ghost palm-pressable text-sm py-1.5 ' +
                (unit === u ? 'ring-2 ring-[var(--palm-accent)]' : '')
              }
            >
              {u === 'metric' ? 'Metric (kg / cm)' : 'Imperial (lb / in)'}
            </button>
          ))}
        </div>
      </label>

      <div className="space-y-3">
        <Field label="Weight" suffix={weightSuffix} value={weight} onChange={setWeight} />
        <Field label="Height" suffix={heightSuffix} value={height} onChange={setHeight} error={heightError} />
      </div>

      {heightValid && <div className="mt-5">
        <PalmDisplay
          label="Body Mass Index"
          value={formatNumber(value, 1)}
          sub={category}
        />
        <div className="px-1">
          <ResultRow label="Category" value={category} highlight />
          <ResultRow label="Underweight" sub="BMI < 18.5" value="< 18.5" />
          <ResultRow label="Normal" sub="18.5 – 24.9" value="18.5 – 24.9" />
          <ResultRow label="Overweight" sub="25.0 – 29.9" value="25.0 – 29.9" />
          <ResultRow label="Obese" sub="BMI ≥ 30" value="≥ 30" />
        </div>
      </div>}
    </PalmCard>
  )
}
