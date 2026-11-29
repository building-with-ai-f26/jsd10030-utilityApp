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
async function i(e, { fetchImpl: i = globalThis.fetch, signal: a, timeoutMs: o = 1e4, now: s = () => new Date() } = {}) {
	n(e);
	let c = e.base === "HKD", l = c ? e.target : e.base, u = c ? e.base : e.target;
	if (a?.aborted) throw new DOMException("Conversion cancelled.", "AbortError");
	let d = new AbortController(), f = () => d.abort(new DOMException("Conversion cancelled.", "AbortError"));
	a?.addEventListener("abort", f, { once: !0 });
	let p, m = new Promise((e, t) => {
		p = t;
	});
	d.signal.addEventListener("abort", () => p(d.signal.reason), { once: !0 });
	let h = setTimeout(() => d.abort(Error("Rate request timed out. Try again.")), o);
	try {
		let n = (async () => {
			let n;
			try {
				n = await i(`${t}?base=${l}&target=${u}`, {
					signal: d.signal,
					credentials: "omit"
				});
			} catch {
				throw d.signal.aborted ? d.signal.reason : Error("Could not reach the exchange-rate service. Check your connection and try again.");
			}
			if (!n.ok) throw [404, 422].includes(n.status) ? Error("A reference rate is unavailable for this currency pair.") : n.status === 429 ? Error("The exchange-rate service is busy. Please try again later.") : Error("The exchange-rate service could not complete the request. Try again later.");
			let a;
			try {
				a = await n.json();
			} catch {
				throw Error("The exchange-rate service returned unreadable data.");
			}
			if (!a || a.base !== l || a.quote !== u || typeof a.date != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(a.date)) throw Error("The exchange-rate service returned incomplete or mismatched data.");
			let o = new Date(`${a.date}T00:00:00Z`);
			if (!Number.isFinite(o.getTime()) || o.toISOString().slice(0, 10) !== a.date || a.date > s().toISOString().slice(0, 10)) throw Error("The exchange-rate service returned an invalid rate date.");
			let f = r(e.totalCents, a.rate, { inverse: c }), p = c ? 1 / a.rate : a.rate;
			if (!Number.isFinite(p)) throw Error("The provider returned an invalid exchange rate.");
			return {
				...e,
				rate: p,
				rateDate: a.date,
				convertedCents: f
			};
		})();
		return await Promise.race([n, m]);
	} finally {
		clearTimeout(h), a?.removeEventListener("abort", f);
	}
}
function a(e = i) {
	let t = 0, n;
	function r() {
		t += 1, n?.abort();
	}
	return {
		reset: r,
		async load(i) {
			r();
			let a = t;
			n = new AbortController();
			try {
				let r = await e(i, { signal: n.signal });
				return a === t ? r : null;
			} catch (e) {
				if (a !== t) return null;
				throw e;
			}
		}
	};
}
export { a as n, e as t };
