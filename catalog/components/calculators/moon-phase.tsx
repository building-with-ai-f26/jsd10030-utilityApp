import * as React from 'react'
import {
  moonPhase,
  moonRiseSet,
  upcomingMoonPhases,
  timezoneToLatitude,
  timezoneToLongitude,
  type MoonPhaseName,
} from '@/lib/extra'
import { PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { haptic } from '@/lib/haptic'
import { Moon, MapPin, Navigation, CalendarClock } from 'lucide-react'

interface LocationState {
  lat: number
  lon: number
  source: 'gps' | 'timezone' | 'manual'
  label?: string
}

/**
 * Render the moon as an SVG circle with the correct illuminated portion
 * for the given phase fraction.
 *
 * The illumination is drawn as an ellipse clipped to the moon's disk:
 *  - At new moon (fraction 0), the entire disk is dark.
 *  - At first quarter (fraction 0.25), the right half is lit.
 *  - At full moon (fraction 0.5), the entire disk is lit.
 *  - At last quarter (fraction 0.75), the left half is lit.
 *
 * We draw the lit portion as a path that combines:
 *  - A semicircle on the waxing/waning side (left or right half)
 *  - An ellipse whose semi-width is |cos(2π × fraction)|, representing
 *    the terminator (the day/night boundary on the moon's surface).
 */
function MoonVisual({ phaseFraction, size = 120 }: { phaseFraction: number; size?: number }) {
  // The terminator's horizontal radius (as a fraction of the moon's radius).
  // At new/full moon it's ±1 (the ellipse is a full circle), at quarter
  // phases it's 0 (a straight line).
  const cos = Math.cos(2 * Math.PI * phaseFraction)
  const terminatorWidth = Math.abs(cos) * (size / 2)
  const isWaxing = phaseFraction < 0.5  // right side lit (Northern Hemisphere view)

  // Build the lit-area path:
  // 1. Semicircle on the lit side (right if waxing, left if waning)
  // 2. Terminator ellipse — concave toward the lit side when |fraction| < 0.25
  //    or > 0.75, convex when 0.25 < fraction < 0.75.

  const r = size / 2
  const cx = r
  const cy = r

  // Determine which half is illuminated
  const litSide = isWaxing ? 'right' : 'left'

  // The terminator is an ellipse with horizontal radius = terminatorWidth
  // and vertical radius = r. It bulges toward the lit side when waxing
  // crescent / waning crescent, and toward the dark side when waxing
  // gibbous / waning gibbous.
  const isGibbous = phaseFraction > 0.25 && phaseFraction < 0.75
  // When gibbous: terminator bulges toward the dark side
  // When crescent: terminator bulges toward the lit side
  const bulgeDir = isGibbous ? (isWaxing ? 1 : -1) : (isWaxing ? -1 : 1)

  // SVG path for the lit area
  // Semicircle from top to bottom on the lit side
  const semicircleSweep = isWaxing ? 0 : 1  // 0 = right semicircle, 1 = left
  // The terminator ellipse arc
  const ellipseSweep = bulgeDir > 0 ? 0 : 1

  // Build the path:
  // Start at top of moon, arc down the lit semicircle, then arc back up the terminator
  const litPath = [
    `M ${cx} ${cy - r}`,                                          // top of moon
    `A ${r} ${r} 0 0 ${semicircleSweep} ${cx} ${cy + r}`,        // semicircle to bottom (lit side)
    `A ${terminatorWidth} ${r} 0 0 ${ellipseSweep} ${cx} ${cy - r}`, // terminator back to top
    'Z',
  ].join(' ')

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="block"
      style={{ filter: 'drop-shadow(0 0 12px rgba(42, 168, 224, 0.4))' }}
      aria-label={`Moon phase: ${Math.round(phaseFraction * 100)}% illuminated`}
      role="img"
    >
      {/* Dark side of the moon (full circle, slightly darker than background) */}
      <circle cx={cx} cy={cy} r={r} fill="#1a1f28" stroke="#2aa8e0" strokeWidth="1.5" opacity="0.95" />
      {/* Subtle surface texture on the dark side */}
      <circle cx={cx} cy={cy} r={r * 0.7} fill="#222831" opacity="0.5" />
      {/* Lit portion */}
      <path d={litPath} fill="url(#moonGradient)" />
      {/* Subtle craters on lit portion (decorative) */}
      <circle cx={cx + (isWaxing ? r * 0.3 : -r * 0.3)} cy={cy - r * 0.2} r={r * 0.08} fill="#d4d4d4" opacity="0.3" />
      <circle cx={cx + (isWaxing ? r * 0.1 : -r * 0.1)} cy={cy + r * 0.25} r={r * 0.06} fill="#d4d4d4" opacity="0.25" />
      <circle cx={cx + (isWaxing ? r * 0.4 : -r * 0.4)} cy={cy + r * 0.1} r={r * 0.05} fill="#d4d4d4" opacity="0.2" />
      <defs>
        <radialGradient id="moonGradient" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fdfaf0" />
          <stop offset="60%" stopColor="#f0ead0" />
          <stop offset="100%" stopColor="#c8be9e" />
        </radialGradient>
      </defs>
    </svg>
  )
}

