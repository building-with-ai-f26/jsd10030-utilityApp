import * as React from 'react'
import { workHours } from '@/lib/extra'
import { formatNumber, n } from '@/lib/calc'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Clock } from 'lucide-react'

function pad2(x: number) {
  return String(x).padStart(2, '0')
}

export function WorkHoursCalc() {
  const [clockIn, setClockIn] = React.useState('09:00')
  const [clockOut, setClockOut] = React.useState('17:30')
  const [breakMin, setBreakMin] = React.useState('30')

  const reset = () => {
    setClockIn('09:00')
    setClockOut('17:30')
    setBreakMin('30')
  }

  const result = workHours(clockIn, clockOut, n(breakMin))

  // MM:SS format (treating minutesWorked as minutes → convert to MM:SS by *60).
  const totalSec = Math.max(0, Math.round(result.minutes * 60))
  const mm = Math.floor(totalSec / 60)
  const ss = totalSec % 60

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-[var(--palm-accent)]" />
          Work Hours
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Hours worked from clock-in / clock-out times, minus an optional break. Overnight shifts are handled automatically.
      </p>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Clock In" type="text" inputMode="numeric" value={clockIn} onChange={setClockIn} suffix="HH:MM" />
          <Field label="Clock Out" type="text" inputMode="numeric" value={clockOut} onChange={setClockOut} suffix="HH:MM" />
        </div>
        <Field label="Break" suffix="minutes" value={breakMin} onChange={setBreakMin} />
      </div>

      <div className="mt-5">
        <PalmDisplay
          label="Hours Worked"
          value={`${pad2(mm)}:${pad2(ss)}`}
          sub={result.formatted}
        />
        <div className="px-1">
          <ResultRow label="Decimal Hours" value={formatNumber(result.hours, 2)} highlight />
          <ResultRow label="Total Minutes" value={formatNumber(result.minutes, 0)} />
          <ResultRow label="Formatted" value={result.formatted} />
          <ResultRow label="Break" value={`${formatNumber(n(breakMin), 0)} min`} />
        </div>
      </div>
    </PalmCard>
  )
}
