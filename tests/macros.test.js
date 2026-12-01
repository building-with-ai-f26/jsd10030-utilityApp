import test from 'node:test';
import assert from 'node:assert/strict';
import { bmrTdee, macros } from '../catalog/lib/macros.js';

const profile = [75, 175, 30, 'male', 'moderate'];
const estimate = (goal, rate = 0.5) => macros(...profile, goal, 'balanced', rate);

test('shared energy estimate retains the existing adult defaults', () => {
  assert.deepEqual(bmrTdee(30, 'male', 75, 175, 'moderate'), { bmr: 1698.75, tdee: 2633.0625 });
  assert.deepEqual(bmrTdee(30, 'female', 75, 175, 'light'), { bmr: 1532.75, tdee: 2107.53125 });
});

test('maintenance requests zero weekly change and uses the maintenance estimate', () => {
  for (const rate of [0, 0.5, 1.5]) {
    const r = estimate('maintain', rate);
    assert.equal(r.weeklyRatePct, 0);
    assert.equal(r.weeklyWeightChangeKg, 0);
    assert.equal(r.dailyCalorieChange, 0);
    assert.equal(r.targetCalories, r.tdee);
    assert.equal(r.floorApplied, false);
  }
});

test('gain and loss have opposite signed deltas when neither minimum binds', () => {
  const loss = estimate('lose');
  const gain = estimate('gain');
  assert.equal(loss.dailyCalorieChange, -412.5);
  assert.equal(gain.dailyCalorieChange, 412.5);
  assert.equal(loss.targetCalories, 2220.5625);
  assert.equal(gain.targetCalories, 3045.5625);
  assert.equal(loss.floorApplied, false);
  assert.equal(gain.floorApplied, false);
});

test('the calorie delta uses the applied target when the relative minimum binds', () => {
  const r = estimate('lose', 1.5);
  assert.equal(r.floorApplied, true);
  assert.equal(r.minimum, r.bmr * 0.9);
  assert.equal(r.targetCalories, 1528.875);
  assert.equal(r.dailyCalorieChange, r.targetCalories - r.tdee);
  assert.equal(r.weeklyWeightChangeKg, 1.125);
  assert.equal(r.weeklyRatePct, 1.5);
});

test('the fixed minimum is identified only if it changes the target', () => {
  const r = macros(50, 160, 50, 'female', 'sedentary', 'lose', 'lowCarb', 1.5);
  assert.equal(r.floorApplied, true);
  assert.equal(r.targetCalories, 1200);
  assert.equal(r.dailyCalorieChange, 1200 - r.tdee);
  const belowFloor = macros(50, 140, 36, 'male', 'sedentary', 'maintain', 'balanced');
  assert.equal(belowFloor.tdee, 1440);
  assert.equal(belowFloor.dailyCalorieChange, 60);
  assert.equal(belowFloor.weeklyRatePct, 0);
  const atFloor = macros(55, 140, 36, 'male', 'sedentary', 'maintain', 'balanced');
  assert.equal(atFloor.targetCalories, 1500);
  assert.equal(atFloor.floorApplied, false);
});

test('all supported splits account for the target energy before rounding to whole grams', () => {
  for (const diet of ['balanced', 'lowCarb', 'lowFat', 'highProtein', 'keto']) {
    const r = macros(...profile, 'gain', diet);
    const energy = r.protein * 4 + r.carbs * 4 + r.fat * 9;
    assert.ok(Math.abs(energy - r.targetCalories) < 1e-9);
  }
});

test('loss and gain respect the existing weekly rate slider limits', () => {
  assert.equal(estimate('lose', 0).weeklyRatePct, 0.1);
  assert.equal(estimate('gain', 5).weeklyRatePct, 1.5);
});

test('incomplete, invalid, underage and nonfinite inputs have no savable estimate', () => {
  for (const [index, value] of [[0, NaN], [0, -1], [0, 0], [1, 0], [1, Infinity], [2, 17], [2, NaN],
    [3, 'other'], [4, 'missing'], [5, 'missing'], [6, 'missing'], [7, NaN], [0, Number.MAX_VALUE]]) {
    const args = [...profile, 'lose', 'balanced', 0.5];
    args[index] = value;
    assert.equal(macros(...args), null);
  }
});
