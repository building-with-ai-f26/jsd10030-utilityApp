import * as React from 'react'
import { RotateCcw, Check } from 'lucide-react'
import { haptic } from '@/lib/haptic'

interface ResetButtonProps {
  onClick: () => void
  className?: string
  label?: string
  /** Hold-to-confirm: requires long-press to actually reset.
   *  Disabled by default to preserve current UX. */
  confirmOnHold?: boolean
  /** Hold duration in ms before triggering reset (default 600). */
  holdMs?: number
}

/**
 * webOS-style reset button.
 *
 * Tap = instant reset (default behavior, matches v1).
 * If `confirmOnHold` is true, the user must long-press for `holdMs`
 * before the reset fires — the icon swaps to a check mark and a soft
 * haptic confirms the hold.
 */
export function ResetButton({
  onClick,
  className,
  label = 'Reset to defaults',
  confirmOnHold = false,
  holdMs = 600,
}: ResetButtonProps) {
  const [holding, setHolding] = React.useState(false)
  const [armed, setArmed] = React.useState(false)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearHold = React.useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    setHolding(false)
  }, [])

  const startHold = React.useCallback(() => {
    if (!confirmOnHold) {
      haptic('tap')
      onClick()
      return
    }
    setHolding(true)
    timerRef.current = setTimeout(() => {
      setArmed(true)
      haptic('success')
      onClick()
      // Reset visual state shortly after to allow the icon to flash to check.
      setTimeout(() => {
        setArmed(false)
        setHolding(false)
      }, 350)
    }, holdMs)
  }, [confirmOnHold, holdMs, onClick])

  React.useEffect(() => () => clearHold(), [clearHold])

  return (
    <button
      onClick={(e) => {
        // If confirmOnHold, the click after a successful hold should NOT fire again.
        if (confirmOnHold && !armed) {
          // The hold timer already handled it; ignore stray click.
          e.preventDefault()
        }
      }}
      onPointerDown={startHold}
      onPointerUp={clearHold}
      onPointerLeave={clearHold}
      onPointerCancel={clearHold}
      aria-label={label}
      title={confirmOnHold ? `${label} (hold to confirm)` : label}
      className={
        'palm-btn-ghost palm-pressable h-7 w-7 flex items-center justify-center text-muted-foreground hover:text-foreground relative ' +
        (className ?? '')
      }
    >
      {armed ? (
        <Check className="w-3.5 h-3.5 text-[var(--palm-green)]" />
      ) : (
        <RotateCcw className={'w-3.5 h-3.5 ' + (holding ? 'animate-spin' : '')} style={holding ? { animationDuration: '0.8s' } : undefined} />
      )}
      {confirmOnHold && holding && !armed && (
        <span
          className="absolute inset-0 rounded-full ring-2 ring-[var(--palm-accent)] pointer-events-none"
          style={{ animation: 'palm-reset-pulse 0.6s ease-out' }}
          aria-hidden
        />
      )}
      <style jsx>{`
        @keyframes palm-reset-pulse {
          0%   { transform: scale(0.9); opacity: 0.9; }
          100% { transform: scale(1.4); opacity: 0; }
        }
      `}</style>
    </button>
  )
}
