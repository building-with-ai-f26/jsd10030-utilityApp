import * as React from 'react'
import { dateDiff } from '@/lib/extra'
import { formatNumber } from '@/lib/calc'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { CalendarDays } from 'lucide-react'

function todayStr() {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function plusYearsStr(years: number) {
  const d = new Date()
  d.setFullYear(d.getFullYear() + years)
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function DateDiffCalc() {
  const [start, setStart] = React.useState(todayStr())
  const [end, setEnd] = React.useState(plusYearsStr(1))

  const reset = () => {
    setStart(todayStr())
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
        Count days, weeks, months and years between any two calendar dates.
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
              ? `${result.weeks} weeks · ${result.months} months · ${result.years} years`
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