function fmtTime(d: Date | null): string {
  if (!d) return '—'
  return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
}

function fmtDays(days: number): string {
  if (days < 1) return `${Math.round(days * 24)} hours`
  return `${days.toFixed(1)} days`
}

function fmtDate(d: Date): string {
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function MoonPhaseCalc() {
  const [now, setNow] = React.useState(new Date())
  const [location, setLocation] = React.useState<LocationState | null>(null)
  const [geoStatus, setGeoStatus] = React.useState<'idle' | 'loading' | 'denied' | 'error' | 'ok'>('idle')
  const [geoError, setGeoError] = React.useState<string | null>(null)

  // Use the local timezone until the user requests a more precise position.
  React.useEffect(() => {
    // Start with timezone-based location immediately
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    const tzLat = timezoneToLatitude(tz)
    const tzLon = timezoneToLongitude()
    setLocation({
      lat: tzLat,
      lon: tzLon,
      source: 'timezone',
      label: tz,
    })

    // Update the current time every minute
    const id = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(id)
  }, [])

  const phase = React.useMemo(() => moonPhase(now), [now])
  const riseSet = React.useMemo(
    () => location ? moonRiseSet(now, location.lat, location.lon) : null,
    [now, location],
  )
  const upcoming = React.useMemo(() => upcomingMoonPhases(now, 6), [now])

  function refresh() {
    haptic('tap')
    setNow(new Date())
  }

  function requestGps() {
    haptic('tap')
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      setGeoStatus('loading')
      setGeoError(null)
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          haptic('success')
          setLocation({
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
            source: 'gps',
            label: `${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`,
          })
          setGeoStatus('ok')
        },
        (err) => {
          setGeoStatus('denied')
          setGeoError(err.message)
          haptic('error')
        },
        { enableHighAccuracy: true, timeout: 10_000, maximumAge: 0 },
      )
    }
  }

  const illuminationPct = (phase.illumination * 100).toFixed(1)
  const hemisphereNote = location && location.lat < 0
    ? ' (Southern Hemisphere — phase appears mirrored)'
    : ''

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Astronomy">
        <span className="flex items-center gap-2">
          <Moon className="w-5 h-5 text-[var(--palm-accent)]" />
          Moon Phase
          <ResetButton onClick={refresh} className="ml-auto -mr-2" label="Refresh now" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        See the moon phase for your timezone. Choose Use GPS for a more precise location.
      </p>

      {/* Location status */}
      <div className="mb-4 flex items-center gap-2 text-xs">
        <MapPin className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
        {geoStatus === 'loading' && (
          <span className="text-muted-foreground">Detecting location…</span>
        )}
        {geoStatus === 'ok' && location && (
          <span className="text-[var(--palm-green)]">
            GPS: {location.label}
            <span className="text-muted-foreground ml-1">· {location.lat.toFixed(1)}°, {location.lon.toFixed(1)}°</span>
          </span>
        )}
        {(geoStatus === 'denied' || geoStatus === 'error' || geoStatus === 'idle') && location && (
          <>
            <span className="text-muted-foreground">
              Timezone: {location.label}
              <span className="ml-1 opacity-70">· {location.lat.toFixed(1)}°, {location.lon.toFixed(1)}° (approx)</span>
            </span>
            {geoStatus === 'denied' && (
              <button
                onClick={requestGps}
                className="ml-auto palm-btn-ghost palm-pressable h-7 px-2 flex items-center gap-1 text-[11px] font-medium"
              >
                <Navigation className="w-3 h-3" /> Use GPS
              </button>
            )}
          </>
        )}
      </div>
      {geoError && (
        <div className="mb-3 text-[11px] text-amber-500/80">{geoError}</div>
      )}

      {/* Moon visual + primary display */}
      <div className="flex items-center gap-4 mb-4">
        <div className="shrink-0 pt-2 pl-1">
          <MoonVisual phaseFraction={phase.phaseFraction} size={120} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="palm-kicker text-[10px] font-semibold mb-1">CURRENT PHASE</div>
          <div data-result-label="Moon phase" data-result-value={phase.phaseName} className="text-2xl font-semibold leading-tight">{phase.phaseName}</div>
          <div className="text-sm text-muted-foreground mt-1">
            {illuminationPct}% illuminated · age {phase.age.toFixed(1)} days
          </div>
          <div className="text-[11px] text-muted-foreground/70 mt-0.5">
            {phase.isWaxing ? 'Waxing' : 'Waning'}{hemisphereNote}
          </div>
        </div>
      </div>

      {/* Key results */}
      <div className="px-1">
        <ResultRow label="Illumination" value={`${illuminationPct}%`} highlight />
        <ResultRow label="Moon Age" value={`${phase.age.toFixed(1)} days`} sub="Days since last new moon" />
        <ResultRow label="Phase Progress" value={`${(phase.phaseFraction * 100).toFixed(1)}%`} sub="Of the 29.53-day synodic cycle" />
        <ResultRow label="Next New Moon" value={fmtDays(phase.daysToNewMoon)} sub="Darkest sky — best for stargazing" />
        <ResultRow label="Next Full Moon" value={fmtDays(phase.daysToFullMoon)} highlight sub="Brightest — rises at sunset" />
        {riseSet && riseSet.isVisible && (
          <>
            <ResultRow label="Moonrise" value={fmtTime(riseSet.rise)} sub="Approximate local time" />
            <ResultRow label="Moonset" value={fmtTime(riseSet.set)} sub="Approximate local time" />
          </>
        )}
        {riseSet && !riseSet.isVisible && (
          <ResultRow label="Moonrise / Set" value="—" sub="Moon may not rise/set at this latitude today" />
        )}
      </div>

      {/* Upcoming phases */}
      <div className="mt-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
          <CalendarClock className="w-3.5 h-3.5" /> Upcoming Phases
        </div>
        <div className="rounded-lg border border-border overflow-hidden">
          {upcoming.map((ev, i) => (
            <div
              key={i}
              className={'flex items-center gap-3 px-3 py-2.5 ' + (i > 0 ? 'border-t border-border/40' : '')}
            >
              <div className="shrink-0">
                <MiniMoon phaseName={ev.name} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold">{ev.name}</div>
                <div className="text-[11px] text-muted-foreground truncate">{ev.description}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-sm font-medium tabular-nums">{fmtDate(ev.date)}</div>
                <div className="text-[11px] text-muted-foreground tabular-nums">
                  {ev.date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PalmCard>
  )
}

/** Small inline moon icon for the upcoming-phases list. */
function MiniMoon({ phaseName }: { phaseName: MoonPhaseName }) {
  const fraction: Record<MoonPhaseName, number> = {
    'New Moon': 0,
    'Waxing Crescent': 0.125,
    'First Quarter': 0.25,
    'Waxing Gibbous': 0.375,
    'Full Moon': 0.5,
    'Waning Gibbous': 0.625,
    'Last Quarter': 0.75,
    'Waning Crescent': 0.875,
  }
  const f = fraction[phaseName]
  return <MoonVisual phaseFraction={f} size={28} />
}
