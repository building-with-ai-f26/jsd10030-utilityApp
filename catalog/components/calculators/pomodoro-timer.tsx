import * as React from 'react'
import { PalmCard, SectionTitle } from '@/components/palm/primitives'
import { Field } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Timer } from 'lucide-react'

type Phase = 'work' | 'break'

function pad2(x: number) {
  return String(x).padStart(2, '0')
}

function playChime(ctx: AudioContext, frequency: number, durationSec: number) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.value = frequency
  const now = ctx.currentTime
  // Soft attack/decay to avoid clicks.
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.18, now + 0.05)
  gain.gain.setValueAtTime(0.18, now + durationSec - 0.2)
  gain.gain.linearRampToValueAtTime(0, now + durationSec)
  osc.connect(gain).connect(ctx.destination)
  osc.start(now)
  osc.stop(now + durationSec)
}

export function PomodoroTimerCalc() {
  const [workMinutes, setWorkMinutes] = React.useState('25')
  const [breakMinutes, setBreakMinutes] = React.useState('5')
  const [phase, setPhase] = React.useState<Phase>('work')
  const [secondsRemaining, setSecondsRemaining] = React.useState(25 * 60)
  const [running, setRunning] = React.useState(false)
  const [completedCycles, setCompletedCycles] = React.useState(0)

  const audioCtxRef = React.useRef<AudioContext | null>(null)
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null)

  // Lazy-create the AudioContext on first user gesture.
  const getCtx = () => {
    if (typeof window === 'undefined') return null
    if (!audioCtxRef.current) {
      const Ctor: typeof AudioContext | undefined =
        window.AudioContext ?? (window as any).webkitAudioContext
      if (Ctor) audioCtxRef.current = new Ctor()
    }
    return audioCtxRef.current
  }

  const totalForPhase = (p: Phase) =>
    (p === 'work' ? Number(workMinutes) : Number(breakMinutes)) * 60

  // Reset the running countdown whenever the user changes phase minutes (only when paused).
  React.useEffect(() => {
    if (!running) {
      setSecondsRemaining(totalForPhase(phase))
    }
  }, [workMinutes, breakMinutes, phase, running])

  // Tick loop.
  React.useEffect(() => {
    if (!running) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }
    intervalRef.current = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev > 1) return prev - 1
        // Phase transition.
        const ctx = getCtx()
        if (ctx) {
          if (ctx.state === 'suspended') ctx.resume()
          playChime(ctx, 880, 1.5)
        }
        const nextPhase: Phase = phase === 'work' ? 'break' : 'work'
        if (phase === 'work') setCompletedCycles((c) => c + 1)
        setPhase(nextPhase)
        return totalForPhase(nextPhase)
      })
    }, 1000)
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [running, phase, workMinutes, breakMinutes])

  // Clean up the AudioContext on unmount.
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
    if (!running) {
      // Create + resume AudioContext during user gesture (required by iOS)
      const ctx = getCtx()
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {})
      }
    }
    setRunning((r) => !r)
  }

  const reset = () => {
    setRunning(false)
    setPhase('work')
    setSecondsRemaining(Number(workMinutes) * 60)
    setCompletedCycles(0)
  }

  const mm = Math.floor(secondsRemaining / 60)
  const ss = secondsRemaining % 60

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <Timer className="w-5 h-5 text-[var(--palm-accent)]" />
          Pomodoro Timer
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Work / break cycles with a soft chime at each transition. Set the durations, hit Start, and stay focused.
      </p>

      <div className="flex justify-center mb-4">
        <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
          {phase === 'work' ? 'Focus' : 'Break'} · cycle {completedCycles + 1}
        </div>
      </div>

      <div data-result-label="Time remaining" data-result-value={`${pad2(mm)}:${pad2(ss)}`} data-result-note={`${phase === 'work' ? 'Focus' : 'Break'} · cycle ${completedCycles + 1}`} className="palm-display p-6 mb-4 text-center">
        <div className="text-6xl font-semibold tabular-nums tracking-tight text-foreground">
          {pad2(mm)}:{pad2(ss)}
        </div>
        <div className="text-xs text-muted-foreground mt-1">
          {running ? 'Running' : 'Paused'} · {completedCycles} completed cycles
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <button
          onClick={startPause}
          className="palm-btn-ghost palm-pressable text-sm py-2 ring-2 ring-[var(--palm-accent)]"
        >
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={reset}
          className="palm-btn-ghost palm-pressable text-sm py-2"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field
          label="Work Duration"
          suffix="min"
          value={workMinutes}
          onChange={(v) => {
            setWorkMinutes(v)
            if (phase === 'work' && !running) setSecondsRemaining(Number(v) * 60)
          }}
        />
        <Field
          label="Break Duration"
          suffix="min"
          value={breakMinutes}
          onChange={(v) => {
            setBreakMinutes(v)
            if (phase === 'break' && !running) setSecondsRemaining(Number(v) * 60)
          }}
        />
      </div>
    </PalmCard>
  )
}
