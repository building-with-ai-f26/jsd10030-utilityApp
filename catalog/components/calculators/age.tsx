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

  const age = invalid ? null : ageCalc(birthDate, targetDate)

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
        {birth.endsWith('-02-29') && ' For February 29 birthdays, this calculator uses February 28 in other years.'}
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
          value={age ? `${age.years}y ${age.months}m ${age.days}d` : '—'}
          sub={age ? `${formatNumber(age.totalDays, 0)} total days lived` : 'Invalid input'}
        />
        <div className="px-1">
          <ResultRow label="Years" value={age ? String(age.years) : '—'} />
          <ResultRow label="Months" value={age ? String(age.months) : '—'} />
          <ResultRow label="Days" value={age ? String(age.days) : '—'} />
          <ResultRow label="Total Days" value={age ? formatNumber(age.totalDays, 0) : '—'} />
          <ResultRow
            label="Next Birthday"
            value={
              age
                ? age.nextBirthday.toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' })
                : '—'
            }
            sub={age ? `${age.daysToBirthday} ${age.daysToBirthday === 1 ? 'day' : 'days'} away` : ''}
            highlight
          />
        </div>
      </div>
    </PalmCard>
  )
}
