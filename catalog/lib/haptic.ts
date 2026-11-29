/**
 * Haptic feedback helper for tactile button taps.
 * Uses the Vibration API where supported (mostly Android Chrome).
 * iOS Safari does not expose navigator.vibrate to web pages, so calls
 * silently no-op there — that is the documented web platform behavior.
 *
 * Keep patterns short (≤ 20 ms) so they feel like a tap, not a notification.
 */

export type HapticPattern = 'tap' | 'soft' | 'success' | 'warning' | 'error' | 'select'

const PATTERNS: Record<HapticPattern, number | number[]> = {
  tap: 8,
  soft: 5,
  success: [10, 20, 10],
  warning: [12, 30, 12],
  error: [15, 40, 15, 40, 15],
  select: 6,
}

let enabled = true

export function setHapticsEnabled(on: boolean) {
  enabled = on
}

export function hapticsEnabled(): boolean {
  return enabled
}

export function haptic(pattern: HapticPattern = 'tap') {
  if (!enabled) return
  if (typeof window === 'undefined') return
  const nav = navigator as Navigator & { vibrate?: (p: number | number[]) => boolean }
  if (typeof nav.vibrate !== 'function') return
  try {
    nav.vibrate(PATTERNS[pattern])
  } catch {
    /* no-op — some browsers throw on hidden pages */
  }
}
