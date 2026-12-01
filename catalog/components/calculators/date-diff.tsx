import * as React from 'react'
import { dateDiff } from '@/lib/extra'
import { formatNumber } from '@/lib/calc'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { CalendarDays } from 'lucide-react'

function dateStr(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function plusYearsStr(years: number) {
  const d = new Date()
  const month = d.getMonth()
  d.setFullYear(d.getFullYear() + years)
  if (d.getMonth() !== month) d.setDate(0)
  return dateStr(d)
}

function countUnit(count: number, unit: string) {
  return `${count} ${unit}${count === 1 ? '' : 's'}`
}

export function DateDiffCalc() {
  const [start, setStart] = React.useState(() => dateStr(new Date()))
  const [end, setEnd] = React.useState(plusYearsStr(1))

  const reset = () => {
    setStart(dateStr(new Date()))
    setEnd(plusYearsStr(1))
  }

  const startDate = new Date(start)
  const endDate = new Date(end)
  const invalid = isNaN(startDate.getTime()) || isNaN(endDate.getTime())

  const result = invalid
    ? null
    : dateDiff(startDate, endDate)

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-[var(--palm-accent)]" />
          Date Difference
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Months and years count full calendar periods. If the starting day is missing from the ending month, its last day counts.
      </p>

      <div className="space-y-3">
        <Field label="Start Date" type="date" value={start} onChange={setStart} />
        <Field label="End Date" type="date" value={end} onChange={setEnd} />
      </div>

      {invalid && (
        <div className="mt-4 text-xs text-[var(--palm-accent-bright)]">
          Please enter two valid calendar dates.
        </div>
      )}

      <div className="mt-5">
        <PalmDisplay
          label="Days Between"
          value={result ? formatNumber(result.days, 0) : '—'}
          sub={
            result
              ? [countUnit(result.weeks, 'week'), countUnit(result.months, 'month'), countUnit(result.years, 'year')].join(' · ')
              : 'Invalid input'
          }
        />
        <div className="px-1">
          <ResultRow label="Days" value={result ? formatNumber(result.days, 0) : '—'} highlight />
          <ResultRow label="Weeks" value={result ? formatNumber(result.weeks, 0) : '—'} />
          <ResultRow label="Months" value={result ? formatNumber(result.months, 0) : '—'} />
          <ResultRow label="Years" value={result ? formatNumber(result.years, 0) : '—'} />
        </div>
      </div>
    </PalmCard>
  )
}
