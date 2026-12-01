// Present value of one unit paid at the end of each month.
function paymentFactor(monthlyRate, months) {
  if (monthlyRate === 0) return months;
  return -Math.expm1(-months * Math.log1p(monthlyRate)) / monthlyRate;
}

function wholeMonths(years) {
  const months = years * 12;
  const rounded = Math.round(months);
  if (!Number.isSafeInteger(rounded) || Math.abs(months - rounded) > 1e-8) return NaN;
  return rounded;
}

export function propertyRoi(homePrice, downPaymentPct, rate, monthlyRent, annualExpenses,
  appreciationRate, holdingYears, mortgageYears = 30) {
  const inputs = [homePrice, downPaymentPct, monthlyRent, annualExpenses, appreciationRate, holdingYears];
  if (!inputs.every(Number.isFinite) || homePrice <= 0 || downPaymentPct < 0 || downPaymentPct > 100
      || monthlyRent < 0 || annualExpenses < 0 || appreciationRate < -100 || holdingYears <= 0) return null;
  const holdMonths = wholeMonths(holdingYears);
  if (!(holdMonths >= 1)) return null;

  const downPayment = homePrice * (downPaymentPct / 100);
  const loan = homePrice - downPayment;
  let monthlyMortgage = 0;
  let annualDebtService = 0;
  let remainingBalance = 0;
  let totalPayments = 0;
  if (loan > 0) {
    const termMonths = wholeMonths(mortgageYears);
    if (!Number.isFinite(rate) || rate < 0 || !(termMonths >= 1)) return null;
    const monthlyRate = rate / 1200;
    monthlyMortgage = loan / paymentFactor(monthlyRate, termMonths);
    const paymentsMade = Math.min(holdMonths, termMonths);
    totalPayments = monthlyMortgage * paymentsMade;
    annualDebtService = monthlyMortgage * Math.min(12, termMonths);
    const monthsLeft = termMonths - paymentsMade;
    remainingBalance = Math.min(loan, monthlyMortgage * paymentFactor(monthlyRate, monthsLeft));
  }

  const noi = monthlyRent * 12 - annualExpenses;
  const annualCashFlow = noi - annualDebtService;
  const capRate = noi / homePrice * 100;
  const homeValueAtSale = homePrice * Math.pow(1 + appreciationRate / 100, holdMonths / 12);
  const totalCashFlow = noi * (holdMonths / 12) - totalPayments;
  const netProceeds = homeValueAtSale - remainingBalance;
  const endingValue = netProceeds + totalCashFlow;
  const totalReturn = endingValue - downPayment;
  const cashOnCash = downPayment > 0 ? annualCashFlow / downPayment * 100 : null;
  const totalRoi = downPayment > 0 ? totalReturn / downPayment * 100 : null;
  const annualizedRoi = downPayment > 0 && endingValue >= 0
    ? (Math.pow(endingValue / downPayment, 12 / holdMonths) - 1) * 100
    : null;

  const result = { downPayment, loan, monthlyMortgage, annualDebtService, noi, capRate,
    annualCashFlow, cashOnCash, homeValueAtSale, remainingBalance, netProceeds, totalCashFlow,
    totalReturn, totalRoi, annualizedRoi };
  return Object.values(result).every(value => value === null || Number.isFinite(value)) ? result : null;
}
