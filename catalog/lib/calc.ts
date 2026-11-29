/**
 * Smart number formatting helpers for the webOS Calc app.
 *
 * The rule: round to 2-5 decimal places based on context — never more.
 *
 * Strategy:
 *  - Integers (no fractional part) → 0 decimals (e.g. "5", not "5.00")
 *  - Large values (|v| ≥ 1000) → max 2 decimals (e.g. "1,234.57")
 *  - Medium values (1 ≤ |v| < 1000) → max 2 decimals (e.g. "42.50")
 *  - Small values (0.01 ≤ |v| < 1) → max 3 decimals (e.g. "0.250")
 *  - Tiny values (0 < |v| < 0.01) → max 4 decimals (e.g. "0.0012")
 *  - Zero → "0"
 *
 * Callers can still pass an explicit `maxDecimals` cap (1-5) for contexts
 * where they know the right precision (e.g. FX rates use 4).
 */

/**
 * Pick the appropriate number of decimal places for a value, given an
 * optional caller-provided cap. The result is always within 0-5.
 *
 * @param value  The number being formatted.
 * @param maxDecimals  Hard cap from the caller (default 5).
 * @returns Smart decimal count in [0, maxDecimals].
 */
export function smartDecimals(value: number, maxDecimals = 5): number {
  if (!isFinite(value) || value === 0) return 0
  const abs = Math.abs(value)
  // If the value is effectively an integer, no decimals needed.
  if (Number.isInteger(value)) return 0
  // Pick a precision tier based on magnitude.
  let tier: number
  if (abs >= 1000) tier = 2
  else if (abs >= 1) tier = 2
  else if (abs >= 0.01) tier = 3
  else tier = 4
  // Respect the caller's cap.
  return Math.min(tier, maxDecimals)
}

/**
 * Format a plain number with smart decimal precision.
 *
 * Examples:
 *   formatNumber(1234.56789)  → "1,234.57"
 *   formatNumber(42.5)        → "42.5"
 *   formatNumber(0.25)        → "0.25"
 *   formatNumber(0.00123)     → "0.0012"
 *   formatNumber(5)           → "5"
 *
 * @param value  The number to format.
 * @param maxDecimals  Hard cap on decimal places (default 5, max 5).
 *                     Values > 5 are clamped to 5.
 */
export function formatNumber(value: number, maxDecimals = 5): string {
  if (!isFinite(value)) return '0'
  const cap = Math.max(0, Math.min(5, maxDecimals))
  const decimals = smartDecimals(value, cap)
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
  }).format(value)
}

/**
 * Format a number as a percentage with smart decimal precision.
 * The value is treated as already in percent units (e.g. pass 7.5 for 7.5%).
 *
 * Examples:
 *   formatPercent(7.5)    → "7.5%"
 *   formatPercent(0.125)  → "0.13%"
 *   formatPercent(20)     → "20%"
 */
export function formatPercent(value: number): string {
  return `${formatNumber(value, 5)}%`
}

/* ===== Compound Interest =====
 * A = P (1 + r/n)^(n*t)
 * r = annual rate (decimal), n = compounds per year, t = years
 */
export function compoundInterest(p: number, r: number, n: number, t: number) {
  const rate = r / 100
  const amount = p * Math.pow(1 + rate / n, n * t)
  const interest = amount - p
  return { amount, interest }
}

/* ===== Simple Interest =====
 * SI = P * R * T / 100
 */
export function simpleInterest(p: number, r: number, t: number) {
  const interest = (p * r * t) / 100
  const amount = p + interest
  return { interest, amount }
}

/* ===== EMI =====
 * EMI = P * r * (1+r)^n / ((1+r)^n - 1)
 * r = monthly rate (annual / 12 / 100), n = total months
 */
