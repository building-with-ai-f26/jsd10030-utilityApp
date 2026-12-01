import assert from 'node:assert/strict';
import test from 'node:test';
import { ageCalc } from '../catalog/lib/age.js';

const cases = [
  ['birthday today', '2000-01-01', '2026-01-01', [26, 0, 0], '2026-01-01', 0],
  ['birthday tomorrow', '2000-01-01', '2025-12-31', [25, 11, 30], '2026-01-01', 1],
  ['day after birthday', '1995-06-15', '2026-06-16', [31, 0, 1], '2027-06-15', 364],
  ['February 29 in a non-leap year', '2000-02-29', '2025-02-28', [25, 0, 0], '2025-02-28', 0],
  ['February 29 in a leap year', '2000-02-29', '2024-02-28', [23, 11, 30], '2024-02-29', 1],
  ['next year has February 29', '2000-02-29', '2023-03-01', [23, 0, 1], '2024-02-29', 365],
  ['born on the 31st', '2025-01-31', '2025-03-01', [0, 1, 1], '2026-01-31', 336],
  ['US spring clock change', '2000-03-10', '2025-03-08', [24, 11, 26], '2025-03-10', 2],
  ['US fall clock change', '2000-11-03', '2025-11-01', [24, 11, 29], '2025-11-03', 2],
  ['day of birth', '2026-06-15', '2026-06-15', [0, 0, 0], '2026-06-15', 0],
];

for (const [name, birth, target, age, birthday, daysAway] of cases) {
  test(`age calculator: ${name}`, () => {
    const result = ageCalc(new Date(birth), new Date(target));
    assert.deepEqual([result.years, result.months, result.days], age);
    assert.equal(result.nextBirthday.toISOString().slice(0, 10), birthday);
    assert.equal(result.daysToBirthday, daysAway);
    assert.equal(result.totalDays, (Date.parse(target) - Date.parse(birth)) / 86_400_000);
  });
}
