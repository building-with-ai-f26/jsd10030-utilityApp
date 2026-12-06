// src/tipping.js
function e(e, t, n) {
	let r = String(e).trim();
	if (!/^\d+(\.\d{1,2})?$/.test(r)) throw Error(`${t}: enter a non-negative number with at most two decimal places (use a decimal point, no commas).`);
	let [i, a = ""] = r.split("."), o = BigInt(i) * 100n + BigInt(a.padEnd(2, "0"));
	if (o > BigInt(n)) throw Error(`${t}: maximum is ${n / 100}.`);
	return Number(o);
}
function t(e, t) {
	let n = BigInt(t.reduce((e, t) => e + t, 0)), r = t.map((t, r) => {
		let i = BigInt(e) * BigInt(t);
		return {
			index: r,
			cents: Number(i / n),
			remainder: i % n
		};
	}), i = e - r.reduce((e, t) => e + t.cents, 0), a = [...r].sort((e, t) => e.remainder === t.remainder ? e.index - t.index : e.remainder > t.remainder ? -1 : 1);
	for (let e = 0; e < i; e += 1) a[e].cents += 1;
	return r.map((e) => e.cents);
}
function n({ subtotal: n, charges: r, tipPercent: i, diners: a, splitMode: o = "equal", personSubtotals: s }) {
	let c = {}, l = {};
	for (let [t, a, o] of [
		[
			"subtotal",
			"Subtotal",
			1e8
		],
		[
			"charges",
			"Tax / service charges",
			1e8
		],
		[
			"tipPercent",
			"Additional tip percentage",
			1e4
		]
	]) try {
		l[t] = e({
			subtotal: n,
			charges: r,
			tipPercent: i
		}[t], a, o);
	} catch (e) {
		c[t] = e.message;
	}
	let u = String(a).trim();
	(!/^\d+$/.test(u) || Number(u) < 1 || Number(u) > 1e3) && (c.diners = "Diners: enter a positive whole number from 1 to 1,000."), ["equal", "by_person"].includes(o) || (c.splitMode = "Choose Equal split or By person.");
	let d;
	if (o === "by_person" && !c.diners) {
		if (!Array.isArray(s) || s.length !== Number(u)) c.personSubtotals = "Enter one subtotal for each diner.";
		else if (d = s.map((t, n) => {
			try {
				return e(t, `Diner ${n + 1} subtotal`, 1e8);
			} catch (e) {
				return c[`person-${n}`] = e.message, 0;
			}
		}), !Object.keys(c).some((e) => e.startsWith("person-"))) {
			let e = d.reduce((e, t) => e + t, 0);
			e === 0 ? c.personSubtotals = "By person requires a positive combined subtotal. Individual diners may have zero." : !c.subtotal && e !== l.subtotal && (c.personSubtotals = "Diner subtotals must add up exactly to the bill subtotal.");
		}
	}
	if (Object.keys(c).length) return { errors: c };
	let f = Number(u), p = Number((BigInt(l.subtotal) * BigInt(l.tipPercent) + 5000n) / 10000n), m = l.subtotal + l.charges + p;
	if (o === "by_person") {
		let e = t(l.charges, d), n = t(p, d), r = d.map((t, r) => ({
			subtotalCents: t,
			chargesCents: e[r],
			tipCents: n[r],
			totalCents: t + e[r] + n[r]
		}));
		return {
			errors: {},
			subtotalCents: l.subtotal,
			chargesCents: l.charges,
			tipCents: p,
			totalCents: m,
			shares: r.map((e) => e.totalCents),
			breakdown: r
		};
	}
	let h = Math.floor(m / f), g = m % f;
	return {
		errors: {},
		subtotalCents: l.subtotal,
		chargesCents: l.charges,
		tipCents: p,
		totalCents: m,
		shares: Array.from({ length: f }, (e, t) => h + +(t < g))
	};
}
export { n as t };
