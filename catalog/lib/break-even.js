// Parse the entered decimals before subtracting prices or rounding up units.
// For example, $0.30 minus $0.20 contributes exactly $0.10 per unit.
function decimalAmount(value) {
  if (typeof value !== 'number' && typeof value !== 'string') return null;
  const text = String(value).trim();
  if (text.length > 1024 || !Number.isFinite(Number(text))) return null;
  const match = /^\+?(\d*\.?\d+|\d+\.)(?:e([+-]?\d+))?$/i.exec(text);
  if (!match) return null;
  const [whole, fraction = ''] = match[1].split('.');
  const coefficient = BigInt(whole + fraction);
  if (coefficient === 0n) return { coefficient, exponent: 0 };
  if (Number(text) === 0) return null;
  return { coefficient, exponent: Number(match[2] || 0) - fraction.length };
}

export function breakEven(fixedCost, pricePerUnit, variableCostPerUnit) {
  const amounts = [fixedCost, pricePerUnit, variableCostPerUnit].map(decimalAmount);
  if (amounts.some(amount => amount === null)) return null;
  const exponent = Math.min(...amounts.map(amount => amount.exponent));
  const [fixed, price, variable] = amounts.map(amount =>
    amount.coefficient * 10n ** BigInt(amount.exponent - exponent));
  const margin = price - variable;
  const contribution = Number(`${margin}e${exponent}`);
  if (fixed === 0n) return { units: 0, contribution, revenueAtBreakEven: 0 };
  if (margin <= 0n) return { units: null, contribution, revenueAtBreakEven: null };

  const wholeUnits = (fixed + margin - 1n) / margin;
  const units = Number(wholeUnits);
  const revenueAtBreakEven = Number(`${wholeUnits * price}e${exponent}`);
  if (!Number.isSafeInteger(units) || !Number.isFinite(revenueAtBreakEven)) return null;
  return { units, contribution, revenueAtBreakEven };
}
