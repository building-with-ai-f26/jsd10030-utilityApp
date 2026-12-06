// catalog/lib/property-roi.js
function e(e, t) {
	return e === 0 ? t : -Math.expm1(-t * Math.log1p(e)) / e;
}
function t(e) {
	let t = e * 12, n = Math.round(t);
	return !Number.isSafeInteger(n) || Math.abs(t - n) > 1e-8 ? NaN : n;
}
function n(n, r, i, a, o, s, c, l = 30) {
	if (![
		n,
		r,
		a,
		o,
		s,
		c
	].every(Number.isFinite) || n <= 0 || r < 0 || r > 100 || a < 0 || o < 0 || s < -100 || c <= 0) return null;
	let u = t(c);
	if (!(u >= 1)) return null;
	let d = r / 100 * n, f = n - d, p = 0, m = 0, h = 0, g = 0;
	if (f > 0) {
		let n = t(l);
		if (!Number.isFinite(i) || i < 0 || !(n >= 1)) return null;
		let r = i / 1200;
		p = f / e(r, n);
		let a = Math.min(u, n);
		g = p * a, m = p * Math.min(12, n);
		let o = n - a;
		h = Math.min(f, p * e(r, o));
	}
	let _ = a * 12 - o, v = _ - m, y = _ / n * 100, b = n * (1 + s / 100) ** (u / 12), x = u / 12 * _ - g, S = b - h, C = S + x, w = C - d, T = d > 0 ? v / d * 100 : null, E = d > 0 ? w / d * 100 : null, D = d > 0 && C >= 0 ? ((C / d) ** (12 / u) - 1) * 100 : null, O = {
		downPayment: d,
		loan: f,
		monthlyMortgage: p,
		annualDebtService: m,
		noi: _,
		capRate: y,
		annualCashFlow: v,
		cashOnCash: T,
		homeValueAtSale: b,
		remainingBalance: h,
		netProceeds: S,
		totalCashFlow: x,
		totalReturn: w,
		totalRoi: E,
		annualizedRoi: D
	};
	return Object.values(O).every((e) => e === null || Number.isFinite(e)) ? O : null;
}
function r(e, t, n) {
	let r = Math.floor(n), i = Math.log1p(t / 100), a = t === 0 ? r : r === 0 ? 0 : Math.expm1(r * i) / (t / 100), o = r === 0 ? 1 : (1 + t / 100) ** r;
	return e * (a + (n - r) * o);
}
function i(n, i, a, o, s, c, l, u, d, f, p) {
	let m = n * i / 100, h = n - m, g = t(o), _ = t(p);
	if (![
		n,
		i,
		a,
		s,
		c,
		l,
		u,
		d,
		f
	].every(Number.isFinite) || n <= 0 || i < 0 || i > 100 || a < 0 || !(_ > 0) || h > 0 && !(g > 0) || f < -100 || u < -100) return null;
	let v = a / 1200, y = h > 0 ? h / e(v, g) : 0, b = h > 0 ? Math.min(_, g) : 0, x = h > 0 ? y * e(v, g - b) : 0, S = n * (s + l) / 100, C = m + y * b + c * p + r(S, u, p), w = r(d * 12, f, p), T = n * (1 + u / 100) ** p, E = T - x, D = C - E, O = w - D;
	return [
		C,
		w,
		D,
		O
	].every(Number.isFinite) ? {
		downPayment: m,
		loan: h,
		monthlyMortgage: y,
		homeValueAtSale: T,
		remainingBalance: x,
		netProceeds: E,
		totalBuyCost: C,
		totalRentCost: w,
		netBuyCost: D,
		savings: O,
		recommendation: O > 0 ? "buy" : "rent"
	} : null;
}
export { i as n, n as t };
