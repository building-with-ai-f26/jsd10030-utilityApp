import { calculate } from '../../src/tipping.js';

export function tip(bill, tipPercent, people) {
  const result = calculate({ subtotal: String(bill), charges: '0', tipPercent: String(tipPercent), diners: String(people) });
  return Object.keys(result.errors).length ? null : { tipAmt: result.tipCents / 100, total: result.totalCents / 100,
    shares: result.shares.map(cents => cents / 100) };
}

export function workHours(clockIn, clockOut, breakMinutes = 0) {
  function parse(value) {
    const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i.exec(value.trim());
    if (!match) return null;
    let hour = Number(match[1]);
    const minute = Number(match[2]);
    if (minute > 59 || (match[3] ? hour < 1 || hour > 12 : hour > 23)) return null;
    if (match[3]) hour = hour % 12 + (match[3].toUpperCase() === 'PM' ? 12 : 0);
    return hour * 60 + minute;
  }
  const start = parse(clockIn), end = parse(clockOut);
  if (start === null || end === null || !Number.isSafeInteger(breakMinutes) || breakMinutes < 0) return null;
  const elapsed = (end - start + 1440) % 1440;
  if (breakMinutes > elapsed) return null;
  const minutes = elapsed - breakMinutes;
  return { minutes, hours: minutes / 60, formatted: `${Math.floor(minutes / 60)}h ${minutes % 60}m` };
}

export function profitMargin(revenue, cost) {
  const profit = revenue - cost;
  return { profit, margin: revenue === 0 ? null : profit / revenue * 100,
    markup: cost === 0 ? null : profit / cost * 100 };
}

export function cagr(start, end, years) {
  if (![start, end, years].every(Number.isFinite) || start <= 0 || end < 0 || years <= 0) return null;
  return (Math.pow(end / start, 1 / years) - 1) * 100;
}

export function refinanceSummary({ monthlySavings, lifetimeSavings, breakEvenMonths }) {
  if (monthlySavings < 0 && lifetimeSavings > 0) return 'Higher monthly payment, lower lifetime cost. Check that the new payment fits your budget.';
  if (monthlySavings >= 0 && lifetimeSavings < 0) return 'Lower monthly payment, higher lifetime cost. Compare both before choosing.';
  if (monthlySavings > 0 && Number.isFinite(breakEvenMonths)) return `Closing costs recovered in ${breakEvenMonths.toFixed(1)} months of payment savings.`;
  return 'Compare monthly payment and lifetime cost; payment savings do not establish suitability.';
}

export function validHeight(value) {
  return String(value).trim() !== '' && Number.isFinite(Number(value)) && Number(value) > 0;
}

export function netProfit(revenue, cogs, opex, taxRate) {
  const grossProfit = revenue - cogs;
  const operatingProfit = grossProfit - opex;
  const tax = operatingProfit > 0 ? operatingProfit * taxRate / 100 : 0;
  const net = operatingProfit - tax;
  return { grossProfit, operatingProfit, tax, net,
    grossMargin: revenue === 0 ? null : grossProfit / revenue * 100,
    netMargin: revenue === 0 ? null : net / revenue * 100 };
}
