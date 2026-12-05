export const conversionCurrencies = ['USD', 'GBP', 'EUR', 'HKD'];
export const RATE_API = `${import.meta.env?.VITE_API_ORIGIN || ''}/api/rates`;

function validateRequest({ totalCents, base, target }) {
  if (!Number.isSafeInteger(totalCents) || totalCents < 0) throw new Error('Calculate a valid bill before converting.');
  if (!conversionCurrencies.includes(base) || !conversionCurrencies.includes(target)) {
    throw new Error('Choose a supported conversion currency.');
  }
  if (base === target) throw new Error('Choose a target currency different from the bill currency.');
}

// All offered currencies have two decimal places. Apply the provider's numeric
// rate as a decimal ratio, then round once to cents (half up).
export function convertCents(totalCents, rate, { inverse = false } = {}) {
  if (!Number.isSafeInteger(totalCents) || totalCents < 0 || typeof rate !== 'number' || !Number.isFinite(rate) || rate <= 0) {
    throw new Error('The provider returned an invalid exchange rate.');
  }
  const [decimal, exponent = '0'] = String(rate).toLowerCase().split('e');
  const [whole, fraction = ''] = decimal.split('.');
  const digits = BigInt(whole + fraction);
  const scale = fraction.length - Number(exponent);
  const numerator = digits * (scale < 0 ? 10n ** BigInt(-scale) : 1n);
  const denominator = scale > 0 ? 10n ** BigInt(scale) : 1n;
  const multiplier = inverse ? denominator : numerator;
  const divisor = inverse ? numerator : denominator;
  const product = BigInt(totalCents) * multiplier;
  const converted = (product * 2n + divisor) / (divisor * 2n);
  if (converted > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error('Converted estimate is too large to display safely.');
  return Number(converted);
}

class TemporaryRateError extends Error {}

export async function fetchConversion(request, options = {}) {
  validateRequest(request);
  try {
    return await fetchQuote(request, options);
  } catch (error) {
    if (!(error instanceof TemporaryRateError) || options.signal?.aborted) throw error;
    options.onRetry?.();
    return fetchQuote(request, options);
  }
}

async function fetchQuote(request, {
  fetchImpl = globalThis.fetch, signal, timeoutMs = 15000, now = () => new Date(),
} = {}) {
  // The deployed backend quotes HKD as a target. Divide by that published
  // rate for HKD bills, retaining the exact decimal ratio until rounding.
  const inverse = request.base === 'HKD';
  const quoteBase = inverse ? request.target : request.base;
  const quoteTarget = inverse ? request.base : request.target;
  if (signal?.aborted) throw new DOMException('Conversion cancelled.', 'AbortError');
  const controller = new AbortController();
  const cancel = () => controller.abort(new DOMException('Conversion cancelled.', 'AbortError'));
  signal?.addEventListener('abort', cancel, { once: true });
  let rejectAbort;
  const interrupted = new Promise((_, reject) => { rejectAbort = reject; });
  controller.signal.addEventListener('abort', () => rejectAbort(controller.signal.reason), { once: true });
  const timer = setTimeout(() => controller.abort(new TemporaryRateError('Rate request timed out. Try again.')), timeoutMs);
  try {
    const task = (async () => {
      let response;
      try {
        response = await fetchImpl(`${RATE_API}?base=${quoteBase}&target=${quoteTarget}`, {
          signal: controller.signal, credentials: 'omit',
        });
      } catch (error) {
        if (controller.signal.aborted) throw controller.signal.reason;
        throw new TemporaryRateError('Could not reach the exchange-rate service. Check your connection and try again.');
      }
      if (!response.ok) {
        if ([404, 422].includes(response.status)) throw new Error('A reference rate is unavailable for this currency pair.');
        if (response.status === 429) throw new Error('The exchange-rate service is busy. Please try again later.');
        const ErrorType = [502, 503, 504].includes(response.status) ? TemporaryRateError : Error;
        throw new ErrorType('The exchange-rate service could not complete the request. Try again later.');
      }
      let data;
      try { data = await response.json(); }
      catch { throw new Error('The exchange-rate service returned unreadable data.'); }
      if (!data || data.base !== quoteBase || data.quote !== quoteTarget ||
          typeof data.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
        throw new Error('The exchange-rate service returned incomplete or mismatched data.');
      }
      const date = new Date(`${data.date}T00:00:00Z`);
      if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== data.date || data.date > now().toISOString().slice(0, 10)) {
        throw new Error('The exchange-rate service returned an invalid rate date.');
      }
      const convertedCents = convertCents(request.totalCents, data.rate, { inverse });
      const rate = inverse ? 1 / data.rate : data.rate;
      if (!Number.isFinite(rate)) throw new Error('The provider returned an invalid exchange rate.');
      return { ...request, rate, rateDate: data.date, convertedCents };
    })();
    return await Promise.race([task, interrupted]);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', cancel);
  }
}

// Resetting inputs invalidates even a request whose fetch ignores cancellation.
export function createConversionLoader(convert = fetchConversion) {
  let revision = 0;
  let controller;
  function reset() { revision += 1; controller?.abort(); }
  return {
    reset,
    async load(request, onRetry) {
      reset();
      const current = revision;
      controller = new AbortController();
      try {
        const result = await convert(request, { signal: controller.signal, onRetry });
        return current === revision ? result : null;
      } catch (error) {
        if (current !== revision) return null;
        throw error;
      }
    },
  };
}
