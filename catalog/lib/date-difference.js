// The catalog supplies date-only inputs as UTC midnight.
export function dateDiff(first, second) {
  const [start, end] = first <= second ? [first, second] : [second, first];
  const milliseconds = end.getTime() - start.getTime();
  const days = Math.floor(milliseconds / 86_400_000);

  const lastDay = new Date(end.getTime());
  lastDay.setUTCMonth(end.getUTCMonth() + 1, 0);
  const anniversaryDay = Math.min(start.getUTCDate(), lastDay.getUTCDate());
  let months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12
    + end.getUTCMonth() - start.getUTCMonth();
  if (end.getUTCDate() < anniversaryDay) months -= 1;

  return { days, weeks: Math.floor(days / 7), months, years: Math.floor(months / 12), milliseconds };
}
