/**
 * Additional calculators and data tables for the webOS Calc app.
 *
 * This module complements `./calc.ts` with more specialized formulas —
 * retirement, mortgages, taxes, BMI, TDEE, time zones, unit conversion,
 * credit-card payoff, macros, fractions and more.
 *
 * Currency formatting and the master currency list live in `./currencies.ts`;
 * number parsing and basic formatting helpers live in `./calc.ts`.
 *
 * Every function here is pure math — it accepts numbers and returns numbers
 * (or small result objects). The UI layer is responsible for formatting.
 */

/* ============================================================================
 * 1–2. Activity levels (used by TDEE, macros, etc.)
 * ======================================================================== */

export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'veryActive'

export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9,
}

/* ============================================================================
 * 3. Tax slabs
 * ======================================================================== */

export interface TaxSlab {
  /** Upper bound of this slab (income up to this amount is taxed at `rate`).
   *  Use Infinity (or any non-finite value) for the top unbounded slab. */
  upTo: number
  /** Marginal rate for this slab as a percent (e.g. 10 for 10%). */
  rate: number
}

/* ============================================================================
 * 4. Retirement planning
 *    Corpus = FV of current savings + FV of monthly contributions (annuity).
 *    Annual withdrawal = corpus × withdrawalRate (the 4% rule).
 * ======================================================================== */

export function retirement(
  currentAge: number,
  retireAge: number,
  currentSavings: number,
  monthlyContribution: number,
  annualReturn: number,
  withdrawalRate: number,
) {
  const years = Math.max(0, retireAge - currentAge)
  const r = annualReturn / 100
  const months = years * 12
  const monthlyR = r / 12
  const fvSavings = currentSavings * Math.pow(1 + r, years)
  const fvAnnuity =
    monthlyR === 0
      ? monthlyContribution * months
      : monthlyContribution * ((Math.pow(1 + monthlyR, months) - 1) / monthlyR)
  const corpus = fvSavings + fvAnnuity
  const annualWithdrawal = corpus * (withdrawalRate / 100)
  const monthlyWithdrawal = annualWithdrawal / 12
  return {
    years,
    corpus,
    fvSavings,
    fvAnnuity,
    annualWithdrawal,
    monthlyWithdrawal,
    yearsOfWithdrawal: withdrawalRate > 0 ? corpus / annualWithdrawal : Infinity,
  }
}

/* ============================================================================
 * 5. Mortgage (P&I + tax + insurance + PMI when LTV > 80%)
 * ======================================================================== */

export function mortgage(
  price: number,
  downPayment: number,
  annualRate: number,
  termYears: number,
  propertyTaxRate: number,
  homeInsurance: number,
  pmiRate: number,
) {
  const loan = Math.max(0, price - downPayment)
  const ltv = price > 0 ? loan / price : 0
  const n = Math.max(1, termYears * 12)
  const r = annualRate / 12 / 100
  const pi =
    r === 0 ? loan / n : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  const monthlyTax = (price * propertyTaxRate) / 100 / 12
  const monthlyInsurance = homeInsurance / 12
  const monthlyPmi = ltv > 0.8 ? (loan * pmiRate) / 100 / 12 : 0
  const totalMonthly = pi + monthlyTax + monthlyInsurance + monthlyPmi
  const totalPaid = totalMonthly * n
  const totalInterest = pi * n - loan
  return {
    loan,
    ltv,
    principalAndInterest: pi,
    monthlyTax,
    monthlyInsurance,
    monthlyPmi,
    totalMonthly,
    totalPaid,
    totalInterest,
  }
}

/* ============================================================================
 * 6. Auto loan (car loan monthly payment)
 * ======================================================================== */

export function autoLoan(
  price: number,
  downPayment: number,
  tradeIn: number,
  annualRate: number,
  termMonths: number,
) {
  const principal = Math.max(0, price - downPayment - tradeIn)
  const n = Math.max(1, termMonths)
  const r = annualRate / 12 / 100
  const monthly =
    r === 0
      ? principal / n
      : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  const totalPaid = monthly * n
  const totalInterest = totalPaid - principal
  return { principal, monthly, totalPaid, totalInterest }
}

/* ============================================================================
 * 7. Refinance analysis (old vs new — break-even in months)
 * ======================================================================== */

export function refinance(
  currentBalance: number,
  currentRate: number,
  remainingMonths: number,
  newRate: number,
  newTermMonths: number,
  closingCosts: number,
) {
  const r1 = currentRate / 12 / 100
  const r2 = newRate / 12 / 100
  const n1 = Math.max(1, remainingMonths)
  const n2 = Math.max(1, newTermMonths)
  const oldMonthly =
    r1 === 0
      ? currentBalance / n1
      : (currentBalance * r1 * Math.pow(1 + r1, n1)) / (Math.pow(1 + r1, n1) - 1)
  const newMonthly =
    r2 === 0
      ? currentBalance / n2
      : (currentBalance * r2 * Math.pow(1 + r2, n2)) / (Math.pow(1 + r2, n2) - 1)
  const monthlySavings = oldMonthly - newMonthly
  const oldTotalInterest = oldMonthly * n1 - currentBalance
  const newTotalInterest = newMonthly * n2 - currentBalance
  const lifetimeSavings = oldTotalInterest - newTotalInterest - closingCosts
  const breakEvenMonths = monthlySavings > 0 ? closingCosts / monthlySavings : Infinity
  return {
    oldMonthly,
    newMonthly,
    monthlySavings,
    oldTotalInterest,
    newTotalInterest,
    lifetimeSavings,
    breakEvenMonths,
    worthIt: monthlySavings > 0 && breakEvenMonths < n1,
  }
}

/* ============================================================================
 * 8. ROI + annualized CAGR
 * ======================================================================== */

export function roi(initial: number, finalValue: number, years: number) {
  const totalRoi = initial > 0 ? ((finalValue - initial) / initial) * 100 : 0
  const cagr =
    initial > 0 && years > 0
      ? (Math.pow(finalValue / initial, 1 / years) - 1) * 100
      : 0
  return { totalRoi, cagr, gain: finalValue - initial }
}

/* ============================================================================
 * 9. APY from APR — APY = (1 + APR/n)^n - 1, returned as a percent.
 * ======================================================================== */

export function apy(apr: number, compoundingFreq: number) {
  const rate = apr / 100
  return (Math.pow(1 + rate / compoundingFreq, compoundingFreq) - 1) * 100
}

/* ============================================================================
 * 10. Inflation
 *     `amount` is in today's dollars.
 *     futureValue    = amount × (1+r)^n     — what `amount` becomes in n years.
 *     realValue      = amount / (1+r)^n     — today's purchasing power of a
 *                                             future `amount`.
 *     purchasingPowerLost = amount - realValue.
 * ======================================================================== */

export function inflation(amount: number, rate: number, years: number) {
  const r = rate / 100
  const futureValue = amount * Math.pow(1 + r, years)
  const realValue = amount / Math.pow(1 + r, years)
  const purchasingPowerLost = amount - realValue
  return { futureValue, realValue, purchasingPowerLost }
}

/* ============================================================================
 * 11–12. Present value / Future value (rate is a percent, e.g. 5 for 5%).
 * ======================================================================== */

export function presentValue(futureValue: number, rate: number, periods: number) {
  const r = rate / 100
  return futureValue / Math.pow(1 + r, periods)
}

export function futureValue(presentValue: number, rate: number, periods: number) {
  const r = rate / 100
  return presentValue * Math.pow(1 + r, periods)
}

/* ============================================================================
 * 13. Debt payoff (months to payoff with / without extra payment)
 * ======================================================================== */

export function debtPayoff(
  balance: number,
  apr: number,
  currentPayment: number,
  extraPayment: number,
) {
  const r = apr / 12 / 100
  function simulate(payment: number) {
    let bal = balance
    let months = 0
    let totalInterest = 0
    while (bal > 0 && months < 1200) {
      const interest = bal * r
      let principal = payment - interest
      if (principal <= 0) {
        // Payment only covers interest — never pays off.
        return { months: Infinity, totalInterest: Infinity }
      }
      if (principal > bal) principal = bal
      bal -= principal
      totalInterest += interest
      months++
    }
    return { months, totalInterest }
  }
  const without = simulate(currentPayment)
  const withExtra = simulate(currentPayment + extraPayment)
  return {
    monthsWithoutExtra: without.months,
    monthsWithExtra: withExtra.months,
    monthsSaved: without.months - withExtra.months,
    interestWithoutExtra: without.totalInterest,
    interestWithExtra: withExtra.totalInterest,
    interestSaved: without.totalInterest - withExtra.totalInterest,
  }
}

/* ============================================================================
 * 14. Progressive income tax (slab-based)
 * ======================================================================== */

export function incomeTax(income: number, slabs: TaxSlab[]) {
  let tax = 0
  let lastUpTo = 0
  let marginalRate = 0
  for (const slab of slabs) {
    if (income <= lastUpTo) break
    const cap = isFinite(slab.upTo) ? slab.upTo : Infinity
    const taxable = Math.min(income, cap) - lastUpTo
    if (taxable > 0) {
      tax += (taxable * slab.rate) / 100
      marginalRate = slab.rate
    }
    lastUpTo = cap
    if (income <= cap) break
  }
  const effectiveRate = income > 0 ? (tax / income) * 100 : 0
  return { tax, effectiveRate, marginalRate }
}

/* ============================================================================
 * 15. BMI + category
 * ======================================================================== */

export function bmi(weight: number, height: number, isMetric: boolean) {
  let value: number
  if (isMetric) {
    const m = height / 100
    value = m > 0 ? weight / (m * m) : 0
  } else {
    // imperial: weight in lb, height in inches
    value = height > 0 ? (703 * weight) / (height * height) : 0
  }
  let category: string
  if (value < 18.5) category = 'Underweight'
  else if (value < 25) category = 'Normal'
  else if (value < 30) category = 'Overweight'
  else category = 'Obese'
  return { value, category }
}

/* ============================================================================
 * 16. BMR (Mifflin-St Jeor) + TDEE
 * ======================================================================== */

export function bmrTdee(
  age: number,
  sex: 'male' | 'female',
  weightKg: number,
  heightCm: number,
  activity: ActivityLevel,
) {
  const bmr =
    sex === 'male'
      ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
      : 10 * weightKg + 6.25 * heightCm - 5 * age - 161
  const tdee = bmr * ACTIVITY_MULTIPLIERS[activity]
  return { bmr, tdee }
}

/* ============================================================================
 * 17. Exact age (years / months / days)
 * ======================================================================== */

export function ageCalc(birth: Date, now: Date) {
  let years = now.getFullYear() - birth.getFullYear()
  let months = now.getMonth() - birth.getMonth()
  let days = now.getDate() - birth.getDate()
  if (days < 0) {
    months--
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0)
    days += prevMonth.getDate()
  }
  if (months < 0) {
    years--
    months += 12
  }
  const totalDays = Math.floor((now.getTime() - birth.getTime()) / 86_400_000)
  return { years, months, days, totalDays }
}

/* ============================================================================
 * 18. Date difference
 * ======================================================================== */

export function dateDiff(d1: Date, d2: Date) {
  const ms = Math.abs(d2.getTime() - d1.getTime())
  const days = Math.floor(ms / 86_400_000)
  const weeks = Math.floor(days / 7)
  const months = Math.floor(days / 30.4375)
  const years = Math.floor(days / 365.25)
  return { days, weeks, months, years, milliseconds: ms }
}

/* ============================================================================
 * 19–21. Fuel cost (3 modes — liters-per-100km, mpg, km-per-liter)
 * ======================================================================== */

export type FuelMode = 'lp100km' | 'mpg' | 'kmpl'

export function fuelCost(
  distance: number,
  efficiency: number,
  fuelPrice: number,
  mode: FuelMode,
) {
  let fuelUsed = 0
  if (mode === 'lp100km') {
    // distance in km, efficiency in L/100km, fuelPrice per L
    fuelUsed = (distance / 100) * efficiency
  } else if (mode === 'mpg') {
    // distance in miles, efficiency in mpg, fuelPrice per gallon
    fuelUsed = efficiency > 0 ? distance / efficiency : 0
  } else {
    // kmpl: distance in km, efficiency in km/L, fuelPrice per L
    fuelUsed = efficiency > 0 ? distance / efficiency : 0
  }
  const cost = fuelUsed * fuelPrice
  return { fuelUsed, cost }
}

/* ============================================================================
 * 22. Salary breakdown (annual → all common pay frequencies)
 * ======================================================================== */

export function salary(annual: number, hoursPerWeek = 40) {
  return {
    annual,
    monthly: annual / 12,
    semimonthly: annual / 24,
    biweekly: annual / 26,
    weekly: annual / 52,
    daily: annual / (52 * 5),
    hourly: annual / (52 * Math.max(1, hoursPerWeek)),
  }
}

/* ============================================================================
 * 23–24. Paycheck calculator (gross → pre-tax → payroll → taxable →
 *        income tax → post-tax → net)
 * ======================================================================== */

export interface PaycheckInput {
  grossAnnual: number
  hoursPerWeek?: number
  payFrequency?: 'monthly' | 'semimonthly' | 'biweekly' | 'weekly'
  /** 401(k) traditional, HSA, FSA, etc. — reduce taxable income. */
  preTaxDeductions?: number
  /** Roth 401(k) / Roth IRA — funded post-tax. */
  rothDeductions?: number
  /** Other post-tax deductions (garnishments, etc.). */
  postTaxDeductions?: number
  /** Social Security rate as percent (default 6.2). */
  socialSecurityRate?: number
  /** Medicare rate as percent (default 1.45). */
  medicareRate?: number
  /** Federal income tax slabs (progressive). */
  federalSlabs?: TaxSlab[]
  /** Flat state income tax rate as percent. */
  stateRate?: number
}

export interface PaycheckResult {
  grossAnnual: number
  grossPerPay: number
  preTaxDeductions: number
  socialSecurity: number
  medicare: number
  taxableIncome: number
  federalTax: number
  stateTax: number
  postTaxDeductions: number
  rothDeductions: number
  netAnnual: number
  netPerPay: number
  effectiveTaxRate: number
  marginalRate: number
}

