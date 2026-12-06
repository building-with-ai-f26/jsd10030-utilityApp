// A fixed monthly payment is made after interest accrues. The last payment can be smaller.
function loanPayoff(balance, rate, payment) {
  if (balance <= 0) return { months: 0, interest: 0 };
  if (payment <= balance * rate) return { months: Infinity, interest: Infinity };
  if (rate === 0) return { months: Math.ceil(balance / payment), interest: 0 };

  const logRate = Math.log1p(rate);
  const term = -Math.log1p(-balance * rate / payment) / logRate;
  // A floating-point rounding error at an exact integer must not create an extra month.
  const nearest = Math.round(term);
  const months = Math.max(1, Math.abs(term - nearest) <= Number.EPSILON * term * 4 ? nearest : Math.ceil(term));
  const fraction = term - (months - 1);
  const lastPayment = payment * (-Math.expm1(-fraction * logRate) / rate) * (1 + rate);
  return { months, interest: Math.max(0, payment * (months - 1) + lastPayment - balance) };
}

export function debtPayoff(balance, apr, currentPayment, extraPayment) {
  const rate = apr / 1200;
  const without = loanPayoff(balance, rate, currentPayment);
  const extra = loanPayoff(balance, rate, currentPayment + extraPayment);
  return {
    monthsWithoutExtra: without.months,
    monthsWithExtra: extra.months,
    monthsSaved: Number.isFinite(without.months) ? without.months - extra.months : null,
    interestWithoutExtra: without.interest,
    interestWithExtra: extra.interest,
    interestSaved: Number.isFinite(without.interest) ? without.interest - extra.interest : null,
  };
}

// Render complete schedules only. Totals use the full calculated term at any length.
export const maxScheduleMonths = 2400;
export function payoffSchedule(balance, apr, payment, months) {
  const rows = [];
  if (!Number.isSafeInteger(months) || months > maxScheduleMonths) return rows;
  for (let month = 1; month <= months; month++) {
    const interest = balance * (apr / 1200);
    const principal = month === months ? balance : Math.min(balance, payment - interest);
    balance -= principal;
    rows.push({ month, principal, interest, balance });
  }
  return rows;
}

export const cardProjectionMonths = 1200;
function simulateCards(cards, extraMonthly, sortCards) {
  const work = cards.map(card => ({ ...card })).sort(sortCards);
  const payoffOrder = [];
  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;

  while (months < cardProjectionMonths && work.some(card => card.balance > 0)) {
    months++;
    let extra = extraMonthly;
    for (const card of work) {
      if (card.balance <= 0) continue;
      const interest = card.balance * (card.apr / 1200);
      totalInterest += interest;
      const outstanding = card.balance + interest;
      const minimum = Math.min(card.minPayment, outstanding);
      const afterMinimum = outstanding - minimum;
      const additional = Math.min(extra, afterMinimum);
      extra -= additional;
      totalPaid += minimum + additional;
      card.balance = afterMinimum - additional;
      if (card.balance === 0) payoffOrder.push(card.name);
    }
  }
  if (work.some(card => card.balance > 0)) {
    return { monthsToPayoff: null, totalInterest: null, totalPaid: null, payoffOrder };
  }
  return { monthsToPayoff: months, totalInterest, totalPaid, payoffOrder };
}

export function creditCardPayoff(cards, extraMonthly = 0) {
  const avalanche = simulateCards(cards, extraMonthly, (a, b) => b.apr - a.apr);
  const snowball = simulateCards(cards, extraMonthly, (a, b) => a.balance - b.balance);
  const comparable = avalanche.totalInterest !== null && snowball.totalInterest !== null;
  return {
    avalanche, snowball,
    recommended: comparable ? (avalanche.totalInterest <= snowball.totalInterest ? 'avalanche' : 'snowball') : null,
  };
}
