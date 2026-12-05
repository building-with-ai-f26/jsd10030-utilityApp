import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import {
  TIMEZONE_CITIES,
  resolveTimezoneCoords,
  formatTimeInZone,
  formatTimeInZoneFull,
  formatOffsetLabel,
  projectLatLng,
} from '@/lib/extra'
import { CONTINENT_PATHS } from '@/components/calculators/world-map-paths'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Globe2 } from 'lucide-react'

const MAP_W = 360
const MAP_H = 180
const MAX_FEATURED = 5

// Detect the browser's timezone, falling back to a sensible default.
function detectHomeTz(): string {
  if (typeof Intl !== 'undefined') {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
      if (tz) return tz
    } catch {
      /* ignore */
    }
  }
  return 'America/New_York'
}

// Returns {label, sub} describing a city in TIMEZONE_CITIES or a generic fallback.
function describeTz(tz: string): { city: string; country: string; region: string } {
  const c = TIMEZONE_CITIES.find((x) => x.tz === tz)
  if (c) return { city: c.city, country: c.country, region: c.region }
  const parts = tz.split('/')
  const city = parts[parts.length - 1]?.replace(/_/g, ' ') ?? tz
  return { city, country: '', region: parts[0]?.replace(/_/g, ' ') ?? '' }
}

