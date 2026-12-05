// Contributions are made at each month end; one schedule powers the chart and exports.
export function savingsGoal(target, presentSavings, annualRate, months) {
  if (![target, presentSavings, annualRate].every(Number.isFinite)
      || target < 0 || presentSavings < 0 || annualRate < 0
      || !Number.isSafeInteger(months) || months < 1 || months > 12000) return null;
  const r = annualRate / 1200;
  const growth = Math.exp(months * Math.log1p(r));
  const factor = r === 0 ? months : Math.expm1(months * Math.log1p(r)) / r;
  const fvOfPresent = presentSavings * growth;
  const pmt = Math.max(0, target - fvOfPresent) / factor;
  if (![fvOfPresent, pmt].every(Number.isFinite)) return null;
  let balance = presentSavings;
  const schedule = [];
  for (let month = 1; month <= months; month++) {
    const interest = balance * r;
    balance += interest + pmt;
    if (!Number.isFinite(balance)) return null;
    schedule.push({ month, contribution: pmt, interest, balance });
  }
  const totalContributions = pmt * months;
  return { pmt, fvOfPresent, totalContributions,
    projectedTotal: balance, interestEarned: balance - presentSavings - totalContributions,
    goalMet: presentSavings >= target, schedule };
}
