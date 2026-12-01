import { dateDiff } from './date-difference.js';

// If the birth day is missing in the target month, use its last day.
function anniversaryAfterMonths(birth, months) {
  const anniversary = new Date(birth.getTime());
  anniversary.setUTCMonth(birth.getUTCMonth() + months);
  if (anniversary.getUTCDate() !== birth.getUTCDate()) anniversary.setUTCDate(0);
  return anniversary;
}

// Both inputs are validated date-only values at UTC midnight.
export function ageCalc(birth, target) {
  const period = dateDiff(birth, target);
  const lastAnniversary = anniversaryAfterMonths(birth, period.months);
  const months = period.months % 12;
  const days = (target.getTime() - lastAnniversary.getTime()) / 86_400_000;
  const nextBirthday = months === 0 && days === 0
    ? lastAnniversary
    : anniversaryAfterMonths(birth, (period.years + 1) * 12);
  return {
    years: period.years,
    months,
    days,
    totalDays: period.days,
    nextBirthday,
    daysToBirthday: (nextBirthday.getTime() - target.getTime()) / 86_400_000,
  };
}
