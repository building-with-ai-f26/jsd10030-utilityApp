// catalog/lib/macros.js
var e = {
	sedentary: 1.2,
	light: 1.375,
	moderate: 1.55,
	active: 1.725,
	veryActive: 1.9
};
function t(t, n, r, i, a) {
	let o = 10 * r + 6.25 * i - 5 * t + (n === "male" ? 5 : -161);
	return {
		bmr: o,
		tdee: o * e[a]
	};
}
var n = {
	balanced: {
		protein: 30,
		carbs: 40,
		fat: 30
	},
	lowCarb: {
		protein: 40,
		carbs: 20,
		fat: 40
	},
	highProtein: {
		protein: 40,
		carbs: 40,
		fat: 20
	},
	lowFat: {
		protein: 30,
		carbs: 50,
		fat: 20
	},
	keto: {
		protein: 25,
		carbs: 5,
		fat: 70
	}
};
function r(r, i, a, o, s, c, l, u = .5) {
	if (![
		r,
		i,
		a
	].every(Number.isFinite) || r <= 0 || i <= 0 || a < 18 || !["male", "female"].includes(o) || !Object.hasOwn(e, s) || ![
		"lose",
		"maintain",
		"gain"
	].includes(c) || !Object.hasOwn(n, l) || c !== "maintain" && !Number.isFinite(u)) return null;
	let { bmr: d, tdee: f } = t(a, o, r, i, s);
	if (d <= 0 || !Number.isFinite(f)) return null;
	let p = c === "maintain" ? 0 : Math.min(1.5, Math.max(.1, u)), m = p / 100 * r, h = f + m * 1100 * (c === "lose" ? -1 : 1), g = Math.max(o === "female" ? 1200 : 1500, d * .9), _ = Math.max(h, g);
	if (!Number.isFinite(h) || !Number.isFinite(_)) return null;
	let v = n[l];
	return {
		bmr: d,
		tdee: f,
		targetCalories: _,
		split: v,
		weeklyRatePct: p,
		weeklyWeightChangeKg: m,
		minimum: g,
		floorApplied: h < g,
		dailyCalorieChange: _ - f,
		protein: _ * (v.protein / 100) / 4,
		carbs: _ * (v.carbs / 100) / 4,
		fat: _ * (v.fat / 100) / 9
	};
}
export { t as n, r, e as t };