export function TimeZoneConverter() {
  void getPreferredCurrency
  const [now, setNow] = React.useState(() => new Date())

  // Keep the timezone and featured cities available during this catalog session.
  // app switches / page reloads.
  const HOME_TZ_KEY = 'utility-suite-tz-home'
  const FEATURED_KEY = 'utility-suite-tz-featured'
  const DEFAULT_FEATURED = ['America/Los_Angeles', 'Europe/London', 'Asia/Tokyo', 'Australia/Sydney']

  const [homeTz, setHomeTz] = React.useState<string>(() => {
    if (typeof window === 'undefined') return detectHomeTz()
    try { return catalogSession.getItem(HOME_TZ_KEY) || detectHomeTz() }
    catch { return detectHomeTz() }
  })
  const [featured, setFeatured] = React.useState<string[]>(() => {
    if (typeof window === 'undefined') return DEFAULT_FEATURED
    try {
      const raw = catalogSession.getItem(FEATURED_KEY)
      if (raw) { const parsed = JSON.parse(raw); if (Array.isArray(parsed)) return parsed }
    } catch {}
    return DEFAULT_FEATURED
  })

  // Persist on change
  React.useEffect(() => {
    try { catalogSession.setItem(HOME_TZ_KEY, homeTz) } catch {}
  }, [homeTz])
  React.useEffect(() => {
    try { catalogSession.setItem(FEATURED_KEY, JSON.stringify(featured)) } catch {}
  }, [featured])

  const reset = () => {
    const auto = detectHomeTz()
    setHomeTz(auto)
    setFeatured(DEFAULT_FEATURED)
  }

  // Live clock — tick every second.
  React.useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  // All IANA timezones from TIMEZONE_CITIES, deduplicated and sorted.
  const allTzs = React.useMemo(() => {
    const seen = new Set<string>()
    const list: string[] = []
    for (const c of TIMEZONE_CITIES) {
      if (!seen.has(c.tz)) {
        seen.add(c.tz)
        list.push(c.tz)
      }
    }
    return list
  }, [])

  // Build the set of points to draw on the map: home + featured.
  const homeCoords = resolveTimezoneCoords(homeTz)
  const homeProj = projectLatLng(homeCoords.lat, homeCoords.lng, MAP_W, MAP_H)
  const featuredPoints = featured.map((tz) => {
    const coords = resolveTimezoneCoords(tz)
    const p = projectLatLng(coords.lat, coords.lng, MAP_W, MAP_H)
    return { tz, x: p.x, y: p.y }
  })

  const addFeatured = (tz: string) => {
    if (featured.includes(tz)) return
    if (featured.length >= MAX_FEATURED) return
    setFeatured([...featured, tz])
  }
  const removeFeatured = (tz: string) => {
    setFeatured(featured.filter((t) => t !== tz))
  }

  const homeInfo = describeTz(homeTz)
  const homeLabel = homeInfo.city
  const homeSub = `${formatTimeInZoneFull(now, homeTz)} · ${formatOffsetLabel(homeTz, now)}`

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Convert">
        <span className="flex items-center gap-2">
          <Globe2 className="w-5 h-5 text-[var(--palm-accent)]" />
          Time Zone Converter
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Live world clock. Set your home timezone, pin up to five featured cities, and watch the time update every second.
      </p>

      <label className="block mb-3">
        <div className="text-sm font-medium mb-1.5">Home Timezone</div>
        <select
          value={homeTz}
          onChange={(e) => setHomeTz(e.target.value)}
          className="palm-input w-full h-11 px-3 py-2 text-base font-medium"
        >
          <option value={homeTz}>
            {homeInfo.city}
            {homeInfo.country ? `, ${homeInfo.country}` : ''} ({homeTz})
          </option>
          {allTzs
            .filter((tz) => tz !== homeTz)
            .map((tz) => {
              const info = describeTz(tz)
              return (
                <option key={tz} value={tz}>
                  {info.city}
                  {info.country ? `, ${info.country}` : ''} ({tz})
                </option>
              )
            })}
        </select>
      </label>

      {/* World map */}
      <div className="bg-muted/30 rounded-lg p-1 mb-4 overflow-hidden">
        <svg
          viewBox={`0 0 ${MAP_W} ${MAP_H}`}
          className="w-full h-auto block"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="World map showing home and featured cities"
        >
          {/* Ocean background — uses CSS theme variable via style prop */}
          <rect x={0} y={0} width={MAP_W} height={MAP_H} style={{ fill: 'var(--palm-tabbar)' }} opacity={0.5} rx={3} />
          {/* Continent silhouettes — uses currentColor which inherits from text color */}
          {CONTINENT_PATHS.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="currentColor"
              stroke="currentColor"
              strokeWidth={0.4}
              strokeOpacity={0.5}
              fillRule="evenodd"
              style={{ opacity: 0.35 }}
            />
          ))}
          {/* Featured cities — webOS blue accent */}
          {featuredPoints.map((p) => (
            <g key={`f-${p.tz}`}>
              <circle cx={p.x} cy={p.y} r={2.2} style={{ fill: 'var(--palm-accent)' }} opacity={0.2}>
                <animate attributeName="r" values="2;3.5;2" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.25;0.05;0.25" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx={p.x} cy={p.y} r={1.4} style={{ fill: 'var(--palm-accent)' }} stroke="white" strokeWidth={0.3} />
            </g>
          ))}
          {/* Home city — orange accent (webOS signature) */}
          <circle cx={homeProj.x} cy={homeProj.y} r={2.8} style={{ fill: 'var(--palm-orange)' }} opacity={0.2}>
            <animate attributeName="r" values="2.5;4;2.5" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0.05;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx={homeProj.x} cy={homeProj.y} r={1.8} style={{ fill: 'var(--palm-orange)' }} stroke="white" strokeWidth={0.3} />
        </svg>
      </div>

      <PalmDisplay label={`Home · ${homeLabel}`} value={formatTimeInZoneFull(now, homeTz)} sub={`${formatOffsetLabel(homeTz, now)} · ${homeTz}`} />

      <div className="px-1 mb-3">
        <ResultRow label="Local Date" value={new Intl.DateTimeFormat(undefined, { timeZone: homeTz, weekday: 'short', month: 'short', day: 'numeric' }).format(now)} />
        <ResultRow label="UTC Offset" value={formatOffsetLabel(homeTz, now)} />
        <ResultRow label="Time Format" value={formatTimeInZone(now, homeTz)} />
      </div>

      {/* Featured cities */}
      <div className="mb-4">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
          Featured Cities ({featured.length}/{MAX_FEATURED})
        </div>
        {featured.length === 0 ? (
          <div className="text-xs text-muted-foreground italic">
            No featured cities. Add up to {MAX_FEATURED} below.
          </div>
        ) : (
          <div className="space-y-1.5">
            {featured.map((tz) => {
              const info = describeTz(tz)
              const diffFromHome =
                (new Date(now.toLocaleString('en-US', { timeZone: tz })).getTime() -
                  new Date(now.toLocaleString('en-US', { timeZone: homeTz })).getTime()) /
                (60 * 60 * 1000)
              return (
                <div
                  key={tz}
                  className="palm-btn-ghost px-3 py-2 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">
                      {info.city}
                      {info.country ? `, ${info.country}` : ''}
                    </div>
                    <div className="text-[11px] text-muted-foreground tabular-nums">
                      {formatTimeInZoneFull(now, tz)} · {formatOffsetLabel(tz, now)}
                      {diffFromHome > 0
                        ? ` · +${Math.round(diffFromHome)}h vs home`
                        : diffFromHome < 0
                        ? ` · ${Math.round(diffFromHome)}h vs home`
                        : ' · same as home'}
                    </div>
                  </div>
                  <button
                    onClick={() => removeFeatured(tz)}
                    aria-label={`Remove ${info.city}`}
                    title="Remove"
                    className="palm-btn-ghost palm-pressable h-7 w-7 flex items-center justify-center text-muted-foreground hover:text-foreground shrink-0"
                  >
                    ✕
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* All cities — scrollable, add to featured */}
      <div>
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
          All Cities
        </div>
        <div className="max-h-56 overflow-y-auto palm-input p-1.5 space-y-0.5">
          {TIMEZONE_CITIES.map((c) => {
            const isFeatured = featured.includes(c.tz)
            const isHome = c.tz === homeTz
            const canAdd = !isFeatured && !isHome && featured.length < MAX_FEATURED
            return (
              <div
                key={`${c.city}-${c.tz}`}
                className="flex items-center justify-between gap-2 px-2 py-1.5 text-sm"
              >
                <div className="min-w-0">
                  <div className="font-medium truncate">
                    {c.city}
                    {isHome ? ' · 🏠' : isFeatured ? ' · ★' : ''}
                  </div>
                  <div className="text-[11px] text-muted-foreground tabular-nums">
                    {c.country} · {formatTimeInZone(now, c.tz)} · {formatOffsetLabel(c.tz, now)}
                  </div>
                </div>
                <button
                  onClick={() => addFeatured(c.tz)}
                  disabled={!canAdd}
                  className="palm-btn-ghost palm-pressable text-[11px] px-2 py-1 disabled:opacity-30 shrink-0"
                  title={
                    isHome
                      ? 'Already your home timezone'
                      : isFeatured
                      ? 'Already featured'
                      : featured.length >= MAX_FEATURED
                      ? 'Featured list is full'
                      : 'Add to featured'
                  }
                >
                  {isFeatured ? '★' : isHome ? '🏠' : '+ Add'}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </PalmCard>
  )
}
