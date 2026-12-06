import assert from 'node:assert/strict';
import test from 'node:test';
import { creditCardPayoff, debtPayoff, payoffSchedule } from '../catalog/lib/payoff.js';
import { rentVsBuy } from '../catalog/lib/property-roi.js';

test('a long interest-free payoff includes the final payment in the schedule', () => {
  const result = debtPayoff(1300, 0, 1, 0);
  assert.equal(result.monthsWithoutExtra, 1300);
  assert.equal(result.interestWithoutExtra, 0);
  const schedule = payoffSchedule(1300, 0, 1, result.monthsWithExtra);
  assert.equal(schedule.length, 1300);
  assert.deepEqual(schedule.at(-1), { month: 1300, principal: 1, interest: 0, balance: 0 });
});

test('payoff handles a partial final payment and interest-only minimum', () => {
  const result = debtPayoff(1000, 12, 10, 500);
  assert.equal(result.monthsWithoutExtra, Infinity);
  assert.equal(result.monthsWithExtra, 2);
  assert.ok(Math.abs(result.interestWithExtra - 15) < 1e-9);
  assert.equal(debtPayoff(0, 12, 0, 0).monthsWithoutExtra, 0);
  assert.equal(debtPayoff(1301, 0, 1, 0).monthsWithoutExtra, 1301);
});

test('an unpaid credit card never appears as paid in either strategy', () => {
  const cards = [1000, 500].map((balance, i) => ({ name: String(i), balance, minPayment: 5, apr: 24 }));
  const result = creditCardPayoff(cards, 0);
  for (const plan of [result.snowball, result.avalanche]) {
    assert.equal(plan.monthsToPayoff, null);
    assert.equal(plan.totalPaid, null);
    assert.equal(plan.totalInterest, null);
    assert.deepEqual(plan.payoffOrder, []);
  }
  assert.equal(result.recommended, null);
});

test('the last modeled payment counts and a cent still requires payment', () => {
  function plan(balance) {
    return creditCardPayoff([{ name: 'Card', balance, minPayment: 1, apr: 0 }]).avalanche;
  }
  assert.equal(plan(1200).monthsToPayoff, 1200);
  assert.equal(plan(1201).monthsToPayoff, null);
  assert.equal(plan(0.01).monthsToPayoff, 1);
  assert.deepEqual(plan(1200).payoffOrder, ['Card']);
});

test('a shorter mortgage stops at maturity while other yearly costs continue', () => {
  const hold = years => rentVsBuy(12000, 0, 0, 1, 0, 30, 0, 0, 100, 0, years);
  assert.equal(hold(0.5).totalBuyCost, 6015);
  assert.equal(hold(0.5).remainingBalance, 6000);
  assert.equal(hold(1).totalBuyCost, 12030);
  assert.equal(hold(2).totalBuyCost, 12060);
  assert.equal(hold(2).netBuyCost, 60);
  assert.equal(hold(2).totalRentCost, 2400);
});

test('holding a property beyond a positive-rate mortgage adds no further debt service', () => {
  const hold = years => rentVsBuy(12000, 0, 6, 1, 0, 0, 0, 0, 0, 0, years);
  assert.equal(hold(2).totalBuyCost, hold(1).totalBuyCost);
  assert.equal(hold(2).remainingBalance, 0);
});
