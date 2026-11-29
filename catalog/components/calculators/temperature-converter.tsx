import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { formatNumber, n } from '@/lib/calc'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { Thermometer } from 'lucide-react'

type Mode = 'general' | 'oven'

const TEMP_MODE_KEY = 'calc-temp-mode'
const TEMP_MODES: Mode[] = ['general', 'oven']

// Reference table of common oven temperatures (Gas Mark / Celsius / Fahrenheit / Fan).
const OVEN_TABLE: { gas: string; c: number; f: number; fan: number }[] = [
  { gas: '¼', c: 110, f: 225, fan: 90 },
  { gas: '½', c: 120, f: 250, fan: 100 },
  { gas: '1', c: 140, f: 275, fan: 120 },
  { gas: '2', c: 150, f: 300, fan: 130 },
  { gas: '3', c: 165, f: 325, fan: 150 },
  { gas: '4', c: 180, f: 350, fan: 160 },
  { gas: '5', c: 190, f: 375, fan: 170 },
  { gas: '6', c: 200, f: 400, fan: 180 },
  { gas: '7', c: 220, f: 425, fan: 200 },
  { gas: '8', c: 230, f: 450, fan: 210 },
  { gas: '9', c: 240, f: 475, fan: 220 },
]

type InUnit = 'F' | 'C'

function fToC(f: number): number {
  return ((f - 32) * 5) / 9
}
function cToF(c: number): number {
  return (c * 9) / 5 + 32
}
function fToK(f: number): number {
  return fToC(f) + 273.15
}
function cToK(c: number): number {
  return c + 273.15
}

