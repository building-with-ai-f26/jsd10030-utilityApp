import { t as e } from "./tipping-CwIrm7V7.js";
// catalog/lib/accuracy.js
function t(t, n, r) {
	let i = e({
		subtotal: String(t),
		charges: "0",
		tipPercent: String(n),
		diners: String(r)
	});
	return Object.keys(i.errors).length ? null : {
		tipAmt: i.tipCents / 100,
		total: i.totalCents / 100,
		shares: i.shares.map((e) => e / 100)
	};
}
function n(e, t, n = 0) {
	function r(e) {
		let t = /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i.exec(e.trim());
		if (!t) return null;
		let n = Number(t[1]), r = Number(t[2]);
		return r > 59 || (t[3] ? n < 1 || n > 12 : n > 23) ? null : (t[3] && (n = n % 12 + (t[3].toUpperCase() === "PM" ? 12 : 0)), n * 60 + r);
	}
	let i = r(e), a = r(t);
	if (i === null || a === null || !Number.isSafeInteger(n) || n < 0) return null;
	let o = (a - i + 1440) % 1440;
	if (n > o) return null;
	let s = o - n;
	return {
		minutes: s,
		hours: s / 60,
		formatted: `${Math.floor(s / 60)}h ${s % 60}m`
	};
}
function r(e, t) {
	let n = e - t;
	return {
		profit: n,
		margin: e === 0 ? null : n / e * 100,
		markup: t === 0 ? null : n / t * 100
	};
}
function i(e, t, n) {
	return ![
		e,
		t,
		n
	].every(Number.isFinite) || e <= 0 || t < 0 || n <= 0 ? null : ((t / e) ** (1 / n) - 1) * 100;
}
function a({ monthlySavings: e, lifetimeSavings: t, breakEvenMonths: n }) {
	return e < 0 && t > 0 ? "Higher monthly payment, lower lifetime cost. Check that the new payment fits your budget." : e >= 0 && t < 0 ? "Lower monthly payment, higher lifetime cost. Compare both before choosing." : e > 0 && Number.isFinite(n) ? `Closing costs recovered in ${n.toFixed(1)} months of payment savings.` : "Compare monthly payment and lifetime cost; payment savings do not establish suitability.";
}
function o(e) {
	return String(e).trim() !== "" && Number.isFinite(Number(e)) && Number(e) > 0;
}
function s(e, t, n, r) {
	let i = e - t, a = i - n, o = a > 0 ? a * r / 100 : 0, s = a - o;
	return {
		grossProfit: i,
		operatingProfit: a,
		tax: o,
		net: s,
		grossMargin: e === 0 ? null : i / e * 100,
		netMargin: e === 0 ? null : s / e * 100
	};
}
export { t as a, a as i, s as n, o, r, n as s, i as t };