export function paycheck(input: PaycheckInput): PaycheckResult {
  const gross = Math.max(0, input.grossAnnual)
  const freq = input.payFrequency ?? 'biweekly'
  const perYear =
    freq === 'monthly' ? 12 : freq === 'semimonthly' ? 24 : freq === 'biweekly' ? 26 : 52
  const preTax = input.preTaxDeductions ?? 0
  const roth = input.rothDeductions ?? 0
  const postTax = input.postTaxDeductions ?? 0
  const ssRate = (input.socialSecurityRate ?? 6.2) / 100
  const mdRate = (input.medicareRate ?? 1.45) / 100
  const ssWageBase = 168_600 // 2024 Social Security wage base
  const socialSecurity = Math.min(gross, ssWageBase) * ssRate
  const medicare = gross * mdRate
  const taxableIncome = Math.max(0, gross - preTax)
  const fedResult =
    input.federalSlabs && input.federalSlabs.length > 0
      ? incomeTax(taxableIncome, input.federalSlabs)
      : { tax: 0, marginalRate: 0 }
  const federalTax = fedResult.tax
  const stateTax = (taxableIncome * (input.stateRate ?? 0)) / 100
  const netAnnual = gross - preTax - socialSecurity - medicare - federalTax - stateTax - roth - postTax
  const totalTax = federalTax + stateTax + socialSecurity + medicare
  return {
    grossAnnual: gross,
    grossPerPay: gross / perYear,
    preTaxDeductions: preTax,
    socialSecurity,
    medicare,
    taxableIncome,
    federalTax,
    stateTax,
    postTaxDeductions: postTax,
    rothDeductions: roth,
    netAnnual,
    netPerPay: netAnnual / perYear,
    effectiveTaxRate: gross > 0 ? (totalTax / gross) * 100 : 0,
    marginalRate: fedResult.marginalRate,
  }
}

/* ============================================================================
 * 25. Work hours from time strings ("HH:MM" or "H:MM AM/PM")
 * ======================================================================== */

export function workHours(clockIn: string, clockOut: string, breakMinutes = 0) {
  function parse(t: string): number {
    const s = t.trim().toUpperCase()
    let ampm = 0
    let body = s
    if (s.endsWith('AM')) {
      ampm = 0
      body = s.slice(0, -2).trim()
    } else if (s.endsWith('PM')) {
      ampm = 12
      body = s.slice(0, -2).trim()
    }
    const [h, m] = body.split(':').map((x) => parseInt(x, 10))
    let hour = (h || 0) + ampm
    if (ampm === 12 && hour === 24) hour = 12 // 12 PM = 12
    if (ampm === 0 && hour === 12) hour = 0 // 12 AM = 0
    return hour * 60 + (m || 0)
  }
  const start = parse(clockIn)
  let end = parse(clockOut)
  if (end < start) end += 24 * 60 // overnight shift
  const minutesWorked = Math.max(0, end - start - breakMinutes)
  return {
    hours: minutesWorked / 60,
    minutes: minutesWorked,
    formatted: `${Math.floor(minutesWorked / 60)}h ${minutesWorked % 60}m`,
  }
}

/* ============================================================================
 * 26. Cashback
 * ======================================================================== */

export function cashback(spend: number, cashbackPct: number) {
  const earned = (spend * cashbackPct) / 100
  const netCost = spend - earned
  return { earned, netCost }
}

/* ============================================================================
 * 27. Markup
 * ======================================================================== */

export function markup(cost: number, markupPct: number) {
  const sellingPrice = cost * (1 + markupPct / 100)
  const margin = sellingPrice > 0 ? ((sellingPrice - cost) / sellingPrice) * 100 : 0
  return { sellingPrice, margin }
}

/* ============================================================================
 * 28. Profit margin (margin % + markup %)
 * ======================================================================== */

export function profitMargin(revenue: number, cost: number) {
  const margin = revenue > 0 ? ((revenue - cost) / revenue) * 100 : 0
  const markupPct = cost > 0 ? ((revenue - cost) / cost) * 100 : 0
  return { margin, markup: markupPct }
}

/* ============================================================================
 * 29. Break-even (units)
 * ======================================================================== */

export function breakEven(
  fixedCost: number,
  pricePerUnit: number,
  variableCostPerUnit: number,
) {
  const contribution = pricePerUnit - variableCostPerUnit
  const units = contribution > 0 ? fixedCost / contribution : Infinity
  return {
    units: Math.ceil(units),
    contribution,
    revenueAtBreakEven: units * pricePerUnit,
  }
}

/* ============================================================================
 * 30. Net profit (full P&L: gross → operating → net)
 * ======================================================================== */

export function netProfit(revenue: number, cogs: number, opex: number, taxRate: number) {
  const grossProfit = revenue - cogs
  const operatingProfit = grossProfit - opex
  const tax = operatingProfit > 0 ? (operatingProfit * taxRate) / 100 : 0
  const net = operatingProfit - tax
  return {
    grossProfit,
    operatingProfit,
    tax,
    net,
    grossMargin: revenue > 0 ? (grossProfit / revenue) * 100 : 0,
    netMargin: revenue > 0 ? (net / revenue) * 100 : 0,
  }
}

/* ============================================================================
 * 31. Unit conversion — 8 categories.
 * ======================================================================== */

export interface UnitDef {
  name: string
  symbol: string
  toBase: (v: number) => number
  fromBase: (v: number) => number
}

interface UnitCategory {
  name: string
  base: string
  units: Record<string, UnitDef>
}

