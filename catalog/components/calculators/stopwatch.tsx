import * as React from 'react'
import { PalmCard, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Timer } from 'lucide-react'

function pad2(x: number) {
  return String(x).padStart(2, '0')
}

export function StopwatchCalc() {
  const [elapsedMs, setElapsedMs] = React.useState(0)
  const [running, setRunning] = React.useState(false)
  const [laps, setLaps] = React.useState<number[]>([])

  const rafRef = React.useRef<number | null>(null)
  const startRef = React.useRef<number>(0)
  const baseRef = React.useRef<number>(0)
  const tickRef = React.useRef<() => void>(() => {})

  React.useEffect(() => {
    const tick = () => {
      setElapsedMs(baseRef.current + (performance.now() - startRef.current))
      rafRef.current = requestAnimationFrame(tick)
    }
    tickRef.current = tick
  }, [])

  const start = () => {
    if (running) return
    startRef.current = performance.now()
    rafRef.current = requestAnimationFrame(tickRef.current)
    setRunning(true)
  }

  const pause = () => {
    if (!running) return
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    baseRef.current = elapsedMs
    rafRef.current = null
    setRunning(false)
  }

  const lap = () => {
    setLaps((l) => [elapsedMs, ...l].slice(0, 100))
  }

  const reset = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    baseRef.current = 0
    setElapsedMs(0)
    setRunning(false)
    setLaps([])
  }

  React.useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const totalCs = Math.floor(elapsedMs / 10)
  const cs = totalCs % 100
  const totalSec = Math.floor(totalCs / 100)
  const sec = totalSec % 60
  const totalMin = Math.floor(totalSec / 60)
  const min = totalMin % 60
  const hr = Math.floor(totalMin / 60)

  const format = (ms: number) => {
    const t = Math.floor(ms / 10)
    const c = t % 100
    const s = Math.floor(t / 100) % 60
    const m = Math.floor(t / 6000) % 60
    const h = Math.floor(t / 360000)
    return h > 0
      ? `${pad2(h)}:${pad2(m)}:${pad2(s)}.${pad2(c)}`
      : `${pad2(m)}:${pad2(s)}.${pad2(c)}`
  }

  const formatLapDelta = (i: number) => {
    const current = laps[i]
    const prev = i < laps.length - 1 ? laps[i + 1] : 0
    return current - prev
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <Timer className="w-5 h-5 text-[var(--palm-accent)]" />
          Stopwatch
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Precision stopwatch with lap timing. Uses performance.now() for sub-millisecond accuracy.
      </p>

      <div data-result-label="Elapsed time" data-result-value={`${hr > 0 ? pad2(hr) + ':' : ''}${pad2(min)}:${pad2(sec)}.${pad2(cs)}`} data-result-note={`${laps.length} laps`} className="palm-display p-6 mb-4 text-center">
        <div className="text-6xl font-semibold tabular-nums tracking-tight text-foreground">
          {hr > 0 ? `${pad2(hr)}:` : ''}{pad2(min)}:{pad2(sec)}
          <span className="text-3xl text-muted-foreground">.{pad2(cs)}</span>
        </div>
        <div className="text-xs text-muted-foreground mt-1">
          {running ? 'Running' : elapsedMs > 0 ? 'Paused' : 'Ready'} · {laps.length} lap{laps.length === 1 ? '' : 's'}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {!running ? (
          <button
            onClick={start}
            className="palm-btn-ghost palm-pressable text-sm py-2 ring-2 ring-[var(--palm-accent)]"
          >
            Start
          </button>
        ) : (
          <button
            onClick={pause}
            className="palm-btn-ghost palm-pressable text-sm py-2 ring-2 ring-[var(--palm-accent)]"
          >
            Pause
          </button>
        )}
        <button
          onClick={lap}
          disabled={!running}
          className="palm-btn-ghost palm-pressable text-sm py-2 disabled:opacity-40"
        >
          Lap
        </button>
        <button
          onClick={reset}
          className="palm-btn-ghost palm-pressable text-sm py-2"
        >
          Reset
        </button>
      </div>

      {laps.length > 0 && (
        <div>
          <div className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
            Laps
          </div>
          <div className="max-h-64 overflow-y-auto rounded-lg border border-border">
            <div className="grid grid-cols-3 bg-muted/50 text-[10px] font-semibold uppercase tracking-wide px-2 py-1.5 sticky top-0">
              <div> Lap</div>
              <div className="text-right">Split</div>
              <div className="text-right">Lap Δ</div>
            </div>
            {laps.map((lapMs, i) => (
              <div
                key={i}
                className="grid grid-cols-3 px-2 py-1.5 text-xs tabular-nums border-t border-border/50"
              >
                <div className="font-medium">#{laps.length - i}</div>
                <div className="text-right">{format(lapMs)}</div>
                <div className="text-right text-muted-foreground">
                  {format(formatLapDelta(i))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </PalmCard>
  )
}
