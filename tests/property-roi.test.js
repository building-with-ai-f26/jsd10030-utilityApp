import assert from 'node:assert/strict';
import test from 'node:test';
import { propertyRoi } from '../catalog/lib/property-roi.js';

const defaults = [400000, 25, 6.5, 2400, 6000, 3, 10];
const cents = value => Math.round(value * 100);

test('a ten-year sale pays off the remaining balance of the default thirty-year loan', () => {
  const result = propertyRoi(...defaults);
  assert.equal(cents(result.monthlyMortgage), 189620);
  assert.equal(cents(result.remainingBalance), 25432838);
  assert.equal(cents(result.totalCashFlow), 45551);
  assert.equal(cents(result.totalReturn), 18369368);
  assert.equal(cents(result.totalRoi), 18369);
});

test('an earlier sale changes remaining principal but keeps the payment fixed', () => {
  const early = propertyRoi(...defaults.slice(0, 6), 5);
  const later = propertyRoi(...defaults);
  assert.equal(early.monthlyMortgage, later.monthlyMortgage);
  assert.equal(cents(early.remainingBalance), 28083293);
  assert.equal(cents(early.netProceeds), cents(early.homeValueAtSale - early.remainingBalance));
});

test('the mortgage term sets the payment independently of the sale date', () => {
  const fifteen = propertyRoi(200000, 10, 0, 1000, 1200, 0, 5, 15);
  const thirty = propertyRoi(200000, 10, 0, 1000, 1200, 0, 5, 30);
  assert.equal(fifteen.monthlyMortgage, 1000);
  assert.equal(thirty.monthlyMortgage, 500);
  assert.equal(fifteen.remainingBalance, 120000);
  assert.equal(thirty.remainingBalance, 150000);
});

test('after maturity rental cash flow continues without further mortgage payments', () => {
  const atPayoff = propertyRoi(...defaults.slice(0, 6), 30);
  const after = propertyRoi(...defaults.slice(0, 6), 40);
  assert.equal(atPayoff.remainingBalance, 0);
  assert.equal(after.remainingBalance, 0);
  assert.equal(cents(after.totalCashFlow - atPayoff.totalCashFlow), 22800000);
});

test('a six-month loan repaid in the first year charges six payments', () => {
  const result = propertyRoi(12000, 50, 0, 1000, 0, 0, 2, 0.5);
  assert.equal(result.annualDebtService, 6000);
  assert.equal(result.annualCashFlow, 6000);
  assert.equal(result.totalCashFlow, 18000);
});

test('a cash purchase needs no loan inputs', () => {
  const result = propertyRoi(100000, 100, NaN, 1000, 2000, 0, 2, NaN);
  assert.equal(result.monthlyMortgage, 0);
  assert.equal(result.remainingBalance, 0);
  assert.equal(result.totalCashFlow, 20000);
  assert.equal(result.totalRoi, 20);
});

test('fully financed results retain monetary amounts and undefined equity percentages', () => {
  const result = propertyRoi(120000, 0, 0, 1500, 0, 0, 1, 10);
  assert.equal(result.totalReturn, 18000);
  assert.equal(result.totalRoi, null);
  assert.equal(result.cashOnCash, null);
  assert.equal(result.annualizedRoi, null);
});

test('a complete loss and a negative ending value have distinct annualized outcomes', () => {
  const loss = propertyRoi(10000, 100, 0, 0, 0, -100, 1);
  assert.equal(loss.annualizedRoi, -100);
  const negative = propertyRoi(10000, 100, 0, 0, 1000, -100, 1);
  assert.equal(cents(negative.totalRoi), -11000);
  assert.equal(negative.annualizedRoi, null);
});

test('invalid amounts, periods and unrepresentable totals yield no estimate', () => {
  for (const [index, value] of [[0, 0], [1, -1], [1, 101], [2, NaN], [2, -1], [3, -1],
    [4, -1], [5, -101], [6, 0], [6, 1.01], [7, 0], [7, Infinity], [3, Number.MAX_VALUE]]) {
    const args = [...defaults, 30];
    args[index] = value;
    assert.equal(propertyRoi(...args), null);
  }
});
