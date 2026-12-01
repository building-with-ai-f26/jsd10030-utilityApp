// catalog/lib/date-difference.js
function e(e, t) {
	let [n, r] = e <= t ? [e, t] : [t, e], i = r.getTime() - n.getTime(), a = Math.floor(i / 864e5), o = new Date(r.getTime());
	o.setUTCMonth(r.getUTCMonth() + 1, 0);
	let s = Math.min(n.getUTCDate(), o.getUTCDate()), c = (r.getUTCFullYear() - n.getUTCFullYear()) * 12 + r.getUTCMonth() - n.getUTCMonth();
	return r.getUTCDate() < s && --c, {
		days: a,
		weeks: Math.floor(a / 7),
		months: c,
		years: Math.floor(c / 12),
		milliseconds: i
	};
}
export { e as t };
