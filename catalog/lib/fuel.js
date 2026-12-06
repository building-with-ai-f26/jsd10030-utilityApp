export function fuelCost(distance, efficiency, fuelPrice, mode) {
  if (![distance, efficiency, fuelPrice].every(Number.isFinite)
      || distance < 0 || efficiency <= 0 || fuelPrice < 0
      || !['lp100km', 'kmpl', 'mpg'].includes(mode)) return null;
  const fuelUsed = mode === 'lp100km' ? distance * efficiency / 100 : distance / efficiency;
  const cost = fuelUsed * fuelPrice;
  return Number.isFinite(fuelUsed) && Number.isFinite(cost) ? { fuelUsed, cost } : null;
}
