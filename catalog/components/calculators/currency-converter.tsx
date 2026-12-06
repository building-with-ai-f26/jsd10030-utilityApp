import * as React from 'react'
import { conversionCurrencies, createConversionLoader, convertCents } from '../../../src/conversion.js'
import { PalmCard, SectionTitle } from '../palm/primitives'

function money(cents: number, currency: string) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(cents / 100)
}

export function CurrencyConverter() {
  const [amount, setAmount] = React.useState('100')
  const [base, setBase] = React.useState('USD')
  const [target, setTarget] = React.useState('EUR')
  const [rateSource, setRateSource] = React.useState('reference')
  const [manualRate, setManualRate] = React.useState('')
  const [message, setMessage] = React.useState('')
  const [hasResult, setHasResult] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const loader = React.useMemo(() => createConversionLoader(), [])
  React.useEffect(() => () => loader.reset(), [loader])

  function resetResult() {
    loader.reset()
    setHasResult(false)
    setMessage('')
    setBusy(false)
  }
  async function convert(event: React.FormEvent) {
    event.preventDefault()
    setHasResult(false)
    const value = amount.trim()
    if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(value)) {
      setMessage('Enter an amount with up to nine digits and two decimal places.')
      return
    }
    const [whole, fraction = ''] = value.split('.')
    const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
    if (base === target) {
      setHasResult(true)
      setMessage(money(cents, base) + ' = ' + money(cents, target))
      return
    }
    if (rateSource === 'manual') {
      const text = manualRate.trim()
      const rate = /^\d+(?:\.\d+)?$/.test(text) ? Number(text) : NaN
      try {
        const converted = convertCents(cents, rate)
        setHasResult(true)
        setMessage(money(cents, base) + ' = ' + money(converted, target) + ' · Manual rate entered by you: 1 ' + base + ' = ' + rate + ' ' + target + '. Not a provider quote; no rate date supplied.')
      } catch { setMessage('Enter a positive, finite manual exchange rate.') }
      return
    }
    setBusy(true)
    setMessage('Looking up the reference rate…')
    try {
      const result = await loader.load({ totalCents: cents, base, target }, () => {
        setMessage('The rate service is taking longer than usual. Retrying…')
      })
      if (!result) return
      setHasResult(true)
      setMessage(money(cents, base) + ' = ' + money(result.convertedCents, target) +
        ' · 1 ' + base + ' = ' + result.rate + ' ' + target + ' · Rate dated ' + result.rateDate)
      setBusy(false)
    } catch (error) {
      setBusy(false)
      setMessage(error instanceof Error ? error.message : 'Could not load the rate. Try again.')
    }
  }
  return <PalmCard className="p-5">
    <SectionTitle kicker="Convert">Currency converter</SectionTitle>
    <form className="exchange" onSubmit={convert}>
      <label>Amount<input inputMode="decimal" value={amount} onChange={e => { resetResult(); setAmount(e.target.value) }} /></label>
      <div className="exchange-pair">
        <label>From<select value={base} onChange={e => { resetResult(); setBase(e.target.value) }}>
          {['USD', 'GBP', 'EUR'].map(c => <option key={c}>{c}</option>)}
        </select></label>
        <label>To<select value={target} onChange={e => { resetResult(); setTarget(e.target.value) }}>
          {conversionCurrencies.map((c: string) => <option key={c}>{c}</option>)}
        </select></label>
      </div>
      <label>Rate source<select aria-label="Rate source" value={rateSource} onChange={e => { resetResult(); setRateSource(e.target.value) }}>
        <option value="reference">Published reference rate</option><option value="manual">Enter rate manually</option>
      </select></label>
      {rateSource === 'manual' && <label>Manual rate · 1 {base} equals how many {target}?
        <input aria-label="Manual rate" inputMode="decimal" value={manualRate} onChange={e => { resetResult(); setManualRate(e.target.value) }}/>
      </label>}
      <button className="primary-action" disabled={busy}>Convert amount</button>
      <output data-result-label="Conversion" data-result-value={hasResult ? message : undefined} aria-live="polite">{message}</output>
      <p>Estimates use Frankfurter reference rates. Your bank or card may use a different rate.</p>
    </form>
  </PalmCard>
}
