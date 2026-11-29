import * as React from 'react'
import { jetLag, TIMEZONE_CITIES, tzOffsetMinutes } from '@/lib/extra'
import { formatNumber } from '@/lib/calc'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Plane } from 'lucide-react'

const CUSTOM_LABEL = 'Custom timezones'

// All IANA tz values found in TIMEZONE_CITIES, deduped and sorted.
const ALL_TZS = Array.from(new Set(TIMEZONE_CITIES.map((c) => c.tz))).sort()

function tzLabel(tz: string): string {
  const c = TIMEZONE_CITIES.find((x) => x.tz === tz)
  if (c) return `${c.city}, ${c.country} (${tz})`
  return tz
}

export function JetLagCalc() {
  // getPreferredCurrency is imported for parity with other calculators (no currency state here).
  void getPreferredCurrency
  const [fromTz, setFromTz] = React.useState('America/New_York')
  const [toTz, setToTz] = React.useState('Asia/Tokyo')

  const reset = () => {
    setFromTz('America/New_York')
    setToTz('Asia/Tokyo')
  }

  const r = jetLag(fromTz, toTz)

  const directionLabel =
    r.direction === 'east'
      ? `Eastbound · arrive later in the day`
      : r.direction === 'west'
      ? `Westbound · arrive earlier in the day`
      : 'No change'

  // Adjustment schedule: day-by-day hints for shifting sleep.
  const schedule: { day: number; tip: string }[] = []
  if (r.absHours > 0) {
    const dir = r.direction === 'east' ? 'earlier' : 'later'
    const perDay = 1 // shift ~1h per day
    for (let d = 1; d <= r.recoveryDays; d++) {
      const hours = Math.min(d * perDay, Math.ceil(r.absHours))
      schedule.push({
        day: d,
        tip: `Shift sleep/wake ~${hours}h ${dir} than usual.`,
      })
    }
  }

  // Quick bill calculator-style section: arrival time at to-tz when departure is "now" in from-tz.
  const departureOffset = tzOffsetMinutes(fromTz)
  const arrivalOffset = tzOffsetMinutes(toTz)

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Travel">
        <span className="flex items-center gap-2">
          <Plane className="w-5 h-5 text-[var(--palm-accent)]" />
          Jet Lag Calculator
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Estimate the timezone gap, recovery time, and a day-by-day sleep-adjustment plan.
      </p>

      <div className="space-y-3">
        <label className="block">
          <div className="text-sm font-medium mb-1.5">From Timezone</div>
          <select
            value={fromTz}
            onChange={(e) => setFromTz(e.target.value)}
            className="palm-input w-full h-11 px-3 py-2 text-base font-medium"
          >
            <optgroup label={CUSTOM_LABEL}>
              {ALL_TZS.map((tz) => (
                <option key={tz} value={tz}>
                  {tzLabel(tz)}
                </option>
              ))}
            </optgroup>
          </select>
        </label>

        <label className="block">
          <div className="text-sm font-medium mb-1.5">To Timezone</div>
          <select
            value={toTz}
            onChange={(e) => setToTz(e.target.value)}
            className="palm-input w-full h-11 px-3 py-2 text-base font-medium"
          >
            <optgroup label={CUSTOM_LABEL}>
              {ALL_TZS.map((tz) => (
                <option key={tz} value={tz}>
                  {tzLabel(tz)}
                </option>
              ))}
            </optgroup>
          </select>
        </label>
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Jet Lag"
          value={`${r.diffHours >= 0 ? '+' : ''}${formatNumber(r.diffHours, 1)}h`}
          sub={directionLabel}
        />
        <div className="px-1">
          <ResultRow label="From Offset" value={`UTC${departureOffset >= 0 ? '+' : ''}${formatNumber(departureOffset / 60, 1)}h`} />
          <ResultRow label="To Offset" value={`UTC${arrivalOffset >= 0 ? '+' : ''}${formatNumber(arrivalOffset / 60, 1)}h`} />
          <ResultRow
            label="Timezone Gap"
            value={`${formatNumber(r.absHours, 1)}h`}
            sub={directionLabel}
            highlight
          />
          <ResultRow
            label="Recovery Days"
            value={`${r.recoveryDays} day${r.recoveryDays === 1 ? '' : 's'}`}
            highlight
          />
        </div>
      </div>

      {schedule.length > 0 && (
        <div className="mt-4">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
            Adjustment Schedule
          </div>
          <div className="space-y-1.5">
            {schedule.map((s) => (
              <div
                key={s.day}
                className="palm-btn-ghost px-3 py-2 flex items-center gap-3 text-sm"
              >
                <span className="text-[11px] font-semibold text-muted-foreground tabular-nums shrink-0">
                  Day {s.day}
                </span>
                <span className="text-sm">{s.tip}</span>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-muted-foreground/70 mt-2 leading-relaxed">
            Tip: get morning sunlight in your destination, stay hydrated, and avoid caffeine close to the local bedtime.
          </p>
        </div>
      )}
    </PalmCard>
  )
}
