import * as React from 'react'
import { idealWeight } from '@/lib/extra'
import { formatNumber, n } from '@/lib/calc'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Scale } from 'lucide-react'

type Sex = 'male' | 'female'

export function IdealWeightCalc() {
  const [height, setHeight] = React.useState('175')
  const [sex, setSex] = React.useState<Sex>('male')

  const reset = () => {
    setHeight('175')
    setSex('male')
  }

  const r = idealWeight(n(height), sex)

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-[var(--palm-accent)]" />
          Ideal Weight
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Reference body weight from the Devine, Hamwi and Robinson formulas, plus a ±2 SD healthy range.
      </p>

      <div className="space-y-3">
        <Field label="Height" suffix="cm" value={height} onChange={setHeight} />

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
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Healthy Range (±2 SD)"
          value={`${formatNumber(r.sdRange.low, 1)} – ${formatNumber(r.sdRange.high, 1)} kg`}
          sub={`Average of 3 formulas = ${formatNumber(r.average, 1)} kg`}
        />
        <div className="px-1">
          <ResultRow label="Devine" value={`${formatNumber(r.devine, 1)} kg`} />
          <ResultRow label="Hamwi" value={`${formatNumber(r.hamwi, 1)} kg`} />
          <ResultRow label="Robinson" value={`${formatNumber(r.robinson, 1)} kg`} />
          <ResultRow label="Average" value={`${formatNumber(r.average, 1)} kg`} />
          <ResultRow label="Std Deviation" value={`${formatNumber(r.sd, 1)} kg`} />
          <ResultRow label="Low (−2 SD)" value={`${formatNumber(r.sdRange.low, 1)} kg`} highlight />
          <ResultRow label="High (+2 SD)" value={`${formatNumber(r.sdRange.high, 1)} kg`} highlight />
        </div>
        <div className="text-[11px] text-muted-foreground/70 mt-2 leading-snug">
          ±2 SD covers ≈ 95 % of the healthy population — values outside this range warrant a closer look.
        </div>
      </div>
    </PalmCard>
  )
}
