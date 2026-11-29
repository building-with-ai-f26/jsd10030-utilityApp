import { catalogSession } from '@/lib/catalog-session'

import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'webos-calc-currency-v1'
const EVENT_NAME = 'webos-calc-currency-change'

function readStored(): string | null {
  if (typeof window === 'undefined') return null
  try { return catalogSession.getItem(STORAGE_KEY) } catch { return null }
}

function writeStored(code: string) {
  if (typeof window === 'undefined') return
  try {
    catalogSession.setItem(STORAGE_KEY, code)
    window.dispatchEvent(new Event(EVENT_NAME))
  } catch {}
}

export function usePreferredCurrency(defaultIfUnset = 'USD'): [string, (code: string) => void] {
  const [currency, setCurrencyState] = useState<string>(() => readStored() ?? defaultIfUnset)
  useEffect(() => {
    function updateFromStorage() {
      const stored = readStored()
      if (stored && stored !== currency) setCurrencyState(stored)
    }
    window.addEventListener(EVENT_NAME, updateFromStorage)
    window.addEventListener('storage', updateFromStorage)
    return () => {
      window.removeEventListener(EVENT_NAME, updateFromStorage)
      window.removeEventListener('storage', updateFromStorage)
    }
  }, [currency])
  const setCurrency = useCallback((code: string) => { setCurrencyState(code); writeStored(code) }, [])
  return [currency, setCurrency]
}

export function getPreferredCurrency(defaultIfUnset = 'USD'): string { return readStored() ?? defaultIfUnset }
export function setPreferredCurrency(code: string) { writeStored(code) }
