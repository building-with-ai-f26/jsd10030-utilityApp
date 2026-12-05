import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { fuelCost, type FuelMode } from '@/lib/extra'
import { formatCurrency, formatNumber } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { Fuel } from 'lucide-react'

const MODES: { id: FuelMode; label: string; distanceSuffix: string; efficiencySuffix: string; priceSuffix: string }[] = [
  { id: 'lp100km', label: 'L / 100km', distanceSuffix: 'km', efficiencySuffix: 'L/100km', priceSuffix: '/L' },
  { id: 'kmpl', label: 'km / L', distanceSuffix: 'km', efficiencySuffix: 'km/L', priceSuffix: '/L' },
  { id: 'mpg', label: 'MPG (US)', distanceSuffix: 'mi', efficiencySuffix: 'mpg (US)', priceSuffix: '/US gal' },
]

const DEFAULTS: Record<FuelMode, { distance: string; efficiency: string; price: string }> = {
  lp100km: { distance: '500', efficiency: '7.5', price: '1.6' },
  kmpl: { distance: '500', efficiency: '14', price: '1.6' },
  mpg: { distance: '300', efficiency: '30', price: '3.5' },
}

const FUEL_MODE_KEY = 'calc-fuel-mode'
const FUEL_MODES: FuelMode[] = ['lp100km', 'kmpl', 'mpg']

export function FuelCalc() {
  const [mode, setMode] = React.useState<FuelMode>(() => {
    if (typeof window === 'undefined') return 'lp100km'
    try {
      const v = catalogSession.getItem(FUEL_MODE_KEY) as FuelMode | null
      return v && FUEL_MODES.includes(v) ? v : 'lp100km'
    } catch { return 'lp100km' }
  })
  React.useEffect(() => { try { catalogSession.setItem(FUEL_MODE_KEY, mode) } catch {} }, [mode])
  const [distance, setDistance] = React.useState(DEFAULTS[mode].distance)
  const [efficiency, setEfficiency] = React.useState(DEFAULTS[mode].efficiency)
  const [price, setPrice] = React.useState(DEFAULTS[mode].price)
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setMode('lp100km')
    setDistance(DEFAULTS.lp100km.distance)
    setEfficiency(DEFAULTS.lp100km.efficiency)
    setPrice(DEFAULTS.lp100km.price)
    setCurrency(getPreferredCurrency('USD'))
  }

  const switchMode = (m: FuelMode) => {
    setMode(m)
    setDistance(DEFAULTS[m].distance)
    setEfficiency(DEFAULTS[m].efficiency)
    setPrice(DEFAULTS[m].price)
  }

  const active = MODES.find((m) => m.id === mode)!
  const result = fuelCost(Number(distance.trim() || NaN), Number(efficiency.trim() || NaN), Number(price.trim() || NaN), mode)
  const fuelUnit = mode === 'mpg' ? 'US gallons' : 'litres'
  const money = (amount: number) => {
    try { return new Intl.NumberFormat(undefined, { style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount) }
    catch { return formatCurrency(amount, currency) }
  }

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <Fuel className="w-5 h-5 text-[var(--palm-accent)]" />
          Fuel Cost
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Estimate the cost of a road trip from distance, fuel efficiency and pump price — three modes supported.
      </p>

      <div role="group" aria-label="Efficiency Mode" className="block mb-3">
        <div className="text-sm font-medium mb-1.5">Efficiency Mode</div>
        <div className="grid grid-cols-3 gap-1">
          {MODES.map((m) => (
            <button
              key={m.id}
              aria-pressed={mode === m.id}
              onClick={() => switchMode(m.id)}
              className={
                'palm-btn-ghost palm-pressable text-[11px] py-1.5 ' +
                (mode === m.id ? 'ring-2 ring-[var(--palm-accent)]' : '')
              }
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <Field label="Distance" suffix={active.distanceSuffix} value={distance} onChange={setDistance} />
        <Field label="Fuel Efficiency" suffix={active.efficiencySuffix} value={efficiency} onChange={setEfficiency} />
        <Field
          label="Fuel Price"
          prefix={currencySymbol(currency)} flag={currencyFlag(currency)}
          suffix={active.priceSuffix}
          value={price}
          onChange={setPrice}
        />
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      {result ? <div className="mt-5">
        <PalmDisplay label="Trip Fuel Cost" value={money(result.cost)}
          sub={`${formatNumber(result.fuelUsed, 2)} ${fuelUnit} × ${money(Number(price))} per ${mode === 'mpg' ? 'US gallon' : 'litre'}`} />
        <div className="px-1">
          <ResultRow label="Distance" value={`${formatNumber(Number(distance), 2)} ${active.distanceSuffix}`} />
          <ResultRow label="Efficiency" value={`${formatNumber(Number(efficiency), 2)} ${active.efficiencySuffix}`} />
          <ResultRow label="Fuel Used" value={`${formatNumber(result.fuelUsed, 2)} ${fuelUnit}`} />
          <ResultRow label="Total Cost" value={money(result.cost)} highlight />
        </div>
      </div> : <p role="status" className="mt-5">Enter a positive fuel efficiency and nonnegative distance and fuel price.</p>}
    </PalmCard>
  )
}
