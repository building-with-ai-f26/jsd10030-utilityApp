import * as React from 'react'
import { Field, PalmCard, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Clock } from 'lucide-react'

function pad2(x: number) {
  return String(x).padStart(2, '0')
}

function playAlarm(ctx: AudioContext) {
  // 10 beeps of 0.25s each = 2.5s × 2 overlapping = ~5s pulsing alarm.
  const beepDur = 0.25
  const gap = 0.25
  const cycles = 10
  for (let i = 0; i < cycles; i++) {
    const start = ctx.currentTime + i * (beepDur + gap)
    // Oscillator 1 — 880Hz
    const o1 = ctx.createOscillator()
    const g1 = ctx.createGain()
    o1.type = 'sine'
    o1.frequency.value = 880
    g1.gain.setValueAtTime(0, start)
    g1.gain.linearRampToValueAtTime(0.18, start + 0.02)
    g1.gain.setValueAtTime(0.18, start + beepDur - 0.03)
    g1.gain.linearRampToValueAtTime(0, start + beepDur)
    o1.connect(g1).connect(ctx.destination)
    o1.start(start)
    o1.stop(start + beepDur)
    // Oscillator 2 — 660Hz
    const o2 = ctx.createOscillator()
    const g2 = ctx.createGain()
    o2.type = 'sine'
    o2.frequency.value = 660
    g2.gain.setValueAtTime(0, start)
    g2.gain.linearRampToValueAtTime(0.14, start + 0.02)
    g2.gain.setValueAtTime(0.14, start + beepDur - 0.03)
    g2.gain.linearRampToValueAtTime(0, start + beepDur)
    o2.connect(g2).connect(ctx.destination)
    o2.start(start)
    o2.stop(start + beepDur)
  }
}

export function CountdownTimerCalc() {
  const [minutes, setMinutes] = React.useState('5')
  const [seconds, setSeconds] = React.useState('0')
  const [secondsRemaining, setSecondsRemaining] = React.useState(5 * 60)
  const [running, setRunning] = React.useState(false)
  const [finished, setFinished] = React.useState(false)

  const audioCtxRef = React.useRef<AudioContext | null>(null)
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null)

  const getCtx = () => {
    if (typeof window === 'undefined') return null
    if (!audioCtxRef.current) {
      const Ctor: typeof AudioContext | undefined =
        window.AudioContext ?? (window as any).webkitAudioContext
      if (Ctor) audioCtxRef.current = new Ctor()
    }
    return audioCtxRef.current
  }

  const totalInput = Math.max(0, Math.round(Number(minutes) * 60 + Number(seconds)))

  React.useEffect(() => {
    if (!running) {
      setSecondsRemaining(totalInput > 0 ? totalInput : 0)
      setFinished(false)
    }
  }, [minutes, seconds])

  React.useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev > 1) return prev - 1
        // Reached zero.
        const ctx = getCtx()
        if (ctx) {
          if (ctx.state === 'suspended') {
            ctx.resume().catch(() => {})
          }
          playAlarm(ctx)
        }
        // Vibrate as fallback (works on Android, silently ignored on iOS)
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          navigator.vibrate([200, 100, 200, 100, 200, 100, 200, 100, 200])
        }
        setRunning(false)
        setFinished(true)
        return 0
      })
    }, 1000)
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [running])

  React.useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {})
        audioCtxRef.current = null
      }
    }
  }, [])

  const startPause = () => {
    if (finished) {
      setFinished(false)
      setSecondsRemaining(totalInput > 0 ? totalInput : 0)
      if (totalInput > 0) {
        // Create + resume AudioContext during user gesture (required by iOS)
        const ctx = getCtx()
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().catch(() => {})
        }
        setRunning(true)
      }
      return
    }
    if (!running) {
      // Create + resume AudioContext during user gesture (required by iOS)
      const ctx = getCtx()
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {})
      }
      if (secondsRemaining === 0) setSecondsRemaining(totalInput)
      setRunning(true)
    } else {
      setRunning(false)
    }
  }

  const reset = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setRunning(false)
    setFinished(false)
    setSecondsRemaining(totalInput > 0 ? totalInput : 0)
  }

  const mm = Math.floor(secondsRemaining / 60)
  const ss = secondsRemaining % 60

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-[var(--palm-accent)]" />
          Countdown Timer
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        A simple MM:SS countdown. When it hits zero, a pulsing alarm sounds for 5 seconds.
      </p>

      <div data-result-label="Time remaining" data-result-value={`${pad2(mm)}:${pad2(ss)}`} data-result-note={finished ? 'Finished' : running ? 'Running' : 'Paused'} className="palm-display p-6 mb-4 text-center">
        <div className="text-6xl font-semibold tabular-nums tracking-tight text-foreground">
          {pad2(mm)}:{pad2(ss)}
        </div>
        <div className="text-xs text-muted-foreground mt-1">
          {finished
            ? "Time's up!"
            : running
              ? 'Counting down…'
              : secondsRemaining === 0
                ? 'Ready'
                : 'Paused'}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <button
          onClick={startPause}
          disabled={finished && totalInput === 0}
          className="palm-btn-ghost palm-pressable text-sm py-2 ring-2 ring-[var(--palm-accent)] disabled:opacity-40"
        >
          {finished ? 'Restart' : running ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={reset}
          className="palm-btn-ghost palm-pressable text-sm py-2"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Minutes" suffix="min" value={minutes} onChange={setMinutes} />
        <Field label="Seconds" suffix="sec" value={seconds} onChange={setSeconds} />
      </div>

      {finished && (
        <div className="mt-4 text-sm text-[var(--palm-accent-bright)] text-center font-semibold">
          ⏰ Time&apos;s up!
        </div>
      )}
    </PalmCard>
  )
}
