import * as React from 'react'
import { ageCalc } from '@/lib/extra'
import { formatNumber } from '@/lib/calc'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Cake } from 'lucide-react'

function todayStr() {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function AgeCalc() {
  const [birth, setBirth] = React.useState('1995-06-15')
  const [target, setTarget] = React.useState(todayStr())

  const reset = () => {
    setBirth('1995-06-15')
    setTarget(todayStr())
  }

  const birthDate = new Date(birth)
  const targetDate = new Date(target)
  const invalid =
    isNaN(birthDate.getTime()) ||
    isNaN(targetDate.getTime()) ||
    targetDate.getTime() < birthDate.getTime()

  let years = 0
  let months = 0
  let days = 0
  let totalDays = 0
  let nextBirthday: Date | null = null
  let daysToBirthday = 0

  if (!invalid) {
    const r = ageCalc(birthDate, targetDate)
    years = r.years
    months = r.months
    days = r.days
    totalDays = r.totalDays

    // Next birthday from target date.
    const nb = new Date(targetDate.getFullYear(), birthDate.getMonth(), birthDate.getDate())
    if (nb.getTime() < targetDate.getTime()) {
      nb.setFullYear(nb.getFullYear() + 1)
    }
    nextBirthday = nb
    daysToBirthday = Math.ceil((nb.getTime() - targetDate.getTime()) / 86_400_000)
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <Cake className="w-5 h-5 text-[var(--palm-accent)]" />
          Age
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Exact age in years, months and days between two dates — plus a countdown to your next birthday.
      </p>

      <div className="space-y-3">
        <Field label="Date of Birth" type="date" value={birth} onChange={setBirth} />
        <Field label="Age at Date" type="date" value={target} onChange={setTarget} />
      </div>

      {invalid && (
        <div className="mt-4 text-xs text-[var(--palm-accent-bright)]">
          Please enter valid dates — the target date must be on or after the date of birth.
        </div>
      )}

      <div className="mt-5">
        <PalmDisplay
          label="Exact Age"
          value={invalid ? '—' : `${years}y ${months}m ${days}d`}
          sub={invalid ? 'Invalid input' : `${formatNumber(totalDays, 0)} total days lived`}
        />
        <div className="px-1">
          <ResultRow label="Years" value={invalid ? '—' : String(years)} />
          <ResultRow label="Months" value={invalid ? '—' : String(months)} />
          <ResultRow label="Days" value={invalid ? '—' : String(days)} />
          <ResultRow label="Total Days" value={invalid ? '—' : formatNumber(totalDays, 0)} />
          <ResultRow
            label="Next Birthday"
            value={
              invalid || !nextBirthday
                ? '—'
                : nextBirthday.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
            }
            sub={invalid ? '' : `${daysToBirthday} days away`}
            highlight
          />
        </div>
      </div>
    </PalmCard>
  )
}
