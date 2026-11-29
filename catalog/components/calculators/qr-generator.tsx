import { catalogSession } from '@/lib/catalog-session'

import * as React from 'react'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, SectionTitle } from '@/components/palm/primitives'
import { ResetButton } from '@/components/palm/reset-button'
import { QrCode } from 'lucide-react'
import QRCode from 'qrcode'

type QrType = 'text' | 'url' | 'wifi' | 'upi'

const TYPES: { id: QrType; label: string }[] = [
  { id: 'text', label: 'Text' },
  { id: 'url', label: 'URL' },
  { id: 'wifi', label: 'WiFi' },
  { id: 'upi', label: 'UPI' },
]

const QR_TYPE_KEY = 'calc-qr-type'
const QR_TYPES: QrType[] = ['text', 'url', 'wifi', 'upi']


function buildWifiString(ssid: string, password: string, encryption: string, hidden: boolean) {
  const esc = (s: string) => s.replace(/([\\;,:"])/g, '\\$1')
  return `WIFI:T:${encryption};S:${esc(ssid)};P:${esc(password)};${hidden ? 'H:true;' : ''};`
}

function buildUpiString(vpa: string, name: string, amount: string, note: string) {
  const params = new URLSearchParams()
  if (vpa) params.set('pa', vpa)
  if (name) params.set('pn', name)
  if (amount) params.set('am', amount)
  if (note) params.set('tn', note)
  return `upi://pay?${params.toString()}`
}

export function QrGeneratorCalc() {
  const showUpi = getPreferredCurrency('USD') === 'INR'
  const [type, setType] = React.useState<QrType>(() => {
    const fallback: QrType = 'text'
    if (typeof window === 'undefined') return fallback
    try {
      const v = catalogSession.getItem(QR_TYPE_KEY) as QrType | null
      // Fall back to 'text' if the persisted type is 'upi' but UPI isn't shown.
      if (v && QR_TYPES.includes(v)) {
        if (v === 'upi' && !showUpi) return fallback
        return v
      }
      return fallback
    } catch { return fallback }
  })
  React.useEffect(() => { try { catalogSession.setItem(QR_TYPE_KEY, type) } catch {} }, [type])

  // Text
  const [text, setText] = React.useState('Hello, world!')

  // URL
  const [url, setUrl] = React.useState('https://example.com')

  // WiFi
  const [ssid, setSsid] = React.useState('MyNetwork')
  const [wifiPassword, setWifiPassword] = React.useState('')
  const [encryption, setEncryption] = React.useState('WPA')
  const [hidden, setHidden] = React.useState(false)

  // UPI
  const [vpa, setVpa] = React.useState('name@upi')
  const [payeeName, setPayeeName] = React.useState('')
  const [amount, setAmount] = React.useState('')
  const [note, setNote] = React.useState('')

  const [qrUrl, setQrUrl] = React.useState<string | null>(null)

  const reset = () => {
    setType('text')
    setText('Hello, world!')
    setUrl('https://example.com')
    setSsid('MyNetwork')
    setWifiPassword('')
    setEncryption('WPA')
    setHidden(false)
    setVpa('name@upi')
    setPayeeName('')
    setAmount('')
    setNote('')
    setQrUrl(null)
  }

  const currentData = React.useMemo(() => {
    if (type === 'text') return text
    if (type === 'url') return url
    if (type === 'wifi') return buildWifiString(ssid, wifiPassword, encryption, hidden)
    if (type === 'upi') return buildUpiString(vpa, payeeName, amount, note)
    return ''
  }, [type, text, url, ssid, wifiPassword, encryption, hidden, vpa, payeeName, amount, note])

  const [error, setError] = React.useState('')
  const [revision, refresh] = React.useReducer((n: number) => n + 1, 0)
  const generate = () => refresh()

  React.useEffect(() => {
    let current = true
    setError('')
    setQrUrl(null)
    if (!currentData) return
    QRCode.toDataURL(currentData, { width: 320, margin: 4 }).then((url: string) => {
      if (current) setQrUrl(url)
    }).catch(() => {
      if (current) setError('This text is too long for a QR code. Shorten it and try again.')
    })
    return () => { current = false }
  }, [currentData, revision])

  const download = () => {
    if (!qrUrl) return
    const link = document.createElement('a')
    link.href = qrUrl
    link.download = `qr-${type}.png`
    link.click()
  }

  const visibleTypes = TYPES.filter((t) => t.id !== 'upi' || showUpi)
  const gridCols = showUpi ? 'grid-cols-4' : 'grid-cols-3'

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Personal">
        <span className="flex items-center gap-2">
          <QrCode className="w-5 h-5 text-[var(--palm-accent)]" />
          QR Generator
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Generate scannable QR codes for text, URLs, WiFi networks{showUpi ? ', or UPI payments' : '.'}.
      </p>

      <label className="block mb-3">
        <div className="text-sm font-medium mb-1.5">Type</div>
        <div className={`grid ${gridCols} gap-1`}>
          {visibleTypes.map((t) => (
            <button
              key={t.id}
              onClick={() => setType(t.id)}
              className={
                'palm-btn-ghost palm-pressable text-[11px] py-1.5 ' +
                (type === t.id ? 'ring-2 ring-[var(--palm-accent)]' : '')
              }
            >
              {t.label}
            </button>
          ))}
        </div>
      </label>

      <div className="space-y-3">
        {type === 'text' && (
          <Field label="Text" type="text" value={text} onChange={setText} />
        )}

        {type === 'url' && (
          <Field label="URL" type="text" value={url} onChange={setUrl} />
        )}

        {type === 'wifi' && (
          <>
            <Field label="Network Name (SSID)" type="text" value={ssid} onChange={setSsid} />
            <Field label="Password" type="password" value={wifiPassword} onChange={setWifiPassword} />
            <label className="block">
              <div className="text-sm font-medium mb-1.5">Encryption</div>
              <div className="grid grid-cols-3 gap-1">
                {['WPA', 'WEP', 'nopass'].map((e) => (
                  <button
                    key={e}
                    onClick={() => setEncryption(e)}
                    className={
                      'palm-btn-ghost palm-pressable text-[11px] py-1.5 ' +
                      (encryption === e ? 'ring-2 ring-[var(--palm-accent)]' : '')
                    }
                  >
                    {e === 'nopass' ? 'None' : e}
                  </button>
                ))}
              </div>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={hidden}
                onChange={(e) => setHidden(e.target.checked)}
                className="accent-[var(--palm-accent)]"
              />
              Hidden network
            </label>
          </>
        )}

        {type === 'upi' && (
          <>
            <Field label="VPA / UPI ID" type="text" value={vpa} onChange={setVpa} placeholder="name@upi" />
            <Field label="Payee Name" type="text" value={payeeName} onChange={setPayeeName} placeholder="Optional" />
            <Field label="Amount (₹)" type="text" inputMode="decimal" value={amount} onChange={setAmount} placeholder="Optional" />
            <Field label="Note" type="text" value={note} onChange={setNote} placeholder="Optional" />
          </>
        )}
      </div>

      <div className="mt-5">
        {error && <p role="alert">{error}</p>}
        {qrUrl ? (
          <div className="text-center">
            <img
              src={qrUrl}
              alt="Generated QR code"
              className="mx-auto rounded-lg border border-border bg-white"
              width={220}
              height={220}
            />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                onClick={generate}
                className="palm-btn-ghost palm-pressable text-sm py-2"
              >
                Regenerate
              </button>
              <button
                onClick={download}
                className="palm-btn-ghost palm-pressable text-sm py-2 ring-2 ring-[var(--palm-accent)]"
              >
                Download PNG
              </button>
            </div>
            <div className="mt-2 text-[10px] text-muted-foreground/70 break-all px-2">
              {type === 'wifi' ? 'WiFi network details' : currentData}
            </div>
          </div>
        ) : (
          <div className="palm-display p-4 text-center text-sm text-muted-foreground">
            Fill in the fields to generate a QR code.
          </div>
        )}
      </div>
    </PalmCard>
  )
}
