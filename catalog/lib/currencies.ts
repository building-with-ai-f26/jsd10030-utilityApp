/**
 * Shared list of all major world currencies used across every calculator
 * and the currency converter.
 *
 * The list is keyed by ISO 4217 codes — these are exactly the codes the
 * open.er-api.com endpoint returns, so the converter UI can pick from
 * the same set that the rate fetcher produces.
 *
 * Each currency carries a `flag` field — an emoji flag (regional indicator
 * pair) for fiat currencies, or a single glyph for supranational / crypto
 * units. Emoji flags render natively on iOS, Android, macOS; on Windows
 * Chrome they fall back to the 2-letter country code, which is still
 * readable.
 */

export interface Currency {
  code: string
  name: string
  symbol: string
  /** Locale-neutral symbol shown next to numeric inputs (most calculators use $ here) */
  short: string
  /**
   * Emoji flag (regional indicator pair) for the issuing country, or a
   * generic glyph for supranational currencies (EUR → 🇪🇺) and cryptos
   * (BTC → ₿). Used in dropdowns and quick-pick chips for visual scan.
   */
  flag: string
}

export const CURRENCIES: Currency[] = [
  // ── Reserve / supranational ─────────────────────────────────────────────
  { code: 'USD', name: 'US Dollar',             symbol: '$',   short: '$',    flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro',                  symbol: '€',   short: '€',    flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound',         symbol: '£',   short: '£',    flag: '🇬🇧' },
  { code: 'JPY', name: 'Japanese Yen',           symbol: '¥',   short: '¥',    flag: '🇯🇵' },
  { code: 'CNY', name: 'Chinese Yuan',           symbol: '¥',   short: '¥',    flag: '🇨🇳' },
  { code: 'INR', name: 'Indian Rupee',           symbol: '₹',   short: '₹',    flag: '🇮🇳' },
  { code: 'AUD', name: 'Australian Dollar',      symbol: 'A$',  short: 'A$',   flag: '🇦🇺' },
  { code: 'CAD', name: 'Canadian Dollar',        symbol: 'C$',  short: 'C$',   flag: '🇨🇦' },
  { code: 'CHF', name: 'Swiss Franc',            symbol: 'CHF', short: 'CHF',  flag: '🇨🇭' },
  { code: 'HKD', name: 'Hong Kong Dollar',       symbol: 'HK$', short: 'HK$',  flag: '🇭🇰' },
  { code: 'SGD', name: 'Singapore Dollar',       symbol: 'S$',  short: 'S$',   flag: '🇸🇬' },
  { code: 'NZD', name: 'New Zealand Dollar',    symbol: 'NZ$', short: 'NZ$',  flag: '🇳🇿' },
  // ── Nordics ────────────────────────────────────────────────────────────
  { code: 'SEK', name: 'Swedish Krona',          symbol: 'kr',  short: 'kr',   flag: '🇸🇪' },
  { code: 'NOK', name: 'Norwegian Krone',         symbol: 'kr',  short: 'kr',   flag: '🇳🇴' },
  { code: 'DKK', name: 'Danish Krone',            symbol: 'kr',  short: 'kr',   flag: '🇩🇰' },
  { code: 'ISK', name: 'Icelandic Krona',          symbol: 'kr',  short: 'kr',   flag: '🇮🇸' },
  // ── East Asia ──────────────────────────────────────────────────────────
  { code: 'KRW', name: 'South Korean Won',        symbol: '₩',   short: '₩',    flag: '🇰🇷' },
  { code: 'THB', name: 'Thai Baht',                symbol: '฿',  short: '฿',    flag: '🇹🇭' },
  { code: 'IDR', name: 'Indonesian Rupiah',        symbol: 'Rp', short: 'Rp',   flag: '🇮🇩' },
  { code: 'MYR', name: 'Malaysian Ringgit',        symbol: 'RM', short: 'RM',   flag: '🇲🇾' },
  { code: 'PHP', name: 'Philippine Peso',          symbol: '₱',  short: '₱',    flag: '🇵🇭' },
  { code: 'VND', name: 'Vietnamese Dong',          symbol: '₫',  short: '₫',    flag: '🇻🇳' },
  // ── Middle East ────────────────────────────────────────────────────────
  { code: 'AED', name: 'UAE Dirham',              symbol: 'د.إ', short: 'AED',  flag: '🇦🇪' },
  { code: 'SAR', name: 'Saudi Riyal',             symbol: '﷼',   short: 'SAR',  flag: '🇸🇦' },
  { code: 'QAR', name: 'Qatari Riyal',            symbol: '﷼',   short: 'QAR',  flag: '🇶🇦' },
  { code: 'KWD', name: 'Kuwaiti Dinar',           symbol: 'د.ك', short: 'KWD',  flag: '🇰🇼' },
  { code: 'BHD', name: 'Bahraini Dinar',          symbol: '.د.ب',short: 'BHD',  flag: '🇧🇭' },
  { code: 'OMR', name: 'Omani Rial',               symbol: '﷼',   short: 'OMR',  flag: '🇴🇲' },
  { code: 'JOD', name: 'Jordanian Dinar',          symbol: 'د.ا', short: 'JOD',  flag: '🇯🇴' },
  { code: 'ILS', name: 'Israeli Shekel',           symbol: '₪',  short: '₪',    flag: '🇮🇱' },
  // ── Africa ────────────────────────────────────────────────────────────
  { code: 'ZAR', name: 'South African Rand',       symbol: 'R',   short: 'R',    flag: '🇿🇦' },
  { code: 'EGP', name: 'Egyptian Pound',           symbol: '£E', short: 'E£',   flag: '🇪🇬' },
  { code: 'NGN', name: 'Nigerian Naira',            symbol: '₦',  short: '₦',    flag: '🇳🇬' },
  { code: 'KES', name: 'Kenyan Shilling',           symbol: 'KSh',short: 'KSh',  flag: '🇰🇪' },
  { code: 'UGX', name: 'Ugandan Shilling',         symbol: 'USh',short: 'USh',  flag: '🇺🇬' },
  { code: 'TZS', name: 'Tanzanian Shilling',       symbol: 'TSh',short: 'TSh',  flag: '🇹🇿' },
  { code: 'GHS', name: 'Ghanaian Cedi',            symbol: '₵',  short: '₵',    flag: '🇬🇭' },
  { code: 'ETB', name: 'Ethiopian Birr',           symbol: 'Br', short: 'Br',   flag: '🇪🇹' },
  { code: 'MAD', name: 'Moroccan Dirham',          symbol: 'د.م.',short: 'MAD', flag: '🇲🇦' },
  { code: 'DZD', name: 'Algerian Dinar',           symbol: 'د.ج',short: 'DZD',  flag: '🇩🇿' },
  { code: 'TND', name: 'Tunisian Dinar',           symbol: 'د.ت',short: 'TND',  flag: '🇹🇳' },
  // ── Americas ───────────────────────────────────────────────────────────
  { code: 'MXN', name: 'Mexican Peso',             symbol: '$',   short: 'Mex$', flag: '🇲🇽' },
  { code: 'BRL', name: 'Brazilian Real',           symbol: 'R$',  short: 'R$',   flag: '🇧🇷' },
  { code: 'ARS', name: 'Argentine Peso',           symbol: '$',  short: 'Ar$',   flag: '🇦🇷' },
  { code: 'CLP', name: 'Chilean Peso',             symbol: '$',  short: 'CLP$',  flag: '🇨🇱' },
  { code: 'COP', name: 'Colombian Peso',           symbol: '$',  short: 'Col$',  flag: '🇨🇴' },
  { code: 'PEN', name: 'Peruvian Sol',             symbol: 'S/', short: 'S/',   flag: '🇵🇪' },
  // ── Eastern Europe / Central Asia ─────────────────────────────────────
  { code: 'TRY', name: 'Turkish Lira',             symbol: '₺',  short: '₺',    flag: '🇹🇷' },
  { code: 'RUB', name: 'Russian Ruble',            symbol: '₽',  short: '₽',    flag: '🇷🇺' },
  { code: 'UAH', name: 'Ukrainian Hryvnia',        symbol: '₴',  short: '₴',    flag: '🇺🇦' },
  { code: 'PLN', name: 'Polish Zloty',             symbol: 'zł', short: 'zł',   flag: '🇵🇱' },
  { code: 'CZK', name: 'Czech Koruna',            symbol: 'Kč', short: 'Kč',   flag: '🇨🇿' },
  { code: 'HUF', name: 'Hungarian Forint',         symbol: 'Ft', short: 'Ft',   flag: '🇭🇺' },
  { code: 'RON', name: 'Romanian Leu',             symbol: 'lei',short: 'lei',  flag: '🇷🇴' },
  { code: 'BGN', name: 'Bulgarian Lev',            symbol: 'лв', short: 'лв',   flag: '🇧🇬' },
  { code: 'HRK', name: 'Croatian Kuna',            symbol: 'kn', short: 'kn',    flag: '🇭🇷' },
  { code: 'KZT', name: 'Kazakhstani Tenge',        symbol: '₸',  short: '₸',    flag: '🇰🇿' },
  { code: 'BYN', name: 'Belarusian Ruble',         symbol: 'Br', short: 'Br',   flag: '🇧🇾' },
  { code: 'GEL', name: 'Georgian Lari',            symbol: '₾',  short: '₾',    flag: '🇬🇪' },
  { code: 'AMD', name: 'Armenian Dram',            symbol: '֏',  short: 'AMD',  flag: '🇦🇲' },
  { code: 'AZN', name: 'Azerbaijani Manat',        symbol: '₼',  short: 'AZN',  flag: '🇦🇿' },
  { code: 'UZS', name: 'Uzbekistani Som',          symbol: 'soʻm',short: 'UZS', flag: '🇺🇿' },
  // ── South Asia ────────────────────────────────────────────────────────
  { code: 'PKR', name: 'Pakistani Rupee',          symbol: '₨',  short: 'PKR',  flag: '🇵🇰' },
  { code: 'BDT', name: 'Bangladeshi Taka',         symbol: '৳',  short: '৳',    flag: '🇧🇩' },
  { code: 'LKR', name: 'Sri Lankan Rupee',         symbol: 'Rs', short: 'LKR',  flag: '🇱🇰' },
  { code: 'NPR', name: 'Nepalese Rupee',           symbol: '₨',  short: 'NPR',  flag: '🇳🇵' },
]


