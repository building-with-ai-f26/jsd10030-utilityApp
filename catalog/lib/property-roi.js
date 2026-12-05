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

// Property costs and rent grow annually. Prorate a partial final year.
function costsDuringHold(annualCost, growth, years) {
  const fullYears = Math.floor(years);
  const logGrowth = Math.log1p(growth / 100);
  const fullYearFactor = growth === 0 ? fullYears
    : fullYears === 0 ? 0 : Math.expm1(fullYears * logGrowth) / (growth / 100);
  const finalYearFactor = fullYears === 0 ? 1 : Math.pow(1 + growth / 100, fullYears);
  return annualCost * (fullYearFactor + (years - fullYears) * finalYearFactor);
}

export function rentVsBuy(homePrice, downPaymentPct, mortgageRate, mortgageYears,
  propertyTaxRate, homeInsurance, maintenancePct, appreciationRate, monthlyRent, rentInflation, years) {
  const downPayment = homePrice * downPaymentPct / 100;
  const loan = homePrice - downPayment;
  const term = wholeMonths(mortgageYears);
  const hold = wholeMonths(years);
  if (![homePrice, downPaymentPct, mortgageRate, propertyTaxRate, homeInsurance, maintenancePct,
    appreciationRate, monthlyRent, rentInflation].every(Number.isFinite)
    || homePrice <= 0 || downPaymentPct < 0 || downPaymentPct > 100 || mortgageRate < 0
    || !(hold > 0) || (loan > 0 && !(term > 0)) || rentInflation < -100 || appreciationRate < -100) return null;
  const rate = mortgageRate / 1200;
  const monthlyMortgage = loan > 0 ? loan / paymentFactor(rate, term) : 0;
  const paidMonths = loan > 0 ? Math.min(hold, term) : 0;
  const remainingBalance = loan > 0 ? monthlyMortgage * paymentFactor(rate, term - paidMonths) : 0;
  const annualPropertyCosts = homePrice * (propertyTaxRate + maintenancePct) / 100;
  const totalBuyCost = downPayment + monthlyMortgage * paidMonths + homeInsurance * years
    + costsDuringHold(annualPropertyCosts, appreciationRate, years);
  const totalRentCost = costsDuringHold(monthlyRent * 12, rentInflation, years);
  const homeValueAtSale = homePrice * Math.pow(1 + appreciationRate / 100, years);
  const netProceeds = homeValueAtSale - remainingBalance;
  const netBuyCost = totalBuyCost - netProceeds;
  const savings = totalRentCost - netBuyCost;
  if (![totalBuyCost, totalRentCost, netBuyCost, savings].every(Number.isFinite)) return null;
  return { downPayment, loan, monthlyMortgage, homeValueAtSale, remainingBalance, netProceeds,
    totalBuyCost, totalRentCost, netBuyCost, savings, recommendation: savings > 0 ? 'buy' : 'rent' };
}
