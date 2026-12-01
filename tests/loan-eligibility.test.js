import assert from 'node:assert/strict';
import test from 'node:test';
import { loanEligibility } from '../catalog/lib/loan-eligibility.js';

test('existing obligations use the same monthly cap as the proposed loan', () => {
  const result = loanEligibility(8000, 1500, 9, 240);
  assert.equal(result.paymentCap, 4000);
  assert.equal(result.maxEmi, 2500);
  assert.equal(result.maxPrincipal.toFixed(2), '277862.39');
  assert.equal(result.totalPayment, 600000);
  assert.equal(result.totalInterest.toFixed(2), '322137.61');
});

const cases = [
  ['no existing obligations', 8000, 0, 0.5, 4000],
  ['obligations just below the cap', 8000, 3900, 0.5, 100],
  ['obligations at the cap', 8000, 4000, 0.5, 0],
  ['obligations above the cap', 8000, 4500, 0.5, 0],
  ['expenses above income', 8000, 9000, 0.5, 0],
  ['user-selected cap', 8000, 1500, 0.4, 1700],
  ['fractional income and obligations', 5000.5, 1000.25, 0.5, 1500],
  ['zero cap', 8000, 0, 0, 0],
  ['zero income', 0, 1500, 0.5, 0],
];
for (const [name, income, obligations, cap, expected] of cases) {
  test(`loan eligibility with no interest: ${name}`, () => {
    const result = loanEligibility(income, obligations, 0, 12, cap);
    assert.equal(result.maxEmi, expected);
    assert.equal(result.maxPrincipal, expected * 12);
    assert.equal(result.totalInterest, 0);
  });
}

test('one payment at one percent monthly interest discounts the principal', () => {
  const result = loanEligibility(2020, 0, 12, 1, 0.5);
  assert.equal(result.maxEmi, 1010);
  assert.equal(result.maxPrincipal.toFixed(2), '1000.00');
  assert.equal(result.totalInterest.toFixed(2), '10.00');
});

test('invalid terms, amounts, rates and caps do not produce an estimate', () => {
  for (const args of [
    [8000, 0, 9, 0], [8000, 0, 9, 1.5], [8000, -1, 9, 12],
    [-1, 0, 9, 12], [8000, 0, -1, 12], [8000, 0, 9, 12, 1.01],
    [8000, 0, 9, 12, -0.1], [NaN, 0, 9, 12], [8000, Infinity, 9, 12],
  ]) {
    assert.equal(loanEligibility(...args), null);
  }
});