/** Major cryptocurrencies supported by the Currency Converter. */
export const CRYPTOS: Currency[] = [
  { code: 'BTC',  name: 'Bitcoin',      symbol: '₿',   short: 'BTC',  flag: '₿' },
  { code: 'ETH',  name: 'Ethereum',     symbol: 'Ξ',   short: 'ETH',  flag: 'Ξ' },
  { code: 'USDT', name: 'Tether (USDT)', symbol: '₮',   short: 'USDT', flag: '₮' },
  { code: 'BNB',  name: 'BNB',          symbol: 'B',   short: 'BNB',  flag: '🟡' },
  { code: 'SOL',  name: 'Solana',       symbol: '◎',   short: 'SOL',  flag: '◎' },
  { code: 'XRP',  name: 'Ripple (XRP)',  symbol: '✕',   short: 'XRP',  flag: '✕' },
  { code: 'USDC', name: 'USD Coin',     symbol: '$',   short: 'USDC', flag: '💵' },
  { code: 'ADA',  name: 'Cardano',      symbol: '₳',   short: 'ADA',  flag: '₳' },
]

export const CRYPTO_OPTIONS = CRYPTOS.map((c) => ({
  value: c.code,
  label: `${c.flag} ${c.code} — ${c.name}`,
}))

/** Quick lookup of which codes are crypto. */
const CRYPTO_CODES = new Set(CRYPTOS.map((c) => c.code))