export function TemperatureConverterCalc() {
  // getPreferredCurrency is imported for parity with other calculators (no currency state here).
  void getPreferredCurrency
  const [mode, setMode] = React.useState<Mode>(() => {
    if (typeof window === 'undefined') return 'general'
    try {
      const v = catalogSession.getItem(TEMP_MODE_KEY) as Mode | null
      return v && TEMP_MODES.includes(v) ? v : 'general'
    } catch { return 'general' }
  })
  React.useEffect(() => { try { catalogSession.setItem(TEMP_MODE_KEY, mode) } catch {} }, [mode])
  const [input, setInput] = React.useState('100')
  const [inUnit, setInUnit] = React.useState<InUnit>('C')

  const reset = () => {
    setMode('general')
    setInput('100')
    setInUnit('C')
  }

  const value = n(input)
  // Reference celsius and fahrenheit values for the input.
  const c = inUnit === 'C' ? value : fToC(value)
  const f = inUnit === 'F' ? value : cToF(value)
  const k = c + 273.15

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Convert">
        <span className="flex items-center gap-2">
          <Thermometer className="w-5 h-5 text-[var(--palm-accent)]" />
          Temperature
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Convert between °F, °C, and K — or look up the right oven setting with a Gas Mark reference table.
      </p>

      <div className="grid grid-cols-2 gap-1.5 mb-4">
        {(['general', 'oven'] as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={
              'palm-btn-ghost palm-pressable text-sm py-2 px-3 ' +
              (mode === m ? 'ring-2 ring-[var(--palm-accent)]' : '')
            }
          >
            {m === 'general' ? 'General' : 'Oven Guide'}
          </button>
        ))}
      </div>

      {mode === 'general' && (
        <>
          <div className="space-y-3">
            <div>
              <div className="text-sm font-medium mb-1.5">Input Unit</div>
              <div className="grid grid-cols-2 gap-1.5">
                {(['C', 'F'] as InUnit[]).map((u) => (
                  <button
                    key={u}
                    onClick={() => setInUnit(u)}
                    className={
                      'palm-btn-ghost palm-pressable text-sm py-1.5 ' +
                      (inUnit === u ? 'ring-2 ring-[var(--palm-accent)]' : '')
                    }
                  >
                    °{u}
                  </button>
                ))}
              </div>
            </div>

            <Field
              label={`Temperature (°${inUnit})`}
              value={input}
              onChange={setInput}
              suffix={`°${inUnit}`}
            />
          </div>

          <div className="mt-5">
            <PalmDisplay
              label="Converted Temperature"
              value={inUnit === 'C' ? `${formatNumber(f, 2)} °F` : `${formatNumber(c, 2)} °C`}
              sub={`Input ${formatNumber(value, 2)} °${inUnit}`}
            />
            <div className="px-1">
              <ResultRow label="Celsius" value={`${formatNumber(c, 2)} °C`} highlight={inUnit !== 'C'} />
              <ResultRow label="Fahrenheit" value={`${formatNumber(f, 2)} °F`} highlight={inUnit === 'C'} />
              <ResultRow label="Kelvin" value={`${formatNumber(k, 2)} K`} />
              <ResultRow label="Boiling Δ" value={`${formatNumber(c - 100, 2)} °C from 100 °C`} />
              <ResultRow label="Freezing Δ" value={`${formatNumber(c, 2)} °C vs 0 °C`} />
            </div>
          </div>
        </>
      )}

      {mode === 'oven' && (
        <>
          <p className="text-xs text-muted-foreground mb-3">
            Common oven settings: Gas Mark (UK) ↔ °C ↔ °F ↔ Fan (convection). Fan ovens typically run ~20 °C cooler.
          </p>

          <div className="palm-input p-0 overflow-hidden mb-3">
            <div className="grid grid-cols-4 gap-px bg-border/30 text-[11px] font-semibold text-muted-foreground">
              <div className="bg-background px-2 py-1.5">Gas</div>
              <div className="bg-background px-2 py-1.5">°C</div>
              <div className="bg-background px-2 py-1.5">°F</div>
              <div className="bg-background px-2 py-1.5">Fan °C</div>
            </div>
            {OVEN_TABLE.map((row) => (
              <div
                key={row.gas}
                className="grid grid-cols-4 gap-px bg-border/30 text-sm tabular-nums"
              >
                <div className="bg-background px-2 py-1.5 font-medium">Mark {row.gas}</div>
                <div className="bg-background px-2 py-1.5">{row.c}</div>
                <div className="bg-background px-2 py-1.5">{row.f}</div>
                <div className="bg-background px-2 py-1.5">{row.fan}</div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <div>
              <div className="text-sm font-medium mb-1.5">Input Unit</div>
              <div className="grid grid-cols-2 gap-1.5">
                {(['C', 'F'] as InUnit[]).map((u) => (
                  <button
                    key={u}
                    onClick={() => setInUnit(u)}
                    className={
                      'palm-btn-ghost palm-pressable text-sm py-1.5 ' +
                      (inUnit === u ? 'ring-2 ring-[var(--palm-accent)]' : '')
                    }
                  >
                    °{u}
                  </button>
                ))}
              </div>
            </div>

            <Field
              label={`Oven Temperature (°${inUnit})`}
              value={input}
              onChange={setInput}
              suffix={`°${inUnit}`}
            />
          </div>

          <div className="mt-5">
            <PalmDisplay
              label="Converted Oven Temp"
              value={inUnit === 'C' ? `${formatNumber(f, 2)} °F` : `${formatNumber(c, 2)} °C`}
              sub={`≈ ${formatNumber(c - 20, 0)} °C fan · input ${formatNumber(value, 0)} °${inUnit}`}
            />
            <div className="px-1">
              <ResultRow label="Conventional °C" value={`${formatNumber(c, 0)} °C`} />
              <ResultRow label="Conventional °F" value={`${formatNumber(f, 0)} °F`} highlight />
              <ResultRow label="Fan / Convection" value={`${formatNumber(c - 20, 0)} °C`} sub="≈ 20 °C cooler" />
            </div>
          </div>
        </>
      )}
    </PalmCard>
  )
}
