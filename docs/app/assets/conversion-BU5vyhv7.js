// src/conversion.js
var e = [
	"USD",
	"GBP",
	"EUR",
	"HKD"
], t = "https://jsd10030-utilityapp.onrender.com/api/rates";
function n({ totalCents: t, base: n, target: r }) {
	if (!Number.isSafeInteger(t) || t < 0) throw Error("Calculate a valid bill before converting.");
	if (!e.includes(n) || !e.includes(r)) throw Error("Choose a supported conversion currency.");
	if (n === r) throw Error("Choose a target currency different from the bill currency.");
}
function r(e, t, { inverse: n = !1 } = {}) {
	if (!Number.isSafeInteger(e) || e < 0 || typeof t != "number" || !Number.isFinite(t) || t <= 0) throw Error("The provider returned an invalid exchange rate.");
	let [r, i = "0"] = String(t).toLowerCase().split("e"), [a, o = ""] = r.split("."), s = BigInt(a + o), c = o.length - Number(i), l = s * (c < 0 ? 10n ** BigInt(-c) : 1n), u = c > 0 ? 10n ** BigInt(c) : 1n, d = n ? u : l, f = n ? l : u, p = (BigInt(e) * d * 2n + f) / (f * 2n);
	if (p > BigInt(2 ** 53 - 1)) throw Error("Converted estimate is too large to display safely.");
	return Number(p);
}
var i = class extends Error {};
async function a(e, t = {}) {
	n(e);
	try {
		return await o(e, t);
	} catch (n) {
		if (!(n instanceof i) || t.signal?.aborted) throw n;
		return t.onRetry?.(), o(e, t);
	}
}
async function o(e, { fetchImpl: n = globalThis.fetch, signal: a, timeoutMs: o = 15e3, now: s = () => new Date() } = {}) {
	let c = e.base === "HKD", l = c ? e.target : e.base, u = c ? e.base : e.target;
	if (a?.aborted) throw new DOMException("Conversion cancelled.", "AbortError");
	let d = new AbortController(), f = () => d.abort(new DOMException("Conversion cancelled.", "AbortError"));
	a?.addEventListener("abort", f, { once: !0 });
	let p, m = new Promise((e, t) => {
		p = t;
	});
	d.signal.addEventListener("abort", () => p(d.signal.reason), { once: !0 });
	let h = setTimeout(() => d.abort(new i("Rate request timed out. Try again.")), o);
	try {
		let a = (async () => {
			let a;
			try {
				a = await n(`${t}?base=${l}&target=${u}`, {
					signal: d.signal,
					credentials: "omit"
				});
			} catch {
				throw d.signal.aborted ? d.signal.reason : new i("Could not reach the exchange-rate service. Check your connection and try again.");
			}
			if (!a.ok) throw [404, 422].includes(a.status) ? Error("A reference rate is unavailable for this currency pair.") : a.status === 429 ? Error("The exchange-rate service is busy. Please try again later.") : new ([
				502,
				503,
				504
			].includes(a.status) ? i : Error)("The exchange-rate service could not complete the request. Try again later.");
			let o;
			try {
				o = await a.json();
			} catch {
				throw Error("The exchange-rate service returned unreadable data.");
			}
			if (!o || o.base !== l || o.quote !== u || typeof o.date != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(o.date)) throw Error("The exchange-rate service returned incomplete or mismatched data.");
			let f = new Date(`${o.date}T00:00:00Z`);
			if (!Number.isFinite(f.getTime()) || f.toISOString().slice(0, 10) !== o.date || o.date > s().toISOString().slice(0, 10)) throw Error("The exchange-rate service returned an invalid rate date.");
			let p = r(e.totalCents, o.rate, { inverse: c }), m = c ? 1 / o.rate : o.rate;
			if (!Number.isFinite(m)) throw Error("The provider returned an invalid exchange rate.");
			return {
				...e,
				rate: m,
				rateDate: o.date,
				convertedCents: p
			};
		})();
		return await Promise.race([a, m]);
	} finally {
		clearTimeout(h), a?.removeEventListener("abort", f);
	}
}
function s(e = a) {
	let t = 0, n;
	function r() {
		t += 1, n?.abort();
	}
	return {
		reset: r,
		async load(i, a) {
			r();
			let o = t;
			n = new AbortController();
			try {
				let r = await e(i, {
					signal: n.signal,
					onRetry: a
				});
				return o === t ? r : null;
			} catch (e) {
				if (o !== t) return null;
				throw e;
			}
		}
	};
}
export { r as n, s as r, e as t };