export function emi(p: number, annualRate: number, months: number) {
  const r = annualRate / 12 / 100
  if (r === 0) {
    const emiVal = p / months
    return { emi: emiVal, totalInterest: 0, totalPayment: p, schedule: [] as { month: number; principal: number; interest: number; balance: number }[] }
  }
  const emiVal = (p * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
  const totalPayment = emiVal * months
  const totalInterest = totalPayment - p

  // build amortization (first 60 months capped when displayed)
  let balance = p
  const schedule: { month: number; principal: number; interest: number; balance: number }[] = []
  for (let i = 1; i <= months && i <= 360; i++) {
    const interestPart = balance * r
    const principalPart = emiVal - interestPart
    balance -= principalPart
    schedule.push({ month: i, principal: principalPart, interest: interestPart, balance: Math.max(0, balance) })
  }
  return { emi: emiVal, totalInterest, totalPayment, schedule }
}

/* ===== Loan Eligibility =====
 * FOIR-based heuristic: max monthly EMI = (income - obligations) * foir%
 * Then back-calculate principal from EMI formula.
 */
export function loanEligibility(
  monthlyIncome: number,
  monthlyObligations: number,
  annualRate: number,
  months: number,
  foir = 0.5,
) {
  const available = Math.max(0, monthlyIncome - monthlyObligations)
  const maxEmi = available * foir
  const r = annualRate / 12 / 100
  let maxPrincipal = 0
  if (r === 0) {
    maxPrincipal = maxEmi * months
  } else {
    maxPrincipal = (maxEmi * (Math.pow(1 + r, months) - 1)) / (r * Math.pow(1 + r, months))
  }
  return {
    availableMonthly: available,
    maxEmi,
    maxPrincipal,
    totalPayment: maxEmi * months,
    totalInterest: maxEmi * months - maxPrincipal,
  }
}

/* ===== Tip ===== */
export function tip(bill: number, tipPercent: number, people: number) {
  const tipAmt = (bill * tipPercent) / 100
  const total = bill + tipAmt
  const perPerson = people > 0 ? total / people : total
  const tipPerPerson = people > 0 ? tipAmt / people : tipAmt
  return { tipAmt, total, perPerson, tipPerPerson }
}

/* ===== Percentage helpers =====
 * Three modes:
 *  1. X% of Y
 *  2. X is what % of Y
 *  3. % change from A to B
 */
export function percentOf(x: number, y: number) {
  return (x / 100) * y
}
export function whatPercent(x: number, y: number) {
  if (y === 0) return 0
  return (x / y) * 100
}
export function percentChange(a: number, b: number) {
  if (a === 0) return 0
  return ((b - a) / a) * 100
}

/* ===== GST / Tax =====
 * Add:  total = amount * (1 + rate/100)
 * Extract: amount = total / (1 + rate/100); tax = total - amount
 */
export function addTax(amount: number, rate: number) {
  const tax = (amount * rate) / 100
  const total = amount + tax
  return { tax, total }
}
export function extractTax(total: number, rate: number) {
  const amount = total / (1 + rate / 100)
  const tax = total - amount
  return { amount, tax }
}

/* ===== Savings Goal — future value of series + lump sum
 * FV = PV(1+r)^n + PMT * (((1+r)^n - 1) / r)
 * Solve for PMT given target FV, present savings PV, months n, monthly rate r.
 */
export function savingsGoal(
  target: number,
  presentSavings: number,
  annualRate: number,
  months: number,
) {
  const r = annualRate / 12 / 100
  const fvOfPresent = presentSavings * Math.pow(1 + r, months)
  const remaining = Math.max(0, target - fvOfPresent)
  let pmt = 0
  if (r === 0) {
    pmt = remaining / months
  } else {
    pmt = (remaining * r) / (Math.pow(1 + r, months) - 1)
  }
  const totalContributions = pmt * months
  const interestEarned = target - presentSavings - totalContributions
  return {
    pmt,
    totalContributions,
    interestEarned,
    fvOfPresent,
    projectedTotal: fvOfPresent + (r === 0 ? pmt * months : pmt * ((Math.pow(1 + r, months) - 1) / r)),
  }
}

/* ===== Number parsing ===== */
export function n(v: string | number): number {
  if (typeof v === 'number') return isFinite(v) ? v : 0
  const x = parseFloat(String(v).replace(/[^0-9.\-]/g, ''))
  return isFinite(x) ? x : 0
}

/* Re-export currency formatter (defined in currencies.ts) */
export { formatCurrency } from './currencies'