/** Returns true if `code` is a supported cryptocurrency (BTC, ETH, …). */
export function isCrypto(code: string): boolean {
  return CRYPTO_CODES.has(code)
}

/** Code → Currency lookup (fiat + crypto combined) */
export const CURRENCY_MAP: Record<string, Currency> = Object.fromEntries(
  [...CURRENCIES, ...CRYPTOS].map((c) => [c.code, c]),
)

/** Currency picklist suitable for native <select> elements (with flag prefix). */
export const CURRENCY_OPTIONS = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.flag} ${c.code} — ${c.name}`,
}))

/** Get the emoji flag for a given currency code. Returns '🌐' if unknown. */
export function currencyFlag(code: string): string {
  return CURRENCY_MAP[code]?.flag ?? '🌐'
}

/** Get the short prefix symbol for a given currency code (defaults to '$'). */
export function currencySymbol(code: string): string {
  return CURRENCY_MAP[code]?.short ?? '$'
}

/**
 * Format a number using Intl.NumberFormat for the given currency code.
 * Falls back gracefully if the currency code is unknown to Intl.
 *
 * Decimal places are capped at 4 — never more, even if the caller asks for
 * more. Currency amounts are always rounded to a sensible precision:
 *   - Integers → 0 decimals (e.g. "$5")
 *   - |v| ≥ 1   → max 2 decimals (e.g. "$42.50")
 *   - 0.01-1   → max 3 decimals
 *   - < 0.01   → max 4 decimals (e.g. "$0.0001")
 */
export function formatCurrency(
  value: number,
  currency = 'USD',
  maximumFractionDigits = 4,
): string {
  if (!isFinite(value)) value = 0
  if (isCrypto(currency)) return formatCryptoCurrency(value, currency, maximumFractionDigits)
  // Cap decimals at 4 — never more.
  const cap = Math.max(0, Math.min(4, maximumFractionDigits))
  // Smart precision: integers → 0, ≥1 → 2, 0.01-1 → 3, <0.01 → 4.
  let decimals: number
  const abs = Math.abs(value)
  if (value === 0 || Number.isInteger(value)) decimals = 0
  else if (abs >= 1) decimals = 2
  else if (abs >= 0.01) decimals = 3
  else decimals = 4
  decimals = Math.min(decimals, cap)
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: decimals,
      minimumFractionDigits: 0,
    }).format(value)
  } catch {
    const sym = currencySymbol(currency)
    return `${sym}${value.toFixed(decimals)}`
  }
}

/**
 * Format a cryptocurrency amount.
 *
 * Cryptos don't have a single canonical locale format, so we use the
 * crypto's short ticker code as a suffix. Precision is capped at 4 decimals
 * — never more — and chosen smartly based on magnitude:
 *   - ≥ 1 unit → 2 decimals (e.g. "₿ 1.25")
 *   - 0.01-1   → 3 decimals
 *   - < 0.01   → 4 decimals (e.g. "₿ 0.0001")
 */
export function formatCryptoCurrency(
  value: number,
  currency = 'BTC',
  maximumFractionDigits = 4,
): string {
  if (!isFinite(value)) value = 0
  // Cap at 4 decimals — never 8, even if a caller asks for more.
  const cap = Math.max(0, Math.min(4, maximumFractionDigits))
  const abs = Math.abs(value)
  let decimals: number
  if (value === 0 || Number.isInteger(value)) decimals = 0
  else if (abs >= 1) decimals = 2
  else if (abs >= 0.01) decimals = 3
  else decimals = 4
  decimals = Math.min(decimals, cap)
  const sym = currencySymbol(currency)
  const num = new Intl.NumberFormat(undefined, {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
  }).format(value)
  return `${sym} ${num}`
}
