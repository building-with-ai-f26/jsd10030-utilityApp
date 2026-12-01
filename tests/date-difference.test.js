import assert from 'node:assert/strict';
import test from 'node:test';
import { dateDiff } from '../catalog/lib/date-difference.js';

const cases = [
  ['ordinary anniversary', '2025-01-01', '2026-01-01', 365, 12, 1],
  ['leap year', '2024-01-01', '2025-01-01', 366, 12, 1],
  ['shorter month', '2025-01-31', '2025-02-28', 28, 1, 0],
  ['day before leap month end', '2024-01-31', '2024-02-28', 28, 0, 0],
  ['leap month end', '2024-01-31', '2024-02-29', 29, 1, 0],
  ['original day after a shorter month', '2025-01-31', '2025-03-30', 58, 1, 0],
  ['leap-day anniversary', '2024-02-29', '2025-02-28', 365, 12, 1],
  ['day before leap-day anniversary', '2024-02-29', '2025-02-27', 364, 11, 0],
  ['spring clock change', '2025-03-08', '2025-03-10', 2, 0, 0],
  ['fall clock change', '2025-11-01', '2025-11-03', 2, 0, 0],
  ['same day', '2025-02-28', '2025-02-28', 0, 0, 0],
];

for (const [name, start, end, days, months, years] of cases) {
  test(`date difference in either direction: ${name}`, () => {
    const expected = { days, weeks: Math.floor(days / 7), months, years, milliseconds: days * 86_400_000 };
    const first = new Date(start);
    const second = new Date(end);
    assert.deepEqual(dateDiff(first, second), expected);
    assert.deepEqual(dateDiff(second, first), expected);
  });
}
