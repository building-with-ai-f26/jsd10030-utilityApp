import test from 'node:test';
import assert from 'node:assert/strict';
import { tip, workHours, profitMargin, cagr, refinanceSummary } from '../catalog/lib/accuracy.js';

test('catalog tip reuses exact-cent shares that add to the original bill', () => {
  const result = tip('100', '0', '3');
  assert.deepEqual(result.shares, [33.34, 33.33, 33.33]);
  assert.equal(result.shares.reduce((sum, n) => sum + Math.round(n * 100), 0), 10000);
  assert.equal(tip('100', '0', '0'), null);
});
test('work time rejects overflow minutes without losing noon or overnight support', () => {
  for (const time of ['09:60', '24:00', 'wrong', '13:00 PM']) assert.equal(workHours(time, '17:00', 0), null);
  assert.equal(workHours('11:30', '12:15', 0).minutes, 45);
  assert.equal(workHours('11:30 AM', '12:15 PM', 0).minutes, 45);
  assert.equal(workHours('22:00', '06:00', 30).minutes, 450);
  assert.equal(workHours('09:00', '17:30', 30).minutes, 480);
});
test('zero-revenue loss is retained while percentage margin is undefined', () => {
  assert.deepEqual(profitMargin(0, 50), { profit: -50, margin: null, markup: -100 });
  assert.equal(profitMargin(200, 120).margin, 40);
});
test('zero investment does not invent a CAGR; positive base can lose all value', () => {
  assert.equal(cagr(0, 100, 2), null);
  assert.equal(cagr(100, 121, 2).toFixed(2), '10.00');
  assert.equal(cagr(100, 0, 2), -100);
});
test('short-term refinance can raise payments while lowering lifetime costs', () => {
  const payment = (principal, annualRate, months) => principal * (annualRate / 1200) / (1 - (1 + annualRate / 1200) ** -months);
  const oldMonthly = payment(12000, 6, 120), newMonthly = payment(12000, 4, 12);
  const lifetimeSavings = oldMonthly * 120 - newMonthly * 12;
  assert.ok(newMonthly > oldMonthly && lifetimeSavings > 0);
  assert.match(refinanceSummary({ monthlySavings: oldMonthly - newMonthly, lifetimeSavings, breakEvenMonths: Infinity }), /Higher monthly payment, lower lifetime cost/);
});

test('net profit retains zero-revenue losses and distinguishes genuine zero margins', async () => {
  const { netProfit } = await import('../catalog/lib/accuracy.js');
  assert.deepEqual(netProfit(0, 50, 0, 0), { grossProfit: -50, operatingProfit: -50, tax: 0, net: -50, grossMargin: null, netMargin: null });
  assert.equal(netProfit(100, 100, 0, 0).grossMargin, 0);
  assert.equal(netProfit(100, 100, 0, 0).netMargin, 0);
});
test('height must be present, finite and positive in every unit system', async () => {
  const { validHeight } = await import('../catalog/lib/accuracy.js');
  for (const v of ['', ' ', '0', '-1', 'NaN', 'Infinity']) assert.equal(validHeight(v), false);
  for (const v of ['175', '67', '0.5']) assert.equal(validHeight(v), true);
});
