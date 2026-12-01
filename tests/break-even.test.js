import test from 'node:test';
import assert from 'node:assert/strict';
import { breakEven } from '../catalog/lib/break-even.js';

test('default whole-unit volume and revenue refer to the same sale', () => {
  assert.deepEqual(breakEven(10000, 25, 10),
    { units: 667, contribution: 15, revenueAtBreakEven: 16675 });
});

test('an exactly divisible cost needs no extra unit', () => {
  assert.deepEqual(breakEven(100, 6, 2),
    { units: 25, contribution: 4, revenueAtBreakEven: 150 });
});

test('decimal prices and scientific notation preserve exact thresholds', () => {
  for (const [price, cost] of [['0.30', '0.20'], ['3e-1', '2e-1']]) {
    assert.deepEqual(breakEven('1', price, cost),
      { units: 10, contribution: 0.1, revenueAtBreakEven: 3 });
  }
  assert.equal(breakEven('1.00000000000000001', '.30', '.20').units, 11);
});

test('zero fixed cost is covered at zero sales for any margin', () => {
  for (const price of [0, 1, 2]) {
    const result = breakEven(0, price, 1);
    assert.equal(result.units, 0);
    assert.equal(result.revenueAtBreakEven, 0);
  }
});

test('a zero or negative margin cannot cover positive fixed costs', () => {
  for (const price of [0, 4, 5]) {
    assert.deepEqual(breakEven(100, price, 5),
      { units: null, contribution: price - 5, revenueAtBreakEven: null });
  }
});

test('missing, negative, malformed and unrepresentable values yield no result', () => {
  for (const invalid of ['', ' ', undefined, -1, '10 dollars', NaN, Infinity, '1e-999999']) {
    for (let field = 0; field < 3; field++) {
      const inputs = [100, 6, 2];
      inputs[field] = invalid;
      assert.equal(breakEven(...inputs), null);
    }
  }
  assert.equal(breakEven('9007199254740993', 1, 0), null);
  assert.equal(breakEven('1e308', '1.6e308', '1e308'), null);
});
