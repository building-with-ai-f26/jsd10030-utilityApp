const bases = {
  bin: { digits: /^[01]+$/, prefix: '0b', radix: 2 },
  oct: { digits: /^[0-7]+$/, prefix: '0o', radix: 8 },
  dec: { digits: /^[0-9]+$/, prefix: '', radix: 10 },
  hex: { digits: /^[0-9a-f]+$/i, prefix: '0x', radix: 16 },
};

export function convertBase(value, fromBase, toBase) {
  const text = value.trim();
  const digits = text.replace(/^[-+]/, '');
  const source = bases[fromBase];
  const target = bases[toBase];
  if (!source || !target || !source.digits.test(digits)) return null;

  const magnitude = BigInt(source.prefix + digits);
  const number = text.startsWith('-') ? -magnitude : magnitude;
  return number.toString(target.radix).toUpperCase();
}
