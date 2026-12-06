// catalog/lib/payoff.js
function e(e, t, n) {
	if (e <= 0) return {
		months: 0,
		interest: 0
	};
	if (n <= e * t) return {
		months: Infinity,
		interest: Infinity
	};
	if (t === 0) return {
		months: Math.ceil(e / n),
		interest: 0
	};
	let r = Math.log1p(t), i = -Math.log1p(-e * t / n) / r, a = Math.round(i), o = Math.max(1, Math.abs(i - a) <= 2 ** -52 * i * 4 ? a : Math.ceil(i)), s = i - (o - 1), c = n * (-Math.expm1(-s * r) / t) * (1 + t);
	return {
		months: o,
		interest: Math.max(0, n * (o - 1) + c - e)
	};
}
function t(t, n, r, i) {
	let a = n / 1200, o = e(t, a, r), s = e(t, a, r + i);
	return {
		monthsWithoutExtra: o.months,
		monthsWithExtra: s.months,
		monthsSaved: Number.isFinite(o.months) ? o.months - s.months : null,
		interestWithoutExtra: o.interest,
		interestWithExtra: s.interest,
		interestSaved: Number.isFinite(o.interest) ? o.interest - s.interest : null
	};
}
var n = 2400;
function r(e, t, n, r) {
	let i = [];
	if (!Number.isSafeInteger(r) || r > 2400) return i;
	for (let a = 1; a <= r; a++) {
		let o = t / 1200 * e, s = a === r ? e : Math.min(e, n - o);
		e -= s, i.push({
			month: a,
			principal: s,
			interest: o,
			balance: e
		});
	}
	return i;
}
var i = 1200;
function a(e, t, n) {
	let r = e.map((e) => ({ ...e })).sort(n), i = [], a = 0, o = 0, s = 0;
	for (; a < 1200 && r.some((e) => e.balance > 0);) {
		a++;
		let e = t;
		for (let t of r) {
			if (t.balance <= 0) continue;
			let n = t.balance * (t.apr / 1200);
			o += n;
			let r = t.balance + n, a = Math.min(t.minPayment, r), c = r - a, l = Math.min(e, c);
			e -= l, s += a + l, t.balance = c - l, t.balance === 0 && i.push(t.name);
		}
	}
	return r.some((e) => e.balance > 0) ? {
		monthsToPayoff: null,
		totalInterest: null,
		totalPaid: null,
		payoffOrder: i
	} : {
		monthsToPayoff: a,
		totalInterest: o,
		totalPaid: s,
		payoffOrder: i
	};
}
function o(e, t = 0) {
	let n = a(e, t, (e, t) => t.apr - e.apr), r = a(e, t, (e, t) => e.balance - t.balance);
	return {
		avalanche: n,
		snowball: r,
		recommended: n.totalInterest !== null && r.totalInterest !== null ? n.totalInterest <= r.totalInterest ? "avalanche" : "snowball" : null
	};
}
export { r as a, n as i, o as n, t as r, i as t };
