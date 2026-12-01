export function loanEligibility(monthlyIncome, monthlyObligations, annualRate, months, foir = 0.5) {
  const amounts = [monthlyIncome, monthlyObligations, annualRate, foir];
  if (!amounts.every(value => Number.isFinite(value) && value >= 0)
      || foir > 1 || !Number.isSafeInteger(months) || months < 1) return null;

  const paymentCap = monthlyIncome * foir;
  const maxEmi = Math.max(0, paymentCap - monthlyObligations);
  const monthlyRate = annualRate / 1200;
  const totalPayment = maxEmi * months;
  if (!Number.isFinite(totalPayment)) return null;

  // Present value of equal payments made at the end of each month.
  const factor = monthlyRate === 0
    ? months
    : -Math.expm1(-months * Math.log1p(monthlyRate)) / monthlyRate;
  const maxPrincipal = maxEmi * Math.min(factor, months);
  return {
    availableMonthly: Math.max(0, monthlyIncome - monthlyObligations),
    paymentCap,
    maxEmi,
    maxPrincipal,
    totalPayment,
    totalInterest: totalPayment - maxPrincipal,
  };
}
