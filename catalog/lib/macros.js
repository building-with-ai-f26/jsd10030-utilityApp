export const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, veryActive: 1.9,
};

export function bmrTdee(age, sex, weightKg, heightCm, activity) {
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === 'male' ? 5 : -161);
  return { bmr, tdee: bmr * ACTIVITY_MULTIPLIERS[activity] };
}

const splits = {
  balanced: { protein: 30, carbs: 40, fat: 30 },
  lowCarb: { protein: 40, carbs: 20, fat: 40 },
  highProtein: { protein: 40, carbs: 40, fat: 20 },
  lowFat: { protein: 30, carbs: 50, fat: 20 },
  keto: { protein: 25, carbs: 5, fat: 70 },
};

export function macros(weightKg, heightCm, age, sex, activity, goal, diet, weeklyRatePct = 0.5) {
  if (![weightKg, heightCm, age].every(Number.isFinite) || weightKg <= 0 || heightCm <= 0
      || age < 18 || !['male', 'female'].includes(sex) || !Object.hasOwn(ACTIVITY_MULTIPLIERS, activity)
      || !['lose', 'maintain', 'gain'].includes(goal) || !Object.hasOwn(splits, diet)
      || (goal !== 'maintain' && !Number.isFinite(weeklyRatePct))) return null;

  const { bmr, tdee } = bmrTdee(age, sex, weightKg, heightCm, activity);
  if (bmr <= 0 || !Number.isFinite(tdee)) return null;
  const rate = goal === 'maintain' ? 0 : Math.min(1.5, Math.max(0.1, weeklyRatePct));
  const weeklyWeightChangeKg = weightKg * (rate / 100);
  const requestedDelta = weeklyWeightChangeKg * (7700 / 7) * (goal === 'lose' ? -1 : 1);
  const requestedTarget = tdee + requestedDelta;
  const minimum = Math.max(sex === 'female' ? 1200 : 1500, bmr * 0.9);
  const targetCalories = Math.max(requestedTarget, minimum);
  if (!Number.isFinite(requestedTarget) || !Number.isFinite(targetCalories)) return null;

  const split = splits[diet];
  return {
    bmr, tdee, targetCalories, split, weeklyRatePct: rate, weeklyWeightChangeKg,
    minimum, floorApplied: requestedTarget < minimum,
    dailyCalorieChange: targetCalories - tdee,
    protein: targetCalories * (split.protein / 100) / 4,
    carbs: targetCalories * (split.carbs / 100) / 4,
    fat: targetCalories * (split.fat / 100) / 9,
  };
}
