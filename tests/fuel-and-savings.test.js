import test from 'node:test';
import assert from 'node:assert/strict';
import { fuelCost } from '../catalog/lib/fuel.js';
import { savingsGoal } from '../catalog/lib/savings-goal.js';

test('US MPG uses US gallons and the manually entered pump price', () => {
  assert.deepEqual(fuelCost(300, 30, 3.5, 'mpg'), { fuelUsed: 10, cost: 35 });
});
test('fuel metric modes agree and invalid efficiency has no estimate', () => {
  assert.deepEqual(fuelCost(500, 8, 1.6, 'lp100km'), { fuelUsed: 40, cost: 64 });
  assert.deepEqual(fuelCost(500, 12.5, 1.6, 'kmpl'), { fuelUsed: 40, cost: 64 });
  for (const mode of ['mpg', 'kmpl', 'lp100km']) {
    for (const efficiency of [0, -1, NaN]) assert.equal(fuelCost(300, efficiency, 3.5, mode), null);
  }
  assert.equal(fuelCost(-1, 30, 3.5, 'mpg'), null);
});
test('six-month savings ends at the target, not a full year', () => {
  const result = savingsGoal(1200, 0, 0, 6);
  assert.equal(result.pmt, 200);
  assert.equal(result.schedule.length, 6);
  assert.deepEqual(result.schedule.at(-1), { month: 6, contribution: 200, interest: 0, balance: 1200 });
  assert.equal(result.projectedTotal, 1200);
  assert.equal(result.interestEarned, 0);
});
test('already met savings goal earns zero interest at zero rate', () => {
  const result = savingsGoal(1000, 1200, 0, 6);
  assert.equal(result.goalMet, true);
  assert.equal(result.pmt, 0);
  assert.equal(result.projectedTotal, 1200);
  assert.equal(result.interestEarned, 0);
});
test('monthly savings projection reconciles contributions and compound interest', () => {
  const result = savingsGoal(10000, 1000, 6, 18);
  assert.ok(Math.abs(result.projectedTotal - 10000) < 1e-7);
  assert.ok(Math.abs(result.schedule.reduce((sum, row) => sum + row.interest, 0) - result.interestEarned) < 1e-7);
  for (const args of [[1200, 0, 0, 0], [1200, 0, 0, 6.5], [1200, -1, 0, 6], [1200, 0, NaN, 6]]) {
    assert.equal(savingsGoal(...args), null);
  }
});