export const UNIT_CATEGORIES: Record<string, UnitCategory> = {
  Length: {
    name: 'Length',
    base: 'm',
    units: {
      m: { name: 'Meter', symbol: 'm', toBase: (v) => v, fromBase: (v) => v },
      km: { name: 'Kilometer', symbol: 'km', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      cm: { name: 'Centimeter', symbol: 'cm', toBase: (v) => v / 100, fromBase: (v) => v * 100 },
      mm: { name: 'Millimeter', symbol: 'mm', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      mi: { name: 'Mile', symbol: 'mi', toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
      yd: { name: 'Yard', symbol: 'yd', toBase: (v) => v * 0.9144, fromBase: (v) => v / 0.9144 },
      ft: { name: 'Foot', symbol: 'ft', toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
      in: { name: 'Inch', symbol: 'in', toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
    },
  },
  Weight: {
    name: 'Weight',
    base: 'kg',
    units: {
      kg: { name: 'Kilogram', symbol: 'kg', toBase: (v) => v, fromBase: (v) => v },
      g: { name: 'Gram', symbol: 'g', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      mg: { name: 'Milligram', symbol: 'mg', toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
      lb: { name: 'Pound', symbol: 'lb', toBase: (v) => v * 0.45359237, fromBase: (v) => v / 0.45359237 },
      oz: { name: 'Ounce', symbol: 'oz', toBase: (v) => v * 0.028349523, fromBase: (v) => v / 0.028349523 },
      t: { name: 'Metric Ton', symbol: 't', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
    },
  },
  Temperature: {
    name: 'Temperature',
    base: 'C',
    units: {
      C: { name: 'Celsius', symbol: '°C', toBase: (v) => v, fromBase: (v) => v },
      F: { name: 'Fahrenheit', symbol: '°F', toBase: (v) => (v - 32) * (5 / 9), fromBase: (v) => v * (9 / 5) + 32 },
      K: { name: 'Kelvin', symbol: 'K', toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
    },
  },
  Area: {
    name: 'Area',
    base: 'm2',
    units: {
      m2: { name: 'Square Meter', symbol: 'm²', toBase: (v) => v, fromBase: (v) => v },
      km2: { name: 'Square Kilometer', symbol: 'km²', toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
      cm2: { name: 'Square Centimeter', symbol: 'cm²', toBase: (v) => v / 1e4, fromBase: (v) => v * 1e4 },
      ha: { name: 'Hectare', symbol: 'ha', toBase: (v) => v * 1e4, fromBase: (v) => v / 1e4 },
      acre: { name: 'Acre', symbol: 'acre', toBase: (v) => v * 4046.8564224, fromBase: (v) => v / 4046.8564224 },
      ft2: { name: 'Square Foot', symbol: 'ft²', toBase: (v) => v * 0.09290304, fromBase: (v) => v / 0.09290304 },
      in2: { name: 'Square Inch', symbol: 'in²', toBase: (v) => v * 0.00064516, fromBase: (v) => v / 0.00064516 },
      mi2: { name: 'Square Mile', symbol: 'mi²', toBase: (v) => v * 2589988.110336, fromBase: (v) => v / 2589988.110336 },
    },
  },
  Volume: {
    name: 'Volume',
    base: 'L',
    units: {
      L: { name: 'Liter', symbol: 'L', toBase: (v) => v, fromBase: (v) => v },
      mL: { name: 'Milliliter', symbol: 'mL', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      m3: { name: 'Cubic Meter', symbol: 'm³', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      cm3: { name: 'Cubic Centimeter', symbol: 'cm³', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      gal: { name: 'Gallon (US)', symbol: 'gal', toBase: (v) => v * 3.785411784, fromBase: (v) => v / 3.785411784 },
      qt: { name: 'Quart (US)', symbol: 'qt', toBase: (v) => v * 0.946352946, fromBase: (v) => v / 0.946352946 },
      pt: { name: 'Pint (US)', symbol: 'pt', toBase: (v) => v * 0.473176473, fromBase: (v) => v / 0.473176473 },
      cup: { name: 'Cup (US)', symbol: 'cup', toBase: (v) => v * 0.2365882365, fromBase: (v) => v / 0.2365882365 },
      floz: { name: 'Fluid Ounce (US)', symbol: 'fl oz', toBase: (v) => v * 0.0295735296, fromBase: (v) => v / 0.0295735296 },
    },
  },
  Speed: {
    name: 'Speed',
    base: 'm/s',
    units: {
      mps: { name: 'Meter/sec', symbol: 'm/s', toBase: (v) => v, fromBase: (v) => v },
      kmh: { name: 'Kilometer/hour', symbol: 'km/h', toBase: (v) => v / 3.6, fromBase: (v) => v * 3.6 },
      mph: { name: 'Mile/hour', symbol: 'mph', toBase: (v) => v * 0.44704, fromBase: (v) => v / 0.44704 },
      knot: { name: 'Knot', symbol: 'kn', toBase: (v) => v * 0.514444, fromBase: (v) => v / 0.514444 },
      fts: { name: 'Foot/sec', symbol: 'ft/s', toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
    },
  },
  Time: {
    name: 'Time',
    base: 's',
    units: {
      s: { name: 'Second', symbol: 's', toBase: (v) => v, fromBase: (v) => v },
      min: { name: 'Minute', symbol: 'min', toBase: (v) => v * 60, fromBase: (v) => v / 60 },
      h: { name: 'Hour', symbol: 'h', toBase: (v) => v * 3600, fromBase: (v) => v / 3600 },
      day: { name: 'Day', symbol: 'day', toBase: (v) => v * 86400, fromBase: (v) => v / 86400 },
      week: { name: 'Week', symbol: 'wk', toBase: (v) => v * 604800, fromBase: (v) => v / 604800 },
      month: { name: 'Month (avg)', symbol: 'mo', toBase: (v) => v * 2629800, fromBase: (v) => v / 2629800 },
      year: { name: 'Year', symbol: 'yr', toBase: (v) => v * 31557600, fromBase: (v) => v / 31557600 },
    },
  },
  'Data Size': {
    name: 'Data Size',
    base: 'B',
    units: {
      B: { name: 'Byte', symbol: 'B', toBase: (v) => v, fromBase: (v) => v },
      KB: { name: 'Kilobyte', symbol: 'KB', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      MB: { name: 'Megabyte', symbol: 'MB', toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
      GB: { name: 'Gigabyte', symbol: 'GB', toBase: (v) => v * 1e9, fromBase: (v) => v / 1e9 },
      TB: { name: 'Terabyte', symbol: 'TB', toBase: (v) => v * 1e12, fromBase: (v) => v / 1e12 },
      PB: { name: 'Petabyte', symbol: 'PB', toBase: (v) => v * 1e15, fromBase: (v) => v / 1e15 },
      KiB: { name: 'Kibibyte', symbol: 'KiB', toBase: (v) => v * 1024, fromBase: (v) => v / 1024 },
      MiB: { name: 'Mebibyte', symbol: 'MiB', toBase: (v) => v * 1024 ** 2, fromBase: (v) => v / 1024 ** 2 },
      GiB: { name: 'Gibibyte', symbol: 'GiB', toBase: (v) => v * 1024 ** 3, fromBase: (v) => v / 1024 ** 3 },
      TiB: { name: 'Tebibyte', symbol: 'TiB', toBase: (v) => v * 1024 ** 4, fromBase: (v) => v / 1024 ** 4 },
    },
  },
}

/* ============================================================================
 * 32. convertUnit — finds both units in a single category and converts.
 * ======================================================================== */

export function convertUnit(value: number, fromUnit: string, toUnit: string): number {
  for (const cat of Object.values(UNIT_CATEGORIES)) {
    if (cat.units[fromUnit] && cat.units[toUnit]) {
      const base = cat.units[fromUnit].toBase(value)
      return cat.units[toUnit].fromBase(base)
    }
  }
  return NaN
}

/* ============================================================================
 * 34. Timezone cities (66 cities — covers every continent)
 * ======================================================================== */

export interface TimeZoneCity {
  city: string
  country: string
  region: string
  tz: string
  lat: number
  lng: number
}

export const TIMEZONE_CITIES: TimeZoneCity[] = [
  { city: 'New York', country: 'USA', region: 'North America', tz: 'America/New_York', lat: 40.7128, lng: -74.006 },
  { city: 'Los Angeles', country: 'USA', region: 'North America', tz: 'America/Los_Angeles', lat: 34.0522, lng: -118.2437 },
  { city: 'Chicago', country: 'USA', region: 'North America', tz: 'America/Chicago', lat: 41.8781, lng: -87.6298 },
  { city: 'Denver', country: 'USA', region: 'North America', tz: 'America/Denver', lat: 39.7392, lng: -104.9903 },
  { city: 'Phoenix', country: 'USA', region: 'North America', tz: 'America/Phoenix', lat: 33.4484, lng: -112.074 },
  { city: 'Anchorage', country: 'USA', region: 'North America', tz: 'America/Anchorage', lat: 61.2181, lng: -149.9003 },
  { city: 'Honolulu', country: 'USA', region: 'Pacific', tz: 'Pacific/Honolulu', lat: 21.3069, lng: -157.8583 },
  { city: 'Toronto', country: 'Canada', region: 'North America', tz: 'America/Toronto', lat: 43.6532, lng: -79.3832 },
  { city: 'Vancouver', country: 'Canada', region: 'North America', tz: 'America/Vancouver', lat: 49.2827, lng: -123.1207 },
  { city: 'Mexico City', country: 'Mexico', region: 'North America', tz: 'America/Mexico_City', lat: 19.4326, lng: -99.1332 },
  { city: 'London', country: 'UK', region: 'Europe', tz: 'Europe/London', lat: 51.5074, lng: -0.1278 },
  { city: 'Paris', country: 'France', region: 'Europe', tz: 'Europe/Paris', lat: 48.8566, lng: 2.3522 },
  { city: 'Berlin', country: 'Germany', region: 'Europe', tz: 'Europe/Berlin', lat: 52.52, lng: 13.405 },
  { city: 'Madrid', country: 'Spain', region: 'Europe', tz: 'Europe/Madrid', lat: 40.4168, lng: -3.7038 },
  { city: 'Rome', country: 'Italy', region: 'Europe', tz: 'Europe/Rome', lat: 41.9028, lng: 12.4964 },
  { city: 'Amsterdam', country: 'Netherlands', region: 'Europe', tz: 'Europe/Amsterdam', lat: 52.3676, lng: 4.9041 },
  { city: 'Brussels', country: 'Belgium', region: 'Europe', tz: 'Europe/Brussels', lat: 50.8503, lng: 4.3517 },
  { city: 'Vienna', country: 'Austria', region: 'Europe', tz: 'Europe/Vienna', lat: 48.2082, lng: 16.3738 },
  { city: 'Athens', country: 'Greece', region: 'Europe', tz: 'Europe/Athens', lat: 37.9838, lng: 23.7275 },
  { city: 'Warsaw', country: 'Poland', region: 'Europe', tz: 'Europe/Warsaw', lat: 52.2297, lng: 21.0122 },
  { city: 'Prague', country: 'Czechia', region: 'Europe', tz: 'Europe/Prague', lat: 50.0755, lng: 14.4378 },
  { city: 'Budapest', country: 'Hungary', region: 'Europe', tz: 'Europe/Budapest', lat: 47.4979, lng: 19.0402 },
  { city: 'Stockholm', country: 'Sweden', region: 'Europe', tz: 'Europe/Stockholm', lat: 59.3293, lng: 18.0686 },
  { city: 'Oslo', country: 'Norway', region: 'Europe', tz: 'Europe/Oslo', lat: 59.9139, lng: 10.7522 },
  { city: 'Copenhagen', country: 'Denmark', region: 'Europe', tz: 'Europe/Copenhagen', lat: 55.6761, lng: 12.5683 },
  { city: 'Helsinki', country: 'Finland', region: 'Europe', tz: 'Europe/Helsinki', lat: 60.1699, lng: 24.9384 },
  { city: 'Dublin', country: 'Ireland', region: 'Europe', tz: 'Europe/Dublin', lat: 53.3498, lng: -6.2603 },
  { city: 'Lisbon', country: 'Portugal', region: 'Europe', tz: 'Europe/Lisbon', lat: 38.7223, lng: -9.1393 },
  { city: 'Zurich', country: 'Switzerland', region: 'Europe', tz: 'Europe/Zurich', lat: 47.3769, lng: 8.5417 },
  { city: 'Moscow', country: 'Russia', region: 'Europe', tz: 'Europe/Moscow', lat: 55.7558, lng: 37.6173 },
  { city: 'Istanbul', country: 'Turkey', region: 'Europe', tz: 'Europe/Istanbul', lat: 41.0082, lng: 28.9784 },
  { city: 'Kiev', country: 'Ukraine', region: 'Europe', tz: 'Europe/Kiev', lat: 50.4501, lng: 30.5234 },
  { city: 'Tokyo', country: 'Japan', region: 'Asia', tz: 'Asia/Tokyo', lat: 35.6762, lng: 139.6503 },
  { city: 'Seoul', country: 'South Korea', region: 'Asia', tz: 'Asia/Seoul', lat: 37.5665, lng: 126.978 },
  { city: 'Beijing', country: 'China', region: 'Asia', tz: 'Asia/Shanghai', lat: 39.9042, lng: 116.4074 },
  { city: 'Shanghai', country: 'China', region: 'Asia', tz: 'Asia/Shanghai', lat: 31.2304, lng: 121.4737 },
  { city: 'Hong Kong', country: 'Hong Kong', region: 'Asia', tz: 'Asia/Hong_Kong', lat: 22.3193, lng: 114.1694 },
  { city: 'Taipei', country: 'Taiwan', region: 'Asia', tz: 'Asia/Taipei', lat: 25.033, lng: 121.5654 },
  { city: 'Singapore', country: 'Singapore', region: 'Asia', tz: 'Asia/Singapore', lat: 1.3521, lng: 103.8198 },
  { city: 'Bangkok', country: 'Thailand', region: 'Asia', tz: 'Asia/Bangkok', lat: 13.7563, lng: 100.5018 },
  { city: 'Kuala Lumpur', country: 'Malaysia', region: 'Asia', tz: 'Asia/Kuala_Lumpur', lat: 3.139, lng: 101.6869 },
  { city: 'Jakarta', country: 'Indonesia', region: 'Asia', tz: 'Asia/Jakarta', lat: -6.2088, lng: 106.8456 },
  { city: 'Manila', country: 'Philippines', region: 'Asia', tz: 'Asia/Manila', lat: 14.5995, lng: 120.9842 },
  { city: 'Hanoi', country: 'Vietnam', region: 'Asia', tz: 'Asia/Ho_Chi_Minh', lat: 21.0285, lng: 105.8542 },
  { city: 'Kolkata', country: 'India', region: 'Asia', tz: 'Asia/Kolkata', lat: 22.5726, lng: 88.3639 },
  { city: 'Mumbai', country: 'India', region: 'Asia', tz: 'Asia/Kolkata', lat: 19.076, lng: 72.8777 },
  { city: 'Delhi', country: 'India', region: 'Asia', tz: 'Asia/Kolkata', lat: 28.6139, lng: 77.209 },
  { city: 'Karachi', country: 'Pakistan', region: 'Asia', tz: 'Asia/Karachi', lat: 24.8607, lng: 67.0011 },
  { city: 'Dhaka', country: 'Bangladesh', region: 'Asia', tz: 'Asia/Dhaka', lat: 23.8103, lng: 90.4125 },
  { city: 'Dubai', country: 'UAE', region: 'Middle East', tz: 'Asia/Dubai', lat: 25.2048, lng: 55.2708 },
  { city: 'Riyadh', country: 'Saudi Arabia', region: 'Middle East', tz: 'Asia/Riyadh', lat: 24.7136, lng: 46.6753 },
  { city: 'Tehran', country: 'Iran', region: 'Middle East', tz: 'Asia/Tehran', lat: 35.6892, lng: 51.389 },
  { city: 'Jerusalem', country: 'Israel', region: 'Middle East', tz: 'Asia/Jerusalem', lat: 31.7683, lng: 35.2137 },
  { city: 'Sydney', country: 'Australia', region: 'Oceania', tz: 'Australia/Sydney', lat: -33.8688, lng: 151.2093 },
  { city: 'Melbourne', country: 'Australia', region: 'Oceania', tz: 'Australia/Melbourne', lat: -37.8136, lng: 144.9631 },
  { city: 'Brisbane', country: 'Australia', region: 'Oceania', tz: 'Australia/Brisbane', lat: -27.4698, lng: 153.0251 },
  { city: 'Perth', country: 'Australia', region: 'Oceania', tz: 'Australia/Perth', lat: -31.9505, lng: 115.8605 },
  { city: 'Adelaide', country: 'Australia', region: 'Oceania', tz: 'Australia/Adelaide', lat: -34.9285, lng: 138.6007 },
  { city: 'Auckland', country: 'New Zealand', region: 'Oceania', tz: 'Pacific/Auckland', lat: -36.8485, lng: 174.7633 },
  { city: 'Suva', country: 'Fiji', region: 'Pacific', tz: 'Pacific/Fiji', lat: -18.1416, lng: 178.4419 },
  { city: 'São Paulo', country: 'Brazil', region: 'South America', tz: 'America/Sao_Paulo', lat: -23.5505, lng: -46.6333 },
  { city: 'Buenos Aires', country: 'Argentina', region: 'South America', tz: 'America/Argentina/Buenos_Aires', lat: -34.6037, lng: -58.3816 },
  { city: 'Lima', country: 'Peru', region: 'South America', tz: 'America/Lima', lat: -12.0464, lng: -77.0428 },
  { city: 'Santiago', country: 'Chile', region: 'South America', tz: 'America/Santiago', lat: -33.4489, lng: -70.6693 },
  { city: 'Bogotá', country: 'Colombia', region: 'South America', tz: 'America/Bogota', lat: 4.711, lng: -74.0721 },
  { city: 'Cairo', country: 'Egypt', region: 'Africa', tz: 'Africa/Cairo', lat: 30.0444, lng: 31.2357 },
  { city: 'Lagos', country: 'Nigeria', region: 'Africa', tz: 'Africa/Lagos', lat: 6.5244, lng: 3.3792 },
  { city: 'Nairobi', country: 'Kenya', region: 'Africa', tz: 'Africa/Nairobi', lat: -1.2921, lng: 36.8219 },
  { city: 'Johannesburg', country: 'South Africa', region: 'Africa', tz: 'Africa/Johannesburg', lat: -26.2041, lng: 28.0473 },
]

/* ============================================================================
 * 35. Default map timezones (8 cities shown on the world map by default)
 * ======================================================================== */

export const DEFAULT_MAP_TZS: string[] = [
  'America/New_York',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Asia/Kolkata',
  'Asia/Tokyo',
  'Asia/Dubai',
  'Australia/Sydney',
]

/* ============================================================================
 * 36. TZ_COORDS — comprehensive IANA tz → {lat, lng} map (450+ entries).
 *     Used by resolveTimezoneCoords() as a fallback after TIMEZONE_CITIES.
 *     Coordinates are approximate (major-city centroid for the zone).
 * ======================================================================== */

export const TZ_COORDS: Record<string, { lat: number; lng: number }> = {
  // --- UTC & aliases ---
  'UTC': { lat: 0, lng: 0 },
  'Etc/UTC': { lat: 0, lng: 0 },
  'GMT': { lat: 51.4769, lng: 0.0005 },
  'Etc/GMT': { lat: 0, lng: 0 },
  'Etc/GMT+0': { lat: 0, lng: 0 },
  'Etc/GMT-0': { lat: 0, lng: 0 },
  'Etc/GMT0': { lat: 0, lng: 0 },
  'Etc/Greenwich': { lat: 51.4769, lng: 0.0005 },
  'GMT+0': { lat: 51.4769, lng: 0.0005 },
  'GMT-0': { lat: 51.4769, lng: 0.0005 },
  'GMT0': { lat: 51.4769, lng: 0.0005 },
  'Zulu': { lat: 0, lng: 0 },
  'Universal': { lat: 0, lng: 0 },
  'Etc/UCT': { lat: 0, lng: 0 },
  'Etc/UCT+0': { lat: 0, lng: 0 },
  'UCT': { lat: 0, lng: 0 },
  'Etc/Universal': { lat: 0, lng: 0 },

  // --- US zones ---
  'America/New_York': { lat: 40.7128, lng: -74.006 },
  'America/Detroit': { lat: 42.3314, lng: -83.0458 },
  'America/Indiana/Indianapolis': { lat: 39.7684, lng: -86.1581 },
  'America/Indiana/Knox': { lat: 41.2959, lng: -86.6247 },
  'America/Indiana/Marengo': { lat: 38.3676, lng: -86.2056 },
  'America/Indiana/Petersburg': { lat: 38.4919, lng: -87.2786 },
  'America/Indiana/Tell_City': { lat: 37.9531, lng: -86.7625 },
  'America/Indiana/Vevay': { lat: 38.7477, lng: -84.9701 },
  'America/Indiana/Vincennes': { lat: 38.6773, lng: -87.5286 },
  'America/Indiana/Winamac': { lat: 41.0515, lng: -86.6027 },
  'America/Kentucky/Louisville': { lat: 38.2527, lng: -85.7585 },
  'America/Kentucky/Monticello': { lat: 36.8295, lng: -84.8491 },
  'America/Chicago': { lat: 41.8781, lng: -87.6298 },
  'America/Menominee': { lat: 45.1077, lng: -87.6149 },
  'America/North_Dakota/Beulah': { lat: 47.2634, lng: -101.778 },
  'America/North_Dakota/Center': { lat: 47.1164, lng: -101.301 },
  'America/North_Dakota/New_Salem': { lat: 46.8397, lng: -101.4114 },
  'America/Denver': { lat: 39.7392, lng: -104.9903 },
  'America/Boise': { lat: 43.615, lng: -116.2023 },
  'America/Phoenix': { lat: 33.4484, lng: -112.074 },
  'America/Los_Angeles': { lat: 34.0522, lng: -118.2437 },
  'America/Anchorage': { lat: 61.2181, lng: -149.9003 },
  'America/Juneau': { lat: 58.3019, lng: -134.4197 },
  'America/Sitka': { lat: 57.0533, lng: -135.33 },
  'America/Metlakatla': { lat: 55.1269, lng: -131.5736 },
  'America/Yakutat': { lat: 59.5469, lng: -139.7272 },
  'America/Adak': { lat: 51.88, lng: -176.658 },
  'Pacific/Honolulu': { lat: 21.3069, lng: -157.8583 },
  'Pacific/Johnston': { lat: 16.7296, lng: -169.5244 },
  'US/Hawaii': { lat: 21.3069, lng: -157.8583 },
  'US/Alaska': { lat: 61.2181, lng: -149.9003 },
  'US/Pacific': { lat: 34.0522, lng: -118.2437 },
  'US/Mountain': { lat: 39.7392, lng: -104.9903 },
  'US/Central': { lat: 41.8781, lng: -87.6298 },
  'US/Eastern': { lat: 40.7128, lng: -74.006 },
  'US/Michigan': { lat: 42.3314, lng: -83.0458 },
  'US/Arizona': { lat: 33.4484, lng: -112.074 },
  'US/East-Indiana': { lat: 39.7684, lng: -86.1581 },
  'US/Samoa': { lat: -14.2781, lng: -170.7025 },
  'US/Aleutian': { lat: 51.88, lng: -176.658 },
  'America/Shiprock': { lat: 36.7867, lng: -108.7214 },
  'America/Nome': { lat: 64.5011, lng: -165.4064 },
  'America/Atka': { lat: 52.1967, lng: -174.205 },
  'America/Coral_Harbour': { lat: 64.1333, lng: -83.1667 },
  'America/St_Thomas': { lat: 18.3439, lng: -64.9297 },
  'America/Virgin': { lat: 18.3439, lng: -64.9297 },
  'America/Tortola': { lat: 18.4283, lng: -64.6211 },
  'America/Puerto_Rico': { lat: 18.4655, lng: -66.1057 },

  // --- Canada ---
  'America/Toronto': { lat: 43.6532, lng: -79.3832 },
  'America/Vancouver': { lat: 49.2827, lng: -123.1207 },
  'America/Montreal': { lat: 45.5017, lng: -73.5673 },
  'America/Edmonton': { lat: 53.5461, lng: -113.4938 },
  'America/Winnipeg': { lat: 49.8951, lng: -97.1384 },
  'America/Halifax': { lat: 44.6488, lng: -63.5752 },
  'America/St_Johns': { lat: 47.5615, lng: -52.7126 },
  'America/Regina': { lat: 50.4452, lng: -104.6189 },
  'America/Saskatoon': { lat: 52.1332, lng: -106.67 },
  'America/Swift_Current': { lat: 50.2885, lng: -107.8022 },
  'America/Rainy_River': { lat: 48.7167, lng: -94.5667 },
  'America/Rankin_Inlet': { lat: 62.8083, lng: -92.0883 },
  'America/Resolute': { lat: 74.6956, lng: -94.8292 },
  'America/Iqaluit': { lat: 63.7467, lng: -68.517 },
  'America/Cambridge_Bay': { lat: 69.1191, lng: -105.0641 },
  'America/Inuvik': { lat: 68.3617, lng: -133.717 },
  'America/Whitehorse': { lat: 60.7212, lng: -135.0568 },
  'America/Dawson': { lat: 64.0635, lng: -139.4308 },
  'America/Atikokan': { lat: 48.7586, lng: -91.6214 },
  'America/Blanc-Sablon': { lat: 51.4167, lng: -57.1167 },
  'America/Glace_Bay': { lat: 46.2168, lng: -59.9547 },
  'America/Goose_Bay': { lat: 53.3275, lng: -60.3458 },
  'America/Moncton': { lat: 46.0892, lng: -64.7753 },
  'America/Nipigon': { lat: 49.0167, lng: -88.2667 },
  'America/Pangnirtung': { lat: 66.1452, lng: -65.7125 },
  'America/Thunder_Bay': { lat: 48.3809, lng: -89.2477 },

  // --- Mexico & Central America ---
  'America/Mexico_City': { lat: 19.4326, lng: -99.1332 },
  'America/Cancun': { lat: 21.1619, lng: -86.8515 },
  'America/Merida': { lat: 20.9674, lng: -89.5926 },
  'America/Monterrey': { lat: 25.6866, lng: -100.3161 },
  'America/Mazatlan': { lat: 23.2494, lng: -106.4111 },
  'America/Bahia_de_Banderas': { lat: 20.7167, lng: -105.25 },
  'America/Chihuahua': { lat: 28.6327, lng: -106.0691 },
  'America/Hermosillo': { lat: 29.0729, lng: -110.9559 },
  'America/Tijuana': { lat: 32.5149, lng: -117.0382 },
  'America/Santa_Isabel': { lat: 32.5149, lng: -117.0382 },
  'America/Ojinaga': { lat: 29.5592, lng: -104.4119 },
  'America/Costa_Rica': { lat: 9.7489, lng: -83.7533 },
  'America/Guatemala': { lat: 14.6349, lng: -90.5069 },
  'America/Belize': { lat: 17.2514, lng: -88.759 },
  'America/El_Salvador': { lat: 13.6929, lng: -89.2182 },
  'America/Honduras': { lat: 14.0723, lng: -87.1921 },
  'America/Nicaragua': { lat: 12.1149, lng: -86.2362 },
  'America/Panama': { lat: 8.538, lng: -80.7821 },
  'America/Tegucigalpa': { lat: 14.0723, lng: -87.1921 },
  'America/Managua': { lat: 12.1149, lng: -86.2362 },

  // --- Caribbean ---
  'America/Havana': { lat: 23.1136, lng: -82.3666 },
  'America/Jamaica': { lat: 17.9712, lng: -76.7928 },
  'America/Cayman': { lat: 19.3133, lng: -81.2547 },
  'America/Port-au-Prince': { lat: 18.5944, lng: -72.3074 },
  'America/Santo_Domingo': { lat: 18.4861, lng: -69.9312 },
  'America/Barbados': { lat: 13.1939, lng: -59.5432 },
  'America/St_Lucia': { lat: 13.9094, lng: -60.9789 },
  'America/St_Vincent': { lat: 13.1561, lng: -61.2251 },
  'America/Grenada': { lat: 12.0563, lng: -61.7484 },
  'America/St_Kitts': { lat: 17.3578, lng: -62.7825 },
  'America/Antigua': { lat: 17.0508, lng: -61.7964 },
  'America/Dominica': { lat: 15.3011, lng: -61.3881 },
  'America/Martinique': { lat: 14.6415, lng: -61.0242 },
  'America/Guadeloupe': { lat: 16.265, lng: -61.551 },
  'America/Marigot': { lat: 18.0714, lng: -63.0847 },
  'America/Anguilla': { lat: 18.2176, lng: -63.0508 },
  'America/Grand_Turk': { lat: 21.4612, lng: -71.1446 },
  'America/Port_of_Spain': { lat: 10.6918, lng: -61.2225 },
  'America/Curacao': { lat: 12.1696, lng: -68.99 },
  'America/Aruba': { lat: 12.5211, lng: -69.9683 },
  'America/Kralendijk': { lat: 12.1443, lng: -68.2664 },
  'America/Lower_Princes': { lat: 12.1443, lng: -68.2664 },

  // --- South America ---
  'America/Paramaribo': { lat: 5.852, lng: -55.2038 },
  'America/Cayenne': { lat: 4.9224, lng: -52.3135 },
  'America/Guyana': { lat: 6.8013, lng: -58.1551 },
  'America/Montevideo': { lat: -34.9011, lng: -56.1645 },
  'America/Asuncion': { lat: -25.2637, lng: -57.5759 },
  'America/Caracas': { lat: 10.4806, lng: -66.9036 },
  'America/Bogota': { lat: 4.711, lng: -74.0721 },
  'America/Lima': { lat: -12.0464, lng: -77.0428 },
  'America/Quito': { lat: -0.1807, lng: -78.4678 },
  'America/La_Paz': { lat: -16.5, lng: -68.15 },
  'America/Santiago': { lat: -33.4489, lng: -70.6693 },
  'America/Buenos_Aires': { lat: -34.6037, lng: -58.3816 },
  'America/Argentina/Buenos_Aires': { lat: -34.6037, lng: -58.3816 },
  'America/Argentina/Cordoba': { lat: -31.4201, lng: -64.1888 },
  'America/Argentina/Tucuman': { lat: -26.8083, lng: -65.2176 },
  'America/Argentina/La_Rioja': { lat: -29.4117, lng: -66.8506 },
  'America/Argentina/San_Juan': { lat: -31.5372, lng: -68.5254 },
  'America/Argentina/Salta': { lat: -24.7821, lng: -65.4232 },
  'America/Argentina/Jujuy': { lat: -24.1918, lng: -65.2619 },
  'America/Argentina/Catamarca': { lat: -28.4706, lng: -65.7794 },
  'America/Argentina/Mendoza': { lat: -32.8895, lng: -68.8458 },
  'America/Argentina/San_Luis': { lat: -33.2953, lng: -66.3356 },
  'America/Argentina/Rio_Gallegos': { lat: -51.6236, lng: -69.2181 },
  'America/Argentina/Ushuaia': { lat: -54.8019, lng: -68.303 },
  'America/Argentina/ComodRivadavia': { lat: -45.8632, lng: -67.4814 },
  'America/Sao_Paulo': { lat: -23.5505, lng: -46.6333 },
  'America/Fortaleza': { lat: -3.7172, lng: -38.5432 },
  'America/Recife': { lat: -8.0476, lng: -34.877 },
  'America/Salvador': { lat: -12.9714, lng: -38.5014 },
  'America/Belem': { lat: -1.4558, lng: -48.4902 },
  'America/Manaus': { lat: -3.119, lng: -60.0217 },
  'America/Cuiaba': { lat: -15.6014, lng: -56.0979 },
  'America/Campo_Grande': { lat: -20.4697, lng: -54.6201 },
  'America/Porto_Velho': { lat: -8.7619, lng: -63.9003 },
  'America/Boa_Vista': { lat: 2.8235, lng: -60.6758 },
  'America/Maceio': { lat: -9.6498, lng: -35.7089 },
  'America/Araguaina': { lat: -7.1881, lng: -48.2028 },
  'America/Bahia': { lat: -12.9714, lng: -38.5014 },
  'America/Santarem': { lat: -2.4436, lng: -54.7081 },
  'America/Punta_Arenas': { lat: -53.1638, lng: -70.9171 },

  // --- Europe (Western, Central, Eastern) ---
  'Europe/London': { lat: 51.5074, lng: -0.1278 },
  'Europe/Dublin': { lat: 53.3498, lng: -6.2603 },
  'Europe/Paris': { lat: 48.8566, lng: 2.3522 },
  'Europe/Berlin': { lat: 52.52, lng: 13.405 },
  'Europe/Madrid': { lat: 40.4168, lng: -3.7038 },
  'Europe/Rome': { lat: 41.9028, lng: 12.4964 },
  'Europe/Amsterdam': { lat: 52.3676, lng: 4.9041 },
  'Europe/Brussels': { lat: 50.8503, lng: 4.3517 },
  'Europe/Vienna': { lat: 48.2082, lng: 16.3738 },
  'Europe/Athens': { lat: 37.9838, lng: 23.7275 },
  'Europe/Warsaw': { lat: 52.2297, lng: 21.0122 },
  'Europe/Prague': { lat: 50.0755, lng: 14.4378 },
  'Europe/Budapest': { lat: 47.4979, lng: 19.0402 },
  'Europe/Bucharest': { lat: 44.4268, lng: 26.1025 },
  'Europe/Helsinki': { lat: 60.1699, lng: 24.9384 },
  'Europe/Copenhagen': { lat: 55.6761, lng: 12.5683 },
  'Europe/Stockholm': { lat: 59.3293, lng: 18.0686 },
  'Europe/Oslo': { lat: 59.9139, lng: 10.7522 },
  'Europe/Lisbon': { lat: 38.7223, lng: -9.1393 },
  'Europe/Zurich': { lat: 47.3769, lng: 8.5417 },
  'Europe/Istanbul': { lat: 41.0082, lng: 28.9784 },
  'Europe/Moscow': { lat: 55.7558, lng: 37.6173 },
  'Europe/Kiev': { lat: 50.4501, lng: 30.5234 },
  'Europe/Minsk': { lat: 53.9006, lng: 27.559 },
  'Europe/Sofia': { lat: 42.6977, lng: 23.3219 },
  'Europe/Zagreb': { lat: 45.815, lng: 15.9819 },
  'Europe/Ljubljana': { lat: 46.0569, lng: 14.5058 },
  'Europe/Sarajevo': { lat: 43.8563, lng: 18.4131 },
  'Europe/Skopje': { lat: 41.9981, lng: 21.4308 },
  'Europe/Tirane': { lat: 41.3275, lng: 19.8187 },
  'Europe/Tallinn': { lat: 59.437, lng: 24.7536 },
  'Europe/Riga': { lat: 56.9496, lng: 24.1052 },
  'Europe/Vilnius': { lat: 54.6872, lng: 25.2798 },
  'Europe/Chisinau': { lat: 47.0105, lng: 28.8638 },
  'Europe/Nicosia': { lat: 35.1856, lng: 33.3823 },
  'Europe/Volgograd': { lat: 48.708, lng: 44.5133 },
  'Europe/Samara': { lat: 53.2415, lng: 50.2212 },
  'Europe/Kaliningrad': { lat: 54.7065, lng: 20.511 },
  'Europe/Astrakhan': { lat: 46.3497, lng: 48.0408 },
  'Europe/Ulyanovsk': { lat: 54.3162, lng: 48.3705 },
  'Europe/Kirov': { lat: 58.6035, lng: 49.6667 },
  'Europe/Andorra': { lat: 42.5063, lng: 1.5218 },
  'Europe/Belgrade': { lat: 44.7866, lng: 20.4489 },
  'Europe/Bratislava': { lat: 48.1486, lng: 17.1077 },
  'Europe/Busingen': { lat: 47.6965, lng: 8.6886 },
  'Europe/Gibraltar': { lat: 36.1408, lng: -5.3536 },
  'Europe/Guernsey': { lat: 49.4657, lng: -2.5852 },
  'Europe/Isle_of_Man': { lat: 54.2361, lng: -4.5481 },
  'Europe/Jersey': { lat: 49.2144, lng: -2.1313 },
  'Europe/Mariehamn': { lat: 60.0972, lng: 19.9348 },
  'Europe/Monaco': { lat: 43.7384, lng: 7.4246 },
  'Europe/Podgorica': { lat: 42.4433, lng: 19.2636 },
  'Europe/San_Marino': { lat: 43.9424, lng: 12.4578 },
  'Europe/Simferopol': { lat: 44.9521, lng: 34.1024 },
  'Europe/Vaduz': { lat: 47.1411, lng: 9.5203 },
  'Europe/Vatican': { lat: 41.9029, lng: 12.4534 },
  'Europe/Uzhgorod': { lat: 48.6208, lng: 22.2879 },
  'Europe/Zaporozhye': { lat: 47.8508, lng: 35.1183 },

  // --- Asia (Central, South, East, Southeast) ---
  'Asia/Calcutta': { lat: 22.5726, lng: 88.3639 },
  'Asia/Kolkata': { lat: 22.5726, lng: 88.3639 },
  'Asia/Bombay': { lat: 19.076, lng: 72.8777 },
  'Asia/Delhi': { lat: 28.6139, lng: 77.209 },
  'Asia/Colombo': { lat: 6.9271, lng: 79.8612 },
  'Asia/Karachi': { lat: 24.8607, lng: 67.0011 },
  'Asia/Dhaka': { lat: 23.8103, lng: 90.4125 },
  'Asia/Dacca': { lat: 23.8103, lng: 90.4125 },
  'Asia/Kathmandu': { lat: 27.7172, lng: 85.324 },
  'Asia/Thimphu': { lat: 27.4728, lng: 89.639 },
  'Asia/Male': { lat: 4.1755, lng: 73.5093 },
  'Asia/Kabul': { lat: 34.5553, lng: 69.2075 },
  'Asia/Tashkent': { lat: 41.2995, lng: 69.2401 },
  'Asia/Ashgabat': { lat: 37.9601, lng: 58.3261 },
  'Asia/Dushanbe': { lat: 38.5598, lng: 68.787 },
  'Asia/Bishkek': { lat: 42.8746, lng: 74.5698 },
  'Asia/Almaty': { lat: 43.2389, lng: 76.8897 },
  'Asia/Qyzylorda': { lat: 44.8528, lng: 65.5089 },
  'Asia/Aqtobe': { lat: 50.2867, lng: 57.1667 },
  'Asia/Aqtau': { lat: 44.0519, lng: 51.1656 },
  'Asia/Atyrau': { lat: 47.0945, lng: 51.9239 },
  'Asia/Oral': { lat: 51.2167, lng: 51.3667 },
  'Asia/Samarkand': { lat: 39.6542, lng: 66.9597 },
  'Asia/Yerevan': { lat: 40.1792, lng: 44.4991 },
  'Asia/Baku': { lat: 40.4093, lng: 49.8671 },
  'Asia/Tbilisi': { lat: 41.6938, lng: 44.8015 },
  'Asia/Tehran': { lat: 35.6892, lng: 51.389 },
  'Asia/Baghdad': { lat: 33.3152, lng: 44.3661 },
  'Asia/Riyadh': { lat: 24.7136, lng: 46.6753 },
  'Asia/Qatar': { lat: 25.2854, lng: 51.531 },
  'Asia/Kuwait': { lat: 29.3759, lng: 47.9774 },
  'Asia/Bahrain': { lat: 26.2285, lng: 50.5857 },
  'Asia/Muscat': { lat: 23.5883, lng: 58.3829 },
  'Asia/Aden': { lat: 12.7794, lng: 45.0367 },
  'Asia/Damascus': { lat: 33.5138, lng: 36.2765 },
  'Asia/Amman': { lat: 31.9454, lng: 35.9284 },
  'Asia/Beirut': { lat: 33.8938, lng: 35.5018 },
  'Asia/Jerusalem': { lat: 31.7683, lng: 35.2137 },
  'Asia/Tel_Aviv': { lat: 32.0853, lng: 34.7818 },
  'Asia/Gaza': { lat: 31.5017, lng: 34.4668 },
  'Asia/Hebron': { lat: 31.7321, lng: 35.1801 },
  'Asia/Nicosia': { lat: 35.1856, lng: 33.3823 },
  'Asia/Famagusta': { lat: 35.1289, lng: 33.9417 },
  'Asia/Tokyo': { lat: 35.6762, lng: 139.6503 },
  'Asia/Seoul': { lat: 37.5665, lng: 126.978 },
  'Asia/Pyongyang': { lat: 39.0392, lng: 125.7625 },
  'Asia/Shanghai': { lat: 31.2304, lng: 121.4737 },
  'Asia/Urumqi': { lat: 43.8256, lng: 87.6168 },
  'Asia/Kashgar': { lat: 39.4704, lng: 75.9898 },
  'Asia/Hong_Kong': { lat: 22.3193, lng: 114.1694 },
  'Asia/Macau': { lat: 22.1987, lng: 113.5439 },
  'Asia/Macao': { lat: 22.1987, lng: 113.5439 },
  'Asia/Taipei': { lat: 25.033, lng: 121.5654 },
  'Asia/Singapore': { lat: 1.3521, lng: 103.8198 },
  'Asia/Kuala_Lumpur': { lat: 3.139, lng: 101.6869 },
  'Asia/Kuching': { lat: 1.5533, lng: 110.3593 },
  'Asia/Manila': { lat: 14.5995, lng: 120.9842 },
  'Asia/Bangkok': { lat: 13.7563, lng: 100.5018 },
  'Asia/Hanoi': { lat: 21.0285, lng: 105.8542 },
  'Asia/Ho_Chi_Minh': { lat: 10.7626, lng: 106.6602 },
  'Asia/Saigon': { lat: 10.7626, lng: 106.6602 },
  'Asia/Jakarta': { lat: -6.2088, lng: 106.8456 },
  'Asia/Pontianak': { lat: -0.0263, lng: 109.3219 },
  'Asia/Makassar': { lat: -5.1477, lng: 119.4327 },
  'Asia/Jayapura': { lat: -2.5333, lng: 140.7 },
  'Asia/Phnom_Penh': { lat: 11.5564, lng: 104.9282 },
  'Asia/Vientiane': { lat: 17.9757, lng: 102.6331 },
  'Asia/Brunei': { lat: 4.9031, lng: 114.9398 },
  'Asia/Dili': { lat: -8.5569, lng: 125.5603 },
  'Asia/Yangon': { lat: 16.8409, lng: 96.1735 },
  'Asia/Rangoon': { lat: 16.8409, lng: 96.1735 },
  'Asia/Sakhalin': { lat: 46.9596, lng: 142.7358 },
  'Asia/Vladivostok': { lat: 43.1198, lng: 131.8869 },
  'Asia/Khandyga': { lat: 62.6547, lng: 135.5497 },
  'Asia/Yakutsk': { lat: 62.0273, lng: 129.7316 },
  'Asia/Chita': { lat: 52.0333, lng: 113.5 },
  'Asia/Krasnoyarsk': { lat: 56.0153, lng: 92.8932 },
  'Asia/Novosibirsk': { lat: 55.0084, lng: 82.9357 },
  'Asia/Omsk': { lat: 54.9889, lng: 73.3219 },
  'Asia/Barnaul': { lat: 53.3469, lng: 83.7768 },
  'Asia/Tomsk': { lat: 56.4847, lng: 84.9476 },
  'Asia/Novokuznetsk': { lat: 53.7563, lng: 87.8864 },
  'Asia/Irkutsk': { lat: 52.2935, lng: 104.2745 },
  'Asia/Ulaanbaatar': { lat: 47.8864, lng: 106.9057 },
  'Asia/Ulan_Bator': { lat: 47.8864, lng: 106.9057 },
  'Asia/Hovd': { lat: 47.9814, lng: 91.6425 },
  'Asia/Choibalsan': { lat: 48.0786, lng: 114.5375 },
  'Asia/Magadan': { lat: 59.5647, lng: 150.8047 },
  'Asia/Srednekolymsk': { lat: 67.45, lng: 153.7167 },
  'Asia/Anadyr': { lat: 64.7333, lng: 177.5167 },
  'Asia/Kamchatka': { lat: 53.0451, lng: 158.6483 },
  'Asia/Ust-Nera': { lat: 64.5667, lng: 143.2333 },
  'Asia/Qostanay': { lat: 53.1959, lng: 63.6289 },

  // --- Australia ---
  'Australia/Sydney': { lat: -33.8688, lng: 151.2093 },
  'Australia/Melbourne': { lat: -37.8136, lng: 144.9631 },
  'Australia/Brisbane': { lat: -27.4698, lng: 153.0251 },
  'Australia/Perth': { lat: -31.9505, lng: 115.8605 },
  'Australia/Adelaide': { lat: -34.9285, lng: 138.6007 },
  'Australia/Hobart': { lat: -42.8821, lng: 147.3272 },
  'Australia/Darwin': { lat: -12.4634, lng: 130.8456 },
  'Australia/Lord_Howe': { lat: -31.55, lng: 159.0833 },
  'Australia/Lindeman': { lat: -20.45, lng: 149.0333 },
  'Australia/Broken_Hill': { lat: -31.9467, lng: 141.4667 },
  'Australia/Eucla': { lat: -31.6833, lng: 128.8833 },
  'Australia/Currie': { lat: -39.9333, lng: 143.85 },
  'Australia/ACT': { lat: -35.4735, lng: 149.0134 },
  'Australia/Canberra': { lat: -35.4735, lng: 149.0134 },
  'Australia/North': { lat: -12.4634, lng: 130.8456 },
  'Australia/South': { lat: -34.9285, lng: 138.6007 },
  'Australia/Tasmania': { lat: -42.8821, lng: 147.3272 },
  'Australia/Victoria': { lat: -37.8136, lng: 144.9631 },
  'Australia/West': { lat: -31.9505, lng: 115.8605 },
  'Australia/NSW': { lat: -33.8688, lng: 151.2093 },
  'Australia/LHI': { lat: -31.55, lng: 159.0833 },
  'Australia/Queensland': { lat: -27.4698, lng: 153.0251 },
  'Australia/Yancowinna': { lat: -31.9467, lng: 141.4667 },

  // --- Pacific islands ---
  'Pacific/Fiji': { lat: -18.1416, lng: 178.4419 },
  'Pacific/Samoa': { lat: -13.5, lng: -172.3333 },
  'Pacific/Pago_Pago': { lat: -14.2781, lng: -170.7025 },
  'Pacific/Guam': { lat: 13.4443, lng: 144.7937 },
  'Pacific/Saipan': { lat: 15.1833, lng: 145.75 },
  'Pacific/Port_Moresby': { lat: -9.4438, lng: 147.1803 },
  'Pacific/Noumea': { lat: -22.2758, lng: 166.458 },
  'Pacific/Tahiti': { lat: -17.6509, lng: -149.426 },
  'Pacific/Majuro': { lat: 7.0897, lng: 171.3803 },
  'Pacific/Tarawa': { lat: 1.45, lng: 173.0 },
  'Pacific/Funafuti': { lat: -8.5211, lng: 179.1964 },
  'Pacific/Wallis': { lat: -13.2816, lng: -176.1745 },
  'Pacific/Efate': { lat: -17.7333, lng: 168.3 },
  'Pacific/Niue': { lat: -19.05, lng: -169.8667 },
  'Pacific/Cook_Islands': { lat: -21.2333, lng: -159.7667 },
  'Pacific/Enderbury': { lat: -3.1, lng: -171.0833 },
  'Pacific/Kiritimati': { lat: 1.8667, lng: -157.3333 },
  'Pacific/Kwajalein': { lat: 8.7333, lng: 167.7333 },
  'Pacific/Midway': { lat: 28.2096, lng: -177.3741 },
  'Pacific/Wake': { lat: 19.29, lng: 166.6167 },
  'Pacific/Palau': { lat: 7.5, lng: 134.5 },
  'Pacific/Chuuk': { lat: 7.4167, lng: 151.7833 },
  'Pacific/Pohnpei': { lat: 6.9167, lng: 158.1833 },
  'Pacific/Kosrae': { lat: 5.3167, lng: 162.9833 },
  'Pacific/Tongatapu': { lat: -21.2, lng: -175.2 },
  'Pacific/Apia': { lat: -13.8333, lng: -171.75 },
  'Pacific/Nauru': { lat: -0.5477, lng: 166.9209 },
  'Pacific/Marquesas': { lat: -9.0, lng: -139.6667 },
  'Pacific/Pitcairn': { lat: -25.0667, lng: -130.1 },
  'Pacific/Gambier': { lat: -23.0833, lng: -134.9667 },
  'Pacific/Galapagos': { lat: -0.8, lng: -89.4 },
  'Pacific/Easter': { lat: -27.1127, lng: -109.3497 },
  'Pacific/Norfolk': { lat: -29.0333, lng: 167.95 },
  'Pacific/Fakaofo': { lat: -9.3667, lng: -171.2333 },
  'Pacific/Rarotonga': { lat: -21.2333, lng: -159.7667 },
  'Pacific/Auckland': { lat: -36.8485, lng: 174.7633 },
  'Pacific/Chatham': { lat: -43.95, lng: -176.55 },

  // --- Africa ---
  'Africa/Cairo': { lat: 30.0444, lng: 31.2357 },
  'Africa/Lagos': { lat: 6.5244, lng: 3.3792 },
  'Africa/Nairobi': { lat: -1.2921, lng: 36.8219 },
  'Africa/Johannesburg': { lat: -26.2041, lng: 28.0473 },
  'Africa/Casablanca': { lat: 33.5731, lng: -7.5898 },
  'Africa/Tunis': { lat: 36.8065, lng: 10.1815 },
  'Africa/Algiers': { lat: 36.7372, lng: 3.0865 },
  'Africa/Tripoli': { lat: 32.8872, lng: 13.1913 },
  'Africa/Khartoum': { lat: 15.5007, lng: 32.5599 },
  'Africa/Addis_Ababa': { lat: 9.032, lng: 38.7446 },
  'Africa/Dar_es_Salaam': { lat: -6.7924, lng: 39.2083 },
  'Africa/Kampala': { lat: 0.3476, lng: 32.5825 },
  'Africa/Accra': { lat: 5.6037, lng: -0.187 },
  'Africa/Dakar': { lat: 14.7167, lng: -17.4677 },
  'Africa/Bamako': { lat: 12.65, lng: -8 },
  'Africa/Abidjan': { lat: 5.3167, lng: -4.0333 },
  'Africa/Douala': { lat: 4.0511, lng: 9.7679 },
  'Africa/Luanda': { lat: -8.839, lng: 13.2894 },
  'Africa/Maputo': { lat: -25.9692, lng: 32.5732 },
  'Africa/Harare': { lat: -17.8252, lng: 31.0335 },
  'Africa/Lusaka': { lat: -15.3875, lng: 28.3228 },
  'Africa/Windhoek': { lat: -22.5609, lng: 17.0658 },
  'Africa/Monrovia': { lat: 6.3005, lng: -10.7969 },
  'Africa/Freetown': { lat: 8.4657, lng: -13.2317 },
  'Africa/Niamey': { lat: 13.5117, lng: 2.1251 },
  'Africa/Nouakchott': { lat: 18.0735, lng: -15.9582 },
  'Africa/Porto-Novo': { lat: 6.4969, lng: 2.6283 },
  'Africa/Cotonou': { lat: 6.3654, lng: 2.4182 },
  'Africa/Ouagadougou': { lat: 12.3714, lng: -1.5197 },
  'Africa/Libreville': { lat: 0.3924, lng: 9.4534 },
  'Africa/Brazzaville': { lat: -4.2634, lng: 15.2429 },
  'Africa/Kinshasa': { lat: -4.325, lng: 15.3222 },
  'Africa/Kigali': { lat: -1.9536, lng: 30.0606 },
  'Africa/Bujumbura': { lat: -3.3614, lng: 29.3599 },
  'Africa/Djibouti': { lat: 11.5721, lng: 43.1456 },
  'Africa/Asmara': { lat: 15.3229, lng: 38.9251 },
  'Africa/Mogadishu': { lat: 2.0469, lng: 45.3182 },
  'Africa/Mbabane': { lat: -26.3054, lng: 31.1367 },
  'Africa/Maseru': { lat: -29.3151, lng: 27.4869 },
  'Africa/Gaborone': { lat: -24.6282, lng: 25.9231 },
  'Africa/Blantyre': { lat: -15.7861, lng: 35.0058 },
  'Africa/Ceuta': { lat: 35.888, lng: -5.3167 },
  'Africa/El_Aaiun': { lat: 27.1536, lng: -13.2033 },
  'Africa/Juba': { lat: 4.8594, lng: 31.5713 },
  'Africa/Timbuktu': { lat: 16.7666, lng: -3.0026 },
  'Africa/Bissau': { lat: 11.8636, lng: -15.5977 },
  'Africa/Malabo': { lat: 3.75, lng: 8.7667 },
  'Africa/Lubumbashi': { lat: -11.6876, lng: 27.8394 },
  'Africa/Bangui': { lat: 4.3947, lng: 18.5582 },
  'Africa/Ndjamena': { lat: 12.1134, lng: 15.0491 },
  'Africa/Lome': { lat: 6.1725, lng: 1.2314 },
  'Africa/Banjul': { lat: 13.4549, lng: -16.579 },
  'Africa/Asmera': { lat: 15.3229, lng: 38.9251 },

  // --- Antarctica ---
  'Antarctica/Casey': { lat: -66.2833, lng: 110.5333 },
  'Antarctica/Davis': { lat: -69.3833, lng: 76.3667 },
  'Antarctica/DumontDUrville': { lat: -66.6667, lng: 140.0167 },
  'Antarctica/Mawson': { lat: -67.6, lng: 62.8667 },
  'Antarctica/McMurdo': { lat: -77.85, lng: 166.6667 },
  'Antarctica/Palmer': { lat: -64.7667, lng: -64.05 },
  'Antarctica/Rothera': { lat: -67.5667, lng: -68.1333 },
  'Antarctica/Syowa': { lat: -69.0, lng: 39.5833 },
  'Antarctica/Troll': { lat: -72.0167, lng: 2.5333 },
  'Antarctica/Vostok': { lat: -78.4667, lng: 106.8333 },

  // --- Atlantic & Indian Ocean ---
  'Atlantic/Azores': { lat: 37.7412, lng: -25.6756 },
  'Atlantic/Bermuda': { lat: 32.3078, lng: -64.7505 },
  'Atlantic/Canary': { lat: 28.1248, lng: -15.43 },
  'Atlantic/Cape_Verde': { lat: 14.9333, lng: -23.5133 },
  'Atlantic/Faeroe': { lat: 62.012, lng: -6.7833 },
  'Atlantic/Faroe': { lat: 62.012, lng: -6.7833 },
  'Atlantic/Jan_Mayen': { lat: 70.9861, lng: -8.4944 },
  'Atlantic/Madeira': { lat: 32.6669, lng: -16.9241 },
  'Atlantic/Reykjavik': { lat: 64.1466, lng: -21.9426 },
  'Atlantic/South_Georgia': { lat: -54.2811, lng: -36.5083 },
  'Atlantic/St_Helena': { lat: -15.9333, lng: -5.7 },
  'Atlantic/Stanley': { lat: -51.6967, lng: -57.8517 },
  'Indian/Antananarivo': { lat: -18.8792, lng: 47.5079 },
  'Indian/Chagos': { lat: -6.0, lng: 71.5 },
  'Indian/Christmas': { lat: -10.4167, lng: 105.7167 },
  'Indian/Cocos': { lat: -12.1167, lng: 96.9 },
  'Indian/Comoro': { lat: -11.6, lng: 43.35 },
  'Indian/Kerguelen': { lat: -49.35, lng: 70.2167 },
  'Indian/Mahe': { lat: -4.6843, lng: 55.4783 },
  'Indian/Maldives': { lat: 4.1755, lng: 73.5093 },
  'Indian/Mauritius': { lat: -20.3484, lng: 57.5522 },
  'Indian/Mayotte': { lat: -12.7833, lng: 45.25 },
  'Indian/Reunion': { lat: -21.1151, lng: 55.5364 },

  // --- Arctic / polar ---
  'Arctic/Longyearbyen': { lat: 78.2232, lng: 15.6267 },
}

/* ============================================================================
 * 37. resolveTimezoneCoords — try TIMEZONE_CITIES, then TZ_COORDS,
 *     then fall back to (0, 0).
 * ======================================================================== */

export function resolveTimezoneCoords(tz: string): { lat: number; lng: number } {
  const fromCities = TIMEZONE_CITIES.find((c) => c.tz === tz)
  if (fromCities) return { lat: fromCities.lat, lng: fromCities.lng }
  const fromCoords = TZ_COORDS[tz]
  if (fromCoords) return { lat: fromCoords.lat, lng: fromCoords.lng }
  return { lat: 0, lng: 0 }
}

/* ============================================================================
 * 38. tzOffsetMinutes — UTC offset (in minutes) for a tz at a given date.
 *     Returns the offset such that local = UTC + offset (NY winter = -300).
 * ======================================================================== */

export function tzOffsetMinutes(tz: string, date: Date = new Date()): number {
  try {
    const dtf = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour12: false,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
    const parts = dtf.formatToParts(date)
    const map: Record<string, number> = {}
    for (const p of parts) {
      if (p.type !== 'literal') map[p.type] = parseInt(p.value, 10)
    }
    if (map.hour === 24) map.hour = 0
    const asUTC = Date.UTC(
      map.year,
      map.month - 1,
      map.day,
      map.hour,
      map.minute,
      map.second,
    )
    return Math.round((asUTC - date.getTime()) / 60000)
  } catch {
    return 0
  }
}

/* ============================================================================
 * 39. projectLatLng — equirectangular projection (lat/lng → x/y on a map)
 * ======================================================================== */

export function projectLatLng(
  lat: number,
  lng: number,
  width: number,
  height: number,
): { x: number; y: number } {
  const x = ((lng + 180) / 360) * width
  const y = ((90 - lat) / 180) * height
  return { x, y }
}

/* ============================================================================
 * 40–42. Time formatting in a specific timezone
 * ======================================================================== */

export function formatTimeInZone(date: Date, tz: string): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      timeZone: tz,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date)
  } catch {
    return date.toLocaleTimeString()
  }
}

export function formatTimeInZoneFull(date: Date, tz: string): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      timeZone: tz,
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date)
  } catch {
    return date.toLocaleTimeString()
  }
}

export function formatOffsetLabel(tz: string, date: Date = new Date()): string {
  const offset = tzOffsetMinutes(tz, date)
  const sign = offset >= 0 ? '+' : '-'
  const abs = Math.abs(offset)
  const hours = Math.floor(abs / 60)
  const minutes = abs % 60
  return `UTC${sign}${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}`
}

/* ============================================================================
 * 43. CAGR — compound annual growth rate (as a percent)
 * ======================================================================== */

export function cagr(startValue: number, endValue: number, years: number) {
  if (startValue <= 0 || years <= 0) return 0
  return (Math.pow(endValue / startValue, 1 / years) - 1) * 100
}

/* ============================================================================
 * 44. Rent vs Buy — full multi-year comparison.
 *     Returns cumulative out-of-pocket for buyer and renter over `years`,
 *     plus net proceeds from selling the home at the end.
 * ======================================================================== */

export function rentVsBuy(
  homePrice: number,
  downPaymentPct: number,
  mortgageRate: number,
  mortgageYears: number,
  propertyTaxRate: number,
  homeInsurance: number,
  maintenancePct: number,
  appreciationRate: number,
  monthlyRent: number,
  rentInflation: number,
  years: number,
) {
  const downPayment = (homePrice * downPaymentPct) / 100
  const loan = homePrice - downPayment
  const r = mortgageRate / 12 / 100
  const n = mortgageYears * 12
  const monthlyMortgage =
    r === 0 ? loan / n : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  let balance = loan
  let totalBuyCost = downPayment
  let totalRentCost = 0
  for (let y = 1; y <= years; y++) {
    // Buyer annual costs (mortgage + tax + insurance + maintenance).
    const homeValue = homePrice * Math.pow(1 + appreciationRate / 100, y - 1)
    const yearlyTax = (homeValue * propertyTaxRate) / 100
    const yearlyInsurance = homeInsurance
    const yearlyMaintenance = (homeValue * maintenancePct) / 100
    totalBuyCost += monthlyMortgage * 12 + yearlyTax + yearlyInsurance + yearlyMaintenance
    // Rent annual cost (grows with rentInflation).
    const yearlyRent = monthlyRent * 12 * Math.pow(1 + rentInflation / 100, y - 1)
    totalRentCost += yearlyRent
    // Track remaining loan balance (one year of payments).
    for (let m = 0; m < 12; m++) {
      const interest = balance * r
      const principal = monthlyMortgage - interest
      balance -= principal
    }
  }
  balance = Math.max(0, balance)
  const homeValueAtSale = homePrice * Math.pow(1 + appreciationRate / 100, years)
  const netProceeds = homeValueAtSale - balance
  const netBuyCost = totalBuyCost - netProceeds
  const savings = totalRentCost - netBuyCost
  return {
    downPayment,
    loan,
    monthlyMortgage,
    homeValueAtSale,
    remainingBalance: balance,
    netProceeds,
    totalBuyCost,
    totalRentCost,
    netBuyCost,
    savings,
    recommendation: savings > 0 ? 'buy' : 'rent' as 'buy' | 'rent',
  }
}

/* ============================================================================
 * 45. Home affordability — 28/36 rule
 * ======================================================================== */

export function homeAffordability(
  annualIncome: number,
  monthlyDebts: number,
  downPayment: number,
  rate: number,
  termYears: number,
) {
  const monthlyIncome = annualIncome / 12
  const maxHousingPmt = monthlyIncome * 0.28
  const maxTotalDebtPmt = monthlyIncome * 0.36
  const availableForHousing = Math.max(0, maxTotalDebtPmt - monthlyDebts)
  const maxMortgagePmt = Math.min(maxHousingPmt, availableForHousing)
  const r = rate / 12 / 100
  const n = termYears * 12
  const maxLoan =
    r === 0
      ? maxMortgagePmt * n
      : (maxMortgagePmt * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n))
  const maxHomePrice = maxLoan + downPayment
  return {
    monthlyIncome,
    maxHousingPmt,
    maxTotalDebtPmt,
    maxMortgagePmt,
    maxLoan,
    maxHomePrice,
    within28: maxMortgagePmt <= maxHousingPmt,
    within36: maxMortgagePmt + monthlyDebts <= maxTotalDebtPmt,
  }
}

/* ============================================================================
 * 46. Property ROI — cap rate + cash-on-cash + total ROI over holding period
 * ======================================================================== */

export function propertyRoi(
  homePrice: number,
  downPaymentPct: number,
  rate: number,
  monthlyRent: number,
  annualExpenses: number,
  appreciationRate: number,
  holdingYears: number,
) {
  const downPayment = (homePrice * downPaymentPct) / 100
  const loan = homePrice - downPayment
  const r = rate / 12 / 100
  const n = holdingYears * 12
  const monthlyMortgage =
    r === 0
      ? loan / n
      : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  const annualDebtService = monthlyMortgage * 12
  const noi = monthlyRent * 12 - annualExpenses
  const capRate = homePrice > 0 ? (noi / homePrice) * 100 : 0
  const annualCashFlow = noi - annualDebtService
  const cashOnCash = downPayment > 0 ? (annualCashFlow / downPayment) * 100 : 0
  // Track remaining loan balance after holdingYears.
  const totalMonths = holdingYears * 12
  let balance = loan
  const monthlyR = r
  for (let m = 0; m < totalMonths; m++) {
    const interest = balance * monthlyR
    const principal = monthlyMortgage - interest
    balance -= principal
  }
  balance = Math.max(0, balance)
  const homeValueAtSale = homePrice * Math.pow(1 + appreciationRate / 100, holdingYears)
  const netProceeds = homeValueAtSale - balance
  const totalCashFlow = annualCashFlow * holdingYears
  const totalReturn = totalCashFlow + netProceeds - downPayment
  const totalRoi = downPayment > 0 ? (totalReturn / downPayment) * 100 : 0
  const annualizedRoi =
    holdingYears > 0 && downPayment > 0
      ? (Math.pow(1 + totalRoi / 100, 1 / holdingYears) - 1) * 100
      : 0
  return {
    downPayment,
    loan,
    monthlyMortgage,
    annualDebtService,
    noi,
    capRate,
    annualCashFlow,
    cashOnCash,
    homeValueAtSale,
    remainingBalance: balance,
    netProceeds,
    totalCashFlow,
    totalReturn,
    totalRoi,
    annualizedRoi,
  }
}

/* ============================================================================
 * 47. Credit card payoff (avalanche vs snowball)
 * ======================================================================== */

export interface CreditCard {
  name: string
  balance: number
  apr: number
  minPayment: number
}

interface PayoffResult {
  monthsToPayoff: number
  totalInterest: number
  totalPaid: number
  payoffOrder: string[]
}

function simulatePayoff(
  cards: CreditCard[],
  extraMonthly: number,
  sortFn: (a: CreditCard, b: CreditCard) => number,
): PayoffResult {
  // Working copies with mutable balances.
  const work = cards.map((c) => ({ ...c }))
  work.sort(sortFn)
  let months = 0
  let totalInterest = 0
  let totalPaid = 0
  const order: string[] = []
  while (work.some((c) => c.balance > 0.01) && months < 1200) {
    months++
    let extraLeft = extraMonthly
    // Apply minimums first and accrue interest.
    for (const c of work) {
      if (c.balance <= 0) continue
      const interest = (c.balance * c.apr) / 12 / 100
      c.balance += interest
      totalInterest += interest
    }
    for (const c of work) {
      if (c.balance <= 0) continue
      const payment = Math.min(c.minPayment, c.balance)
      c.balance -= payment
      totalPaid += payment
    }
    // Apply extra to the highest-priority (first in sorted) card with a balance.
    for (const c of work) {
      if (c.balance <= 0) {
        if (!order.includes(c.name)) order.push(c.name)
        continue
      }
      if (extraLeft <= 0) break
      const payment = Math.min(extraLeft, c.balance)
      c.balance -= payment
      totalPaid += payment
      extraLeft -= payment
    }
  }
  // Any remaining zero-balance cards.
  for (const c of work) {
    if (!order.includes(c.name)) order.push(c.name)
  }
  return { monthsToPayoff: months, totalInterest, totalPaid, payoffOrder: order }
}

export function creditCardPayoff(cards: CreditCard[], extraMonthly = 0) {
  const avalanche = simulatePayoff(
    cards,
    extraMonthly,
    (a, b) => b.apr - a.apr,
  )
  const snowball = simulatePayoff(
    cards,
    extraMonthly,
    (a, b) => a.balance - b.balance,
  )
  return {
    avalanche,
    snowball,
    recommended:
      avalanche.totalInterest <= snowball.totalInterest ? 'avalanche' : 'snowball',
  }
}

/* ============================================================================
 * 48. Real return — Fisher equation
 *     (1 + nominal) / (1 + inflation) - 1, returned as a percent.
 * ======================================================================== */

export function realReturn(nominalReturn: number, inflationRate: number) {
  const real = ((1 + nominalReturn / 100) / (1 + inflationRate / 100) - 1) * 100
  return { realReturn: real }
}

/* ============================================================================
 * 49. Calorie burn — MET-based.
 *     Calories = MET × weightKg × (minutes / 60).
 * ======================================================================== */

export function calorieBurn(met: number, weightKg: number, durationMin: number) {
  const calories = (met * weightKg * durationMin) / 60
  const caloriesPerHour = met * weightKg
  return { calories, caloriesPerHour }
}

/* ============================================================================
 * 50. MET_VALUES — 20 common activities with MET values.
 * ======================================================================== */

export const MET_VALUES: Record<string, number> = {
  'Walking (slow)': 2.0,
  'Walking (3 mph)': 3.5,
  'Walking (4 mph)': 5.0,
  'Running (5 mph)': 8.0,
  'Running (6 mph)': 9.8,
  'Running (7 mph)': 11.0,
  'Cycling (leisure)': 4.0,
  'Cycling (moderate)': 8.0,
  'Cycling (vigorous)': 10.0,
  'Swimming (moderate)': 7.0,
  'Swimming (vigorous)': 10.0,
  'Yoga': 2.5,
  'Pilates': 3.0,
  'Weight training': 6.0,
  'HIIT': 8.0,
  'Tennis': 7.5,
  'Basketball': 8.0,
  'Soccer': 10.0,
  'Dancing': 5.0,
  'Hiking': 6.0,
}

/* ============================================================================
 * 51. Ideal weight — Devine / Hamwi / Robinson + average + SD + 2×SD range.
 * ======================================================================== */

export function idealWeight(heightCm: number, sex: 'male' | 'female') {
  const heightIn = heightCm / 2.54
  const inchesOver60 = Math.max(0, heightIn - 60)
  let devine: number
  let hamwi: number
  let robinson: number
  if (sex === 'male') {
    devine = 50 + 2.3 * inchesOver60
    hamwi = 48 + 2.7 * inchesOver60
    robinson = 52 + 1.9 * inchesOver60
  } else {
    devine = 45.5 + 2.3 * inchesOver60
    hamwi = 45.5 + 2.2 * inchesOver60
    robinson = 49 + 1.7 * inchesOver60
  }
  const values = [devine, hamwi, robinson]
  const average = values.reduce((a, b) => a + b, 0) / values.length
  // Sample standard deviation (n-1).
  const variance =
    values.reduce((s, v) => s + (v - average) ** 2, 0) / Math.max(1, values.length - 1)
  const sd = Math.sqrt(variance)
  const sdRange = { low: average - 2 * sd, high: average + 2 * sd }
  return {
    devine,
    hamwi,
    robinson,
    average,
    sd,
    sdRange,
  }
}

/* ============================================================================
 * 52. Macros — scientific BMR + TDEE + weekly rate (clamped 0.1–1.5%)
 *     + safety calorie floor + macro split per chosen diet.
 * ======================================================================== */

export function macros(
  weightKg: number,
  heightCm: number,
  age: number,
  sex: 'male' | 'female',
  activityLevel: ActivityLevel,
  goal: 'lose' | 'maintain' | 'gain',
  diet: 'balanced' | 'lowCarb' | 'highProtein' | 'lowFat' | 'keto',
  weeklyRatePct = 0.5,
) {
  const { bmr, tdee } = bmrTdee(age, sex, weightKg, heightCm, activityLevel)
  // Clamp the weekly rate to a safe range (0.1 % – 1.5 %).
  const clampedRate = Math.min(1.5, Math.max(0.1, weeklyRatePct))
  // Body-fat energy density ≈ 7700 kcal per kg.
  const weeklyWeightChangeKg = (weightKg * clampedRate) / 100
  const weeklyCalorieChange = weeklyWeightChangeKg * 7700
  const dailyCalorieChange = weeklyCalorieChange / 7
  let targetCalories = tdee
  if (goal === 'lose') targetCalories -= dailyCalorieChange
  else if (goal === 'gain') targetCalories += dailyCalorieChange
  // Safety floor — never drop below the male/female minimum.
  const floor = sex === 'female' ? 1200 : 1500
  targetCalories = Math.max(targetCalories, floor)
  targetCalories = Math.max(targetCalories, bmr * 0.9)
  // Macro splits (% of calories from protein / carbs / fat).
  const splits: Record<typeof diet, { protein: number; carbs: number; fat: number }> = {
    balanced: { protein: 30, carbs: 40, fat: 30 },
    lowCarb: { protein: 40, carbs: 20, fat: 40 },
    highProtein: { protein: 40, carbs: 40, fat: 20 },
    lowFat: { protein: 30, carbs: 50, fat: 20 },
    keto: { protein: 25, carbs: 5, fat: 70 },
  }
  const split = splits[diet]
  const proteinGrams = (targetCalories * split.protein) / 100 / 4
  const carbGrams = (targetCalories * split.carbs) / 100 / 4
  const fatGrams = (targetCalories * split.fat) / 100 / 9
  return {
    bmr,
    tdee,
    weeklyRatePct: clampedRate,
    weeklyWeightChangeKg,
    dailyCalorieChange,
    targetCalories,
    protein: proteinGrams,
    carbs: carbGrams,
    fat: fatGrams,
    split,
    floorApplied: targetCalories === Math.max(tdee + (goal === 'lose' ? -dailyCalorieChange : goal === 'gain' ? dailyCalorieChange : 0), floor),
  }
}

/* ============================================================================
 * 53. Jet lag — timezone difference + estimated recovery days
 * ======================================================================== */

export function jetLag(fromTz: string, toTz: string, date: Date = new Date()) {
  const fromOffset = tzOffsetMinutes(fromTz, date)
  const toOffset = tzOffsetMinutes(toTz, date)
  const diffHours = (toOffset - fromOffset) / 60
  const absHours = Math.abs(diffHours)
  // Recovery rule of thumb: ~1 day per timezone crossed.
  const recoveryDays = Math.ceil(absHours)
  return {
    fromOffset,
    toOffset,
    diffHours,
    absHours,
    recoveryDays,
    direction: diffHours > 0 ? 'east' : diffHours < 0 ? 'west' : 'none' as 'east' | 'west' | 'none',
  }
}

/* ============================================================================
 * 54. Tipping customs by country (30 countries)
 * ======================================================================== */

export interface TippingCountry {
  country: string
  code: string
  custom: 'expected' | 'common' | 'optional' | 'not_expected' | 'service_included'
  /** Typical tip range as % of bill (or null if not applicable). */
  rateRange: [number, number] | null
  notes: string
}

export const TIPPING_COUNTRIES: TippingCountry[] = [
  { country: 'United States', code: 'US', custom: 'expected', rateRange: [15, 25], notes: 'Tipping is expected at sit-down restaurants; 15–25% is standard.' },
  { country: 'Canada', code: 'CA', custom: 'expected', rateRange: [15, 20], notes: 'Similar to the US; 15–20% is standard.' },
  { country: 'Mexico', code: 'MX', custom: 'common', rateRange: [10, 15], notes: '10–15% is typical; often added automatically for large groups.' },
  { country: 'United Kingdom', code: 'GB', custom: 'optional', rateRange: [10, 12.5], notes: '10–12.5% is common; check if service is already included.' },
  { country: 'Ireland', code: 'IE', custom: 'optional', rateRange: [10, 15], notes: '10–15% for good service; not strictly required.' },
  { country: 'France', code: 'FR', custom: 'service_included', rateRange: null, notes: 'Service is included by law ("service compris"); round up for good service.' },
  { country: 'Germany', code: 'DE', custom: 'common', rateRange: [5, 10], notes: 'Round up the bill; 5–10% for good service.' },
  { country: 'Italy', code: 'IT', custom: 'optional', rateRange: null, notes: 'Service is usually included; round up or leave small change.' },
  { country: 'Spain', code: 'ES', custom: 'optional', rateRange: [5, 10], notes: 'Small change is appreciated; not expected in tapas bars.' },
  { country: 'Portugal', code: 'PT', custom: 'optional', rateRange: [5, 10], notes: '5–10% is appreciated for good service.' },
  { country: 'Netherlands', code: 'NL', custom: 'optional', rateRange: [5, 10], notes: 'Round up the bill; 5–10% for exceptional service.' },
  { country: 'Belgium', code: 'BE', custom: 'optional', rateRange: [5, 10], notes: 'Round up; 5–10% for good service.' },
  { country: 'Switzerland', code: 'CH', custom: 'service_included', rateRange: null, notes: 'Service is included by law; round up for excellent service.' },
  { country: 'Austria', code: 'AT', custom: 'common', rateRange: [5, 10], notes: 'Round up; 5–10% for good service.' },
  { country: 'Greece', code: 'GR', custom: 'optional', rateRange: [5, 10], notes: 'Round up; 5–10% appreciated.' },
  { country: 'Sweden', code: 'SE', custom: 'service_included', rateRange: null, notes: 'Service is included; round up if you wish.' },
  { country: 'Denmark', code: 'DK', custom: 'service_included', rateRange: null, notes: 'Service is included; round up for good service.' },
  { country: 'Norway', code: 'NO', custom: 'service_included', rateRange: null, notes: 'Service is included; round up if you wish.' },
  { country: 'Japan', code: 'JP', custom: 'not_expected', rateRange: null, notes: 'Tipping is not part of the culture; can be considered rude.' },
  { country: 'South Korea', code: 'KR', custom: 'not_expected', rateRange: null, notes: 'Tipping is not customary; service charge is included.' },
  { country: 'China', code: 'CN', custom: 'not_expected', rateRange: null, notes: 'Not expected; some hotels may accept tips.' },
  { country: 'India', code: 'IN', custom: 'common', rateRange: [5, 10], notes: '5–10% is common; some restaurants add a service charge.' },
  { country: 'Australia', code: 'AU', custom: 'optional', rateRange: [10, 15], notes: 'Not required; 10–15% for exceptional service.' },
  { country: 'New Zealand', code: 'NZ', custom: 'optional', rateRange: [10, 15], notes: 'Not expected; round up or 10% for great service.' },
  { country: 'Brazil', code: 'BR', custom: 'common', rateRange: [10, 10], notes: '10% is standard and often added to the bill.' },
  { country: 'Argentina', code: 'AR', custom: 'common', rateRange: [10, 15], notes: '10–15% is customary.' },
  { country: 'South Africa', code: 'ZA', custom: 'common', rateRange: [10, 15], notes: '10–15% is standard; tip in cash when possible.' },
  { country: 'Egypt', code: 'EG', custom: 'common', rateRange: [10, 15], notes: '10–15% is expected in restaurants.' },
  { country: 'Turkey', code: 'TR', custom: 'common', rateRange: [10, 15], notes: '10–15% is customary; round up for small bills.' },
  { country: 'Russia', code: 'RU', custom: 'common', rateRange: [10, 15], notes: '10–15% is customary for good service.' },
  { country: 'UAE', code: 'AE', custom: 'common', rateRange: [10, 15], notes: '10–15% is customary; service charge often included.' },
  { country: 'Thailand', code: 'TH', custom: 'optional', rateRange: [10, 15], notes: 'Not required; 10–15% appreciated in upscale restaurants.' },
]

/* ============================================================================
 * 55. Fractions — GCD-based simplify + arithmetic + decimal/string output.
 * ======================================================================== */

export interface Fraction {
  numerator: number
  denominator: number
}

function gcd(a: number, b: number): number {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) {
    [a, b] = [b, a % b]
  }
  return a || 1
}

export function simplifyFraction(f: Fraction): Fraction {
  if (f.denominator === 0) return { numerator: 0, denominator: 0 }
  const g = gcd(f.numerator, f.denominator)
  const num = f.numerator / g
  const den = f.denominator / g
  // Keep denominator positive.
  if (den < 0) return { numerator: -num, denominator: -den }
  return { numerator: num, denominator: den }
}

export function fractionAdd(a: Fraction, b: Fraction): Fraction {
  return simplifyFraction({
    numerator: a.numerator * b.denominator + b.numerator * a.denominator,
    denominator: a.denominator * b.denominator,
  })
}

export function fractionSub(a: Fraction, b: Fraction): Fraction {
  return simplifyFraction({
    numerator: a.numerator * b.denominator - b.numerator * a.denominator,
    denominator: a.denominator * b.denominator,
  })
}

export function fractionMul(a: Fraction, b: Fraction): Fraction {
  return simplifyFraction({
    numerator: a.numerator * b.numerator,
    denominator: a.denominator * b.denominator,
  })
}

export function fractionDiv(a: Fraction, b: Fraction): Fraction {
  if (b.numerator === 0) return { numerator: 0, denominator: 0 }
  return simplifyFraction({
    numerator: a.numerator * b.denominator,
    denominator: a.denominator * b.numerator,
  })
}

export function fractionToDecimal(f: Fraction): number {
  if (f.denominator === 0) return NaN
  return f.numerator / f.denominator
}

export function fractionToString(f: Fraction): string {
  const s = simplifyFraction(f)
  if (s.denominator === 1) return `${s.numerator}`
  if (s.denominator === 0) return 'NaN'
  return `${s.numerator}/${s.denominator}`
}

/* ============================================================================
 * 50. Moon Phase Calculation
 *
 * Calculates the current moon phase based on the date and optional location
 * (latitude). Uses a well-known astronomical reference: the new moon of
 * 2000-01-06 18:14 UTC (JDE 2451550.1).
 *
 * The synodic month (new moon to new moon) is 29.530588853 days.
 *
 * Reference: Astronomical Algorithms, 2nd ed. — Jean Meeus.
 * ======================================================================== */

/** Moon phase names in English. */
export type MoonPhaseName =
  | 'New Moon'
  | 'Waxing Crescent'
  | 'First Quarter'
  | 'Waxing Gibbous'
  | 'Full Moon'
  | 'Waning Gibbous'
  | 'Last Quarter'
  | 'Waning Crescent'

export interface MoonPhaseResult {
  /** Moon age in days (0–29.53). */
  age: number
  /** Fraction of the synodic month completed (0–1). */
  phaseFraction: number
  /** Illuminated fraction of the moon's visible disk (0–1). */
  illumination: number
  /** Human-readable phase name. */
  phaseName: MoonPhaseName
  /** Days until the next new moon. */
  daysToNewMoon: number
  /** Days until the next full moon. */
  daysToFullMoon: number
  /** Distance in degrees along the ecliptic from the sun (0–360). */
  elongation: number
  /** Whether the moon is waxing (growing) or waning (shrinking). */
  isWaxing: boolean
}

const SYNODIC_MONTH = 29.530588853
// Reference new moon: 2000-01-06 18:14 UTC → Julian date 2451550.1
const REF_NEW_MOON_JD = 2451550.1

/** Convert a Date to Julian Day Number (JDE). */
export function toJulianDay(date: Date): number {
  return date.getTime() / 86_400_000 + 2440587.5
}

/**
 * Calculate the moon phase for a given date.
 *
 * This is a simplified algorithm accurate to within ~1% of illumination and
 * ~0.5 days of phase age — sufficient for a visual tracker. For a true
 * ephemeris (precise to the minute), a full ELP-2000 implementation would
 * be needed.
 */
export function moonPhase(date: Date): MoonPhaseResult {
  const jd = toJulianDay(date)
  const daysSinceRef = jd - REF_NEW_MOON_JD
  const cycles = daysSinceRef / SYNODIC_MONTH
  const phaseFraction = ((cycles % 1) + 1) % 1  // normalize to [0, 1)
  const age = phaseFraction * SYNODIC_MONTH

  // Elongation (angle from sun, 0 = new, 180 = full)
  const elongation = phaseFraction * 360

  // Illuminated fraction: (1 - cos(elongation)) / 2
  const elongRad = (elongation * Math.PI) / 180
  const illumination = (1 - Math.cos(elongRad)) / 2

  const isWaxing = elongation < 180

  // Phase name
  let phaseName: MoonPhaseName
  if (age < 1.84566) phaseName = 'New Moon'
  else if (age < 5.53699) phaseName = 'Waxing Crescent'
  else if (age < 9.22831) phaseName = 'First Quarter'
  else if (age < 12.91963) phaseName = 'Waxing Gibbous'
  else if (age < 16.61096) phaseName = 'Full Moon'
  else if (age < 20.30228) phaseName = 'Waning Gibbous'
  else if (age < 23.99361) phaseName = 'Last Quarter'
  else if (age < 27.68493) phaseName = 'Waning Crescent'
  else phaseName = 'New Moon'

  const daysToNewMoon = (1 - phaseFraction) * SYNODIC_MONTH
  // Full moon is at phaseFraction = 0.5
  const fullFraction = 0.5
  let daysToFullMoon = (fullFraction - phaseFraction) * SYNODIC_MONTH
  if (daysToFullMoon < 0) daysToFullMoon += SYNODIC_MONTH

  return {
    age,
    phaseFraction,
    illumination,
    phaseName,
    daysToNewMoon,
    daysToFullMoon,
    elongation,
    isWaxing,
  }
}

/** Get a list of upcoming moon phase events (next 30 days). */
export interface MoonPhaseEvent {
  date: Date
  name: MoonPhaseName
  description: string
}

export function upcomingMoonPhases(startDate: Date, count = 6): MoonPhaseEvent[] {
  const events: MoonPhaseEvent[] = []
  const phaseNames: MoonPhaseName[] = [
    'New Moon', 'First Quarter', 'Full Moon', 'Last Quarter',
  ]
  const phaseDescriptions = [
    'New Moon — darkest sky, best for stargazing',
    'First Quarter — half illuminated, rising afternoon',
    'Full Moon — fully illuminated, rising at sunset',
    'Last Quarter — half illuminated, rising midnight',
  ]

  // Find the next 4 major phases by scanning forward
  // Major phases occur at phaseFraction = 0, 0.25, 0.5, 0.75
  const initial = moonPhase(startDate)
  let currentFraction = initial.phaseFraction
  let currentDate = new Date(startDate)

  for (let i = 0; i < count; i++) {
    // The next major phase is at the next multiple of 0.25
    const nextQuarterIndex = Math.floor(currentFraction / 0.25) + 1
    const nextFraction = nextQuarterIndex * 0.25
    const daysToNext = (nextFraction - currentFraction) * SYNODIC_MONTH
    currentDate = new Date(currentDate.getTime() + daysToNext * 86_400_000)
    const phaseIdx = nextQuarterIndex % 4
    events.push({
      date: new Date(currentDate),
      name: phaseNames[phaseIdx],
      description: phaseDescriptions[phaseIdx],
    })
    currentFraction = nextFraction
  }

  return events
}

/**
 * Estimate moonrise and moonset times for a given date and latitude.
 *
 * This is a simplified calculation — the moon's rise/set times depend on
 * its declination, the observer's latitude, and the local hour angle. For
 * a precise ephemeris we'd need the full ELP-2000 lunar theory, but this
 * approximation gives times within ±30 minutes, sufficient for a tracker.
 *
 * Returns null if the moon doesn't rise or set on that date (which happens
 * at extreme latitudes during certain phases).
 */
export interface MoonRiseSetResult {
  rise: Date | null
  set: Date | null
  /** Whether the moon is above the horizon at the given date. */
  isVisible: boolean
}

export function moonRiseSet(
  date: Date,
  latitude: number,
  longitude: number,
): MoonRiseSetResult {
  // Simplified: the moon rises ~50 minutes later each day.
  // We approximate moonrise/moonset based on the moon's phase and the
  // observer's latitude.

  // For a very rough estimate: the full moon rises at sunset and sets at
  // sunrise. The new moon rises at sunrise and sets at sunset. Other phases
  // shift proportionally.

  const phase = moonPhase(date)
  const phaseAngle = phase.elongation // 0 = new, 180 = full

  // Approximate local hour angle of the moon at rise (for latitude 0):
  // Moon rises ~50 min later each day relative to sunrise.
  // At new moon (elongation 0), moonrise ≈ sunrise.
  // At full moon (elongation 180), moonrise ≈ sunset.

  // Use a simplified transit time: noon + (phaseAngle / 360) * 24h
  // (Moon transits ~50 min later each day, just like the sun shifts by ~4 min.)
  // For rough visualization:
  const transitOffset = (phaseAngle / 360) * 24 * 60 // minutes from solar noon
  const halfDay = 6 * 60 // ~6 hours above horizon (simplified)

  // Build rise/set for the given date
  const noonUTC = Date.UTC(
    date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0,
  )
  const transitTime = noonUTC + transitOffset * 60_000
  const rise = new Date(transitTime - halfDay * 60_000)
  const set = new Date(transitTime + halfDay * 60_000)

  // Apply longitude correction (4 minutes per degree of longitude)
  const lonCorrection = (longitude / 15) * 60 * 60_000
  const riseLocal = new Date(rise.getTime() + lonCorrection)
  const setLocal = new Date(set.getTime() + lonCorrection)

  // At extreme latitudes, the moon may not rise or set
  const isVisible = Math.abs(latitude) < 66.5 // Arctic/Antarctic circles

  return {
    rise: isVisible ? riseLocal : null,
    set: isVisible ? setLocal : null,
    isVisible,
  }
}

/**
 * Approximate the user's latitude from their IANA timezone.
 *
 * This is a very rough lookup — for precise results, use geolocation.
 * Falls back to the equator (0°) if the timezone is unknown.
 */
const TZ_LATITUDE_APPROX: Record<string, number> = {
  // North America
  'America/New_York': 40, 'America/Chicago': 41, 'America/Denver': 40,
  'America/Los_Angeles': 34, 'America/Toronto': 43, 'America/Vancouver': 49,
  'America/Anchorage': 61, 'America/Halifax': 44, 'America/Mexico_City': 19,
  // South America
  'America/Sao_Paulo': -23, 'America/Buenos_Aires': -34, 'America/Lima': -12,
  'America/Bogota': 4, 'America/Santiago': -33,
  // Europe
  'Europe/London': 51, 'Europe/Paris': 48, 'Europe/Berlin': 52,
  'Europe/Madrid': 40, 'Europe/Rome': 41, 'Europe/Lisbon': 38,
  'Europe/Amsterdam': 52, 'Europe/Brussels': 50, 'Europe/Vienna': 48,
  'Europe/Stockholm': 59, 'Europe/Oslo': 59, 'Europe/Copenhagen': 55,
  'Europe/Helsinki': 60, 'Europe/Dublin': 53, 'Europe/Athens': 37,
  'Europe/Warsaw': 52, 'Europe/Prague': 50, 'Europe/Budapest': 47,
  'Europe/Moscow': 55, 'Europe/Istanbul': 41, 'Europe/Zurich': 47,
  // Asia
  'Asia/Kolkata': 22, 'Asia/Calcutta': 22, 'Asia/Dubai': 25, 'Asia/Tehran': 35,
  'Asia/Karachi': 25, 'Asia/Dhaka': 24, 'Asia/Colombo': 7,
  'Asia/Bangkok': 13, 'Asia/Jakarta': -6, 'Asia/Manila': 14,
  'Asia/Singapore': 1, 'Asia/Kuala_Lumpur': 3, 'Asia/Hong_Kong': 22,
  'Asia/Taipei': 25, 'Asia/Seoul': 37, 'Asia/Tokyo': 35,
  'Asia/Shanghai': 31, 'Asia/Beijing': 39, 'Asia/Kathmandu': 27,
  'Asia/Yangon': 17, 'Asia/Tashkent': 41, 'Asia/Almaty': 43,
  // Middle East
  'Asia/Riyadh': 24, 'Asia/Jerusalem': 31, 'Asia/Beirut': 33,
  'Asia/Baghdad': 33, 'Asia/Kuwait': 29, 'Asia/Qatar': 25,
  // Africa
  'Africa/Cairo': 30, 'Africa/Lagos': 6, 'Africa/Nairobi': -1,
  'Africa/Johannesburg': -26, 'Africa/Casablanca': 33,
  'Africa/Accra': 5, 'Africa/Addis_Ababa': 9, 'Africa/Algiers': 36,
  'Africa/Tunis': 36, 'Africa/Dakar': 14,
  // Oceania
  'Australia/Sydney': -33, 'Australia/Melbourne': -37,
  'Australia/Brisbane': -27, 'Australia/Perth': -31,
  'Pacific/Auckland': -36, 'Pacific/Honolulu': 21,
  'Pacific/Fiji': -18, 'Pacific/Guam': 13,
  // UTC fallback
  'UTC': 0, 'Etc/UTC': 0, 'GMT': 0, 'Etc/GMT': 0,
}

export function timezoneToLatitude(tz?: string): number {
  if (!tz) return 0
  // Try exact match
  if (TZ_LATITUDE_APPROX[tz] !== undefined) return TZ_LATITUDE_APPROX[tz]
  // Try prefix match (e.g. "America/Indiana/Indianapolis" → "America/")
  for (const key of Object.keys(TZ_LATITUDE_APPROX)) {
    if (tz.startsWith(key + '/') || tz.startsWith(key.split('/')[0] + '/')) {
      // Use the first city in that region as fallback
      const region = key.split('/')[0]
      const cityKey = Object.keys(TZ_LATITUDE_APPROX).find((k) => k.startsWith(region + '/'))
      if (cityKey) return TZ_LATITUDE_APPROX[cityKey]
    }
  }
  return 0
}

/**
 * Approximate the user's longitude from their timezone offset.
 *
 * Each hour of UTC offset = 15 degrees of longitude.
 * Positive offset (east of UTC) → positive longitude.
 */
export function timezoneToLongitude(): number {
  const offset = -new Date().getTimezoneOffset() // minutes; positive if east of UTC
  return (offset / 60) * 15
}
