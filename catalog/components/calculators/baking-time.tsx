import * as React from 'react'
import { formatNumber, n } from '@/lib/calc'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Cake } from 'lucide-react'

type PanType = 'round' | 'square' | 'rectangular' | 'loaf'

const PAN_TYPES: { id: PanType; label: string; fields: ['d'] | ['side'] | ['length', 'width'] | ['length', 'width'] }[] = [
  { id: 'round', label: 'Round', fields: ['d'] },
  { id: 'square', label: 'Square', fields: ['side'] },
  { id: 'rectangular', label: 'Rectangular', fields: ['length', 'width'] },
  { id: 'loaf', label: 'Loaf', fields: ['length', 'width'] },
]

const FIELD_LABELS: Record<string, string> = {
  d: 'Diameter',
  side: 'Side',
  length: 'Length',
  width: 'Width',
}

// Compute the top-surface area (in square inches) of a pan.
function panArea(type: PanType, dim1: number, dim2: number): number {
  if (type === 'round') {
    const r = dim1 / 2
    return Math.PI * r * r
  }
  if (type === 'square') {
    return dim1 * dim1
  }
  return dim1 * dim2 // rectangular & loaf: length × width
}

export function BakingTimeCalc() {
  // getPreferredCurrency is imported for parity with other calculators (no currency state here).
  void getPreferredCurrency
  const [origType, setOrigType] = React.useState<PanType>('round')
  const [origD1, setOrigD1] = React.useState('8')
  const [origD2, setOrigD2] = React.useState('8')
  const [newType, setNewType] = React.useState<PanType>('round')
  const [newD1, setNewD1] = React.useState('9')
  const [newD2, setNewD2] = React.useState('9')
  const [origTime, setOrigTime] = React.useState('35')
  const [origTempF, setOrigTempF] = React.useState('350')
  const [newTempF, setNewTempF] = React.useState('350')

  const reset = () => {
    setOrigType('round')
    setOrigD1('8')
    setOrigD2('8')
    setNewType('round')
    setNewD1('9')
    setNewD2('9')
    setOrigTime('35')
    setOrigTempF('350')
    setNewTempF('350')
  }

  const origArea = panArea(origType, n(origD1), n(origD2))
  const newArea = panArea(newType, n(newD1), n(newD2))
  const panFactor = origArea > 0 ? Math.sqrt(newArea / origArea) : 0
  const tempFactor = n(newTempF) > 0 ? (n(origTempF) / n(newTempF)) ** 2 : 0
  const adjustedMinutes = n(origTime) * panFactor * tempFactor

  const mins = Math.max(0, adjustedMinutes)
  const hours = Math.floor(mins / 60)
  const remMins = Math.round(mins - hours * 60)
  const durationLabel =
    hours > 0 ? `${hours}h ${remMins}m` : `${formatNumber(mins, 1)} min`

  const origTypeDef = PAN_TYPES.find((p) => p.id === origType)!
  const newTypeDef = PAN_TYPES.find((p) => p.id === newType)!

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Convert">
        <span className="flex items-center gap-2">
          <Cake className="w-5 h-5 text-[var(--palm-accent)]" />
          Baking Time Adjuster
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Scale a recipe to a new pan size and oven temperature. Time scales by √(A₂/A₁) × (T₁/T₂)².
      </p>

      {/* Original pan */}
      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
        Original Pan
      </div>
      <div className="space-y-3 mb-4">
        <label className="block">
          <div className="text-sm font-medium mb-1.5">Pan Type</div>
          <div className="grid grid-cols-4 gap-1">
            {PAN_TYPES.map((p) => (
              <button
                key={p.id}
                onClick={() => setOrigType(p.id)}
                className={
                  'palm-btn-ghost palm-pressable text-[11px] py-1.5 ' +
                  (origType === p.id ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {p.label}
              </button>
            ))}
          </div>
        </label>
        {origTypeDef.fields.length === 1 ? (
          <Field
            label={FIELD_LABELS[origTypeDef.fields[0]]}
            suffix="in"
            value={origD1}
            onChange={setOrigD1}
          />
        ) : (
          <div className="flex gap-2 items-end">
            <div className="flex-1">
              <Field
                label={FIELD_LABELS[origTypeDef.fields[0]]}
                suffix="in"
                value={origD1}
                onChange={setOrigD1}
              />
            </div>
            <div className="flex-1">
              <Field
                label={FIELD_LABELS[origTypeDef.fields[1]]}
                suffix="in"
                value={origD2}
                onChange={setOrigD2}
              />
            </div>
          </div>
        )}
      </div>

      {/* New pan */}
      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
        New Pan
      </div>
      <div className="space-y-3 mb-4">
        <label className="block">
          <div className="text-sm font-medium mb-1.5">Pan Type</div>
          <div className="grid grid-cols-4 gap-1">
            {PAN_TYPES.map((p) => (
              <button
                key={p.id}
                onClick={() => setNewType(p.id)}
                className={
                  'palm-btn-ghost palm-pressable text-[11px] py-1.5 ' +
                  (newType === p.id ? 'ring-2 ring-[var(--palm-accent)]' : '')
                }
              >
                {p.label}
              </button>
            ))}
          </div>
        </label>
        {newTypeDef.fields.length === 1 ? (
          <Field
            label={FIELD_LABELS[newTypeDef.fields[0]]}
            suffix="in"
            value={newD1}
            onChange={setNewD1}
          />
        ) : (
          <div className="flex gap-2 items-end">
            <div className="flex-1">
              <Field
                label={FIELD_LABELS[newTypeDef.fields[0]]}
                suffix="in"
                value={newD1}
                onChange={setNewD1}
              />
            </div>
            <div className="flex-1">
              <Field
                label={FIELD_LABELS[newTypeDef.fields[1]]}
                suffix="in"
                value={newD2}
                onChange={setNewD2}
              />
            </div>
          </div>
        )}
      </div>

      {/* Time + temperatures */}
      <div className="space-y-3">
        <Field label="Original Baking Time" suffix="min" value={origTime} onChange={setOrigTime} />
        <div className="flex gap-2 items-end">
          <div className="flex-1">
            <Field label="Original Temp" suffix="°F" value={origTempF} onChange={setOrigTempF} />
          </div>
          <div className="flex-1">
            <Field label="New Temp" suffix="°F" value={newTempF} onChange={setNewTempF} />
          </div>
        </div>
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Adjusted Baking Time"
          value={durationLabel}
          sub={`Pan ${formatNumber(panFactor, 3)} × Temp ${formatNumber(tempFactor, 3)} × ${formatNumber(n(origTime), 0)} min`}
        />
        <div className="px-1">
          <ResultRow label="Original Area" value={`${formatNumber(origArea, 2)} in²`} sub={origTypeDef.label} />
          <ResultRow label="New Area" value={`${formatNumber(newArea, 2)} in²`} sub={newTypeDef.label} />
          <ResultRow
            label="Pan Factor"
            value={`${formatNumber(panFactor, 3)}×`}
            sub="√(A₂/A₁)"
            highlight
          />
          <ResultRow
            label="Temp Factor"
            value={`${formatNumber(tempFactor, 3)}×`}
            sub="(T₁/T₂)²"
            highlight
          />
          <ResultRow
            label="Adjusted Time"
            value={`${formatNumber(mins, 1)} min`}
            sub={durationLabel}
            highlight
          />
          <ResultRow label="Change vs Original" value={`${formatNumber((mins - n(origTime)) / Math.max(1, n(origTime)) * 100, 1)}%`} />
        </div>
      </div>
    </PalmCard>
  )
}
