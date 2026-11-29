// catalog/lib/extra.ts
var e = {
	sedentary: 1.2,
	light: 1.375,
	moderate: 1.55,
	active: 1.725,
	veryActive: 1.9
};
function t(e, t, n, r, i, a) {
	let o = Math.max(0, t - e), s = i / 100, c = o * 12, l = s / 12, u = n * (1 + s) ** +o, d = l === 0 ? r * c : r * (((1 + l) ** +c - 1) / l), f = u + d, p = a / 100 * f;
	return {
		years: o,
		corpus: f,
		fvSavings: u,
		fvAnnuity: d,
		annualWithdrawal: p,
		monthlyWithdrawal: p / 12,
		yearsOfWithdrawal: a > 0 ? f / p : Infinity
	};
}
function n(e, t, n, r, i, a, o) {
	let s = Math.max(0, e - t), c = e > 0 ? s / e : 0, l = Math.max(1, r * 12), u = n / 12 / 100, d = u === 0 ? s / l : s * u * (1 + u) ** +l / ((1 + u) ** +l - 1), f = e * i / 100 / 12, p = a / 12, m = c > .8 ? s * o / 100 / 12 : 0, h = d + f + p + m;
	return {
		loan: s,
		ltv: c,
		principalAndInterest: d,
		monthlyTax: f,
		monthlyInsurance: p,
		monthlyPmi: m,
		totalMonthly: h,
		totalPaid: h * l,
		totalInterest: d * l - s
	};
}
function r(e, t, n, r, i) {
	let a = Math.max(0, e - t - n), o = Math.max(1, i), s = r / 12 / 100, c = s === 0 ? a / o : a * s * (1 + s) ** +o / ((1 + s) ** +o - 1), l = c * o;
	return {
		principal: a,
		monthly: c,
		totalPaid: l,
		totalInterest: l - a
	};
}
function i(e, t, n, r, i, a) {
	let o = t / 12 / 100, s = r / 12 / 100, c = Math.max(1, n), l = Math.max(1, i), u = o === 0 ? e / c : e * o * (1 + o) ** +c / ((1 + o) ** +c - 1), d = s === 0 ? e / l : e * s * (1 + s) ** +l / ((1 + s) ** +l - 1), f = u - d, p = u * c - e, m = d * l - e, h = p - m - a, g = f > 0 ? a / f : Infinity;
	return {
		oldMonthly: u,
		newMonthly: d,
		monthlySavings: f,
		oldTotalInterest: p,
		newTotalInterest: m,
		lifetimeSavings: h,
		breakEvenMonths: g,
		worthIt: f > 0 && g < c
	};
}
function a(e, t, n) {
	return {
		totalRoi: e > 0 ? (t - e) / e * 100 : 0,
		cagr: e > 0 && n > 0 ? ((t / e) ** (1 / n) - 1) * 100 : 0,
		gain: t - e
	};
}
function o(e, t) {
	return ((1 + e / 100 / t) ** t - 1) * 100;
}
function s(e, t, n) {
	let r = t / 100, i = e * (1 + r) ** +n, a = e / (1 + r) ** +n;
	return {
		futureValue: i,
		realValue: a,
		purchasingPowerLost: e - a
	};
}
function c(e, t, n) {
	return e / (1 + t / 100) ** n;
}
function l(e, t, n) {
	return e * (1 + t / 100) ** n;
}
function u(e, t, n, r) {
	let i = t / 12 / 100;
	function a(t) {
		let n = e, r = 0, a = 0;
		for (; n > 0 && r < 1200;) {
			let e = n * i, o = t - e;
			if (o <= 0) return {
				months: Infinity,
				totalInterest: Infinity
			};
			o > n && (o = n), n -= o, a += e, r++;
		}
		return {
			months: r,
			totalInterest: a
		};
	}
	let o = a(n), s = a(n + r);
	return {
		monthsWithoutExtra: o.months,
		monthsWithExtra: s.months,
		monthsSaved: o.months - s.months,
		interestWithoutExtra: o.totalInterest,
		interestWithExtra: s.totalInterest,
		interestSaved: o.totalInterest - s.totalInterest
	};
}
function d(e, t) {
	let n = 0, r = 0, i = 0;
	for (let a of t) {
		if (e <= r) break;
		let t = isFinite(a.upTo) ? a.upTo : Infinity, o = Math.min(e, t) - r;
		if (o > 0 && (n += o * a.rate / 100, i = a.rate), r = t, e <= t) break;
	}
	let a = e > 0 ? n / e * 100 : 0;
	return {
		tax: n,
		effectiveRate: a,
		marginalRate: i
	};
}
function f(e, t, n) {
	let r;
	if (n) {
		let n = t / 100;
		r = n > 0 ? e / (n * n) : 0;
	} else r = t > 0 ? 703 * e / (t * t) : 0;
	let i;
	return i = r < 18.5 ? "Underweight" : r < 25 ? "Normal" : r < 30 ? "Overweight" : "Obese", {
		value: r,
		category: i
	};
}
function p(t, n, r, i, a) {
	let o = n === "male" ? 10 * r + 6.25 * i - 5 * t + 5 : 10 * r + 6.25 * i - 5 * t - 161;
	return {
		bmr: o,
		tdee: o * e[a]
	};
}
function m(e, t) {
	let n = t.getFullYear() - e.getFullYear(), r = t.getMonth() - e.getMonth(), i = t.getDate() - e.getDate();
	if (i < 0) {
		r--;
		let e = new Date(t.getFullYear(), t.getMonth(), 0);
		i += e.getDate();
	}
	r < 0 && (n--, r += 12);
	let a = Math.floor((t.getTime() - e.getTime()) / 864e5);
	return {
		years: n,
		months: r,
		days: i,
		totalDays: a
	};
}
function h(e, t) {
	let n = Math.abs(t.getTime() - e.getTime()), r = Math.floor(n / 864e5);
	return {
		days: r,
		weeks: Math.floor(r / 7),
		months: Math.floor(r / 30.4375),
		years: Math.floor(r / 365.25),
		milliseconds: n
	};
}
function g(e, t, n, r) {
	let i = 0;
	i = r === "lp100km" ? e / 100 * t : t > 0 ? e / t : 0;
	let a = i * n;
	return {
		fuelUsed: i,
		cost: a
	};
}
function _(e, t = 40) {
	return {
		annual: e,
		monthly: e / 12,
		semimonthly: e / 24,
		biweekly: e / 26,
		weekly: e / 52,
		daily: e / 260,
		hourly: e / (52 * Math.max(1, t))
	};
}
function v(e) {
	let t = Math.max(0, e.grossAnnual), n = e.payFrequency ?? "biweekly", r = n === "monthly" ? 12 : n === "semimonthly" ? 24 : n === "biweekly" ? 26 : 52, i = e.preTaxDeductions ?? 0, a = e.rothDeductions ?? 0, o = e.postTaxDeductions ?? 0, s = (e.socialSecurityRate ?? 6.2) / 100, c = (e.medicareRate ?? 1.45) / 100, l = Math.min(t, 168600) * s, u = t * c, f = Math.max(0, t - i), p = e.federalSlabs && e.federalSlabs.length > 0 ? d(f, e.federalSlabs) : {
		tax: 0,
		marginalRate: 0
	}, m = p.tax, h = f * (e.stateRate ?? 0) / 100, g = t - i - l - u - m - h - a - o, _ = m + h + l + u;
	return {
		grossAnnual: t,
		grossPerPay: t / r,
		preTaxDeductions: i,
		socialSecurity: l,
		medicare: u,
		taxableIncome: f,
		federalTax: m,
		stateTax: h,
		postTaxDeductions: o,
		rothDeductions: a,
		netAnnual: g,
		netPerPay: g / r,
		effectiveTaxRate: t > 0 ? _ / t * 100 : 0,
		marginalRate: p.marginalRate
	};
}
function y(e, t, n = 0) {
	function r(e) {
		let t = e.trim().toUpperCase(), n = 0, r = t;
		t.endsWith("AM") ? (n = 0, r = t.slice(0, -2).trim()) : t.endsWith("PM") && (n = 12, r = t.slice(0, -2).trim());
		let [i, a] = r.split(":").map((e) => parseInt(e, 10)), o = (i || 0) + n;
		return n === 12 && o === 24 && (o = 12), n === 0 && o === 12 && (o = 0), o * 60 + (a || 0);
	}
	let i = r(e), a = r(t);
	a < i && (a += 1440);
	let o = Math.max(0, a - i - n);
	return {
		hours: o / 60,
		minutes: o,
		formatted: `${Math.floor(o / 60)}h ${o % 60}m`
	};
}
function b(e, t) {
	let n = e * t / 100;
	return {
		earned: n,
		netCost: e - n
	};
}
function x(e, t) {
	let n = e * (1 + t / 100);
	return {
		sellingPrice: n,
		margin: n > 0 ? (n - e) / n * 100 : 0
	};
}
function S(e, t) {
	return {
		margin: e > 0 ? (e - t) / e * 100 : 0,
		markup: t > 0 ? (e - t) / t * 100 : 0
	};
}
function C(e, t, n) {
	let r = t - n, i = r > 0 ? e / r : Infinity;
	return {
		units: Math.ceil(i),
		contribution: r,
		revenueAtBreakEven: i * t
	};
}
function w(e, t, n, r) {
	let i = e - t, a = i - n, o = a > 0 ? a * r / 100 : 0, s = a - o;
	return {
		grossProfit: i,
		operatingProfit: a,
		tax: o,
		net: s,
		grossMargin: e > 0 ? i / e * 100 : 0,
		netMargin: e > 0 ? s / e * 100 : 0
	};
}
var T = {
	Length: {
		name: "Length",
		base: "m",
		units: {
			m: {
				name: "Meter",
				symbol: "m",
				toBase: (e) => e,
				fromBase: (e) => e
			},
			km: {
				name: "Kilometer",
				symbol: "km",
				toBase: (e) => e * 1e3,
				fromBase: (e) => e / 1e3
			},
			cm: {
				name: "Centimeter",
				symbol: "cm",
				toBase: (e) => e / 100,
				fromBase: (e) => e * 100
			},
			mm: {
				name: "Millimeter",
				symbol: "mm",
				toBase: (e) => e / 1e3,
				fromBase: (e) => e * 1e3
			},
			mi: {
				name: "Mile",
				symbol: "mi",
				toBase: (e) => e * 1609.344,
				fromBase: (e) => e / 1609.344
			},
			yd: {
				name: "Yard",
				symbol: "yd",
				toBase: (e) => e * .9144,
				fromBase: (e) => e / .9144
			},
			ft: {
				name: "Foot",
				symbol: "ft",
				toBase: (e) => e * .3048,
				fromBase: (e) => e / .3048
			},
			in: {
				name: "Inch",
				symbol: "in",
				toBase: (e) => e * .0254,
				fromBase: (e) => e / .0254
			}
		}
	},
	Weight: {
		name: "Weight",
		base: "kg",
		units: {
			kg: {
				name: "Kilogram",
				symbol: "kg",
				toBase: (e) => e,
				fromBase: (e) => e
			},
			g: {
				name: "Gram",
				symbol: "g",
				toBase: (e) => e / 1e3,
				fromBase: (e) => e * 1e3
			},
			mg: {
				name: "Milligram",
				symbol: "mg",
				toBase: (e) => e / 1e6,
				fromBase: (e) => e * 1e6
			},
			lb: {
				name: "Pound",
				symbol: "lb",
				toBase: (e) => e * .45359237,
				fromBase: (e) => e / .45359237
			},
			oz: {
				name: "Ounce",
				symbol: "oz",
				toBase: (e) => e * .028349523,
				fromBase: (e) => e / .028349523
			},
			t: {
				name: "Metric Ton",
				symbol: "t",
				toBase: (e) => e * 1e3,
				fromBase: (e) => e / 1e3
			}
		}
	},
	Temperature: {
		name: "Temperature",
		base: "C",
		units: {
			C: {
				name: "Celsius",
				symbol: "°C",
				toBase: (e) => e,
				fromBase: (e) => e
			},
			F: {
				name: "Fahrenheit",
				symbol: "°F",
				toBase: (e) => (e - 32) * (5 / 9),
				fromBase: (e) => 9 / 5 * e + 32
			},
			K: {
				name: "Kelvin",
				symbol: "K",
				toBase: (e) => e - 273.15,
				fromBase: (e) => e + 273.15
			}
		}
	},
	Area: {
		name: "Area",
		base: "m2",
		units: {
			m2: {
				name: "Square Meter",
				symbol: "m²",
				toBase: (e) => e,
				fromBase: (e) => e
			},
			km2: {
				name: "Square Kilometer",
				symbol: "km²",
				toBase: (e) => e * 1e6,
				fromBase: (e) => e / 1e6
			},
			cm2: {
				name: "Square Centimeter",
				symbol: "cm²",
				toBase: (e) => e / 1e4,
				fromBase: (e) => e * 1e4
			},
			ha: {
				name: "Hectare",
				symbol: "ha",
				toBase: (e) => e * 1e4,
				fromBase: (e) => e / 1e4
			},
			acre: {
				name: "Acre",
				symbol: "acre",
				toBase: (e) => e * 4046.8564224,
				fromBase: (e) => e / 4046.8564224
			},
			ft2: {
				name: "Square Foot",
				symbol: "ft²",
				toBase: (e) => e * .09290304,
				fromBase: (e) => e / .09290304
			},
			in2: {
				name: "Square Inch",
				symbol: "in²",
				toBase: (e) => e * 64516e-8,
				fromBase: (e) => e / 64516e-8
			},
			mi2: {
				name: "Square Mile",
				symbol: "mi²",
				toBase: (e) => e * 2589988.110336,
				fromBase: (e) => e / 2589988.110336
			}
		}
	},
	Volume: {
		name: "Volume",
		base: "L",
		units: {
			L: {
				name: "Liter",
				symbol: "L",
				toBase: (e) => e,
				fromBase: (e) => e
			},
			mL: {
				name: "Milliliter",
				symbol: "mL",
				toBase: (e) => e / 1e3,
				fromBase: (e) => e * 1e3
			},
			m3: {
				name: "Cubic Meter",
				symbol: "m³",
				toBase: (e) => e * 1e3,
				fromBase: (e) => e / 1e3
			},
			cm3: {
				name: "Cubic Centimeter",
				symbol: "cm³",
				toBase: (e) => e / 1e3,
				fromBase: (e) => e * 1e3
			},
			gal: {
				name: "Gallon (US)",
				symbol: "gal",
				toBase: (e) => e * 3.785411784,
				fromBase: (e) => e / 3.785411784
			},
			qt: {
				name: "Quart (US)",
				symbol: "qt",
				toBase: (e) => e * .946352946,
				fromBase: (e) => e / .946352946
			},
			pt: {
				name: "Pint (US)",
				symbol: "pt",
				toBase: (e) => e * .473176473,
				fromBase: (e) => e / .473176473
			},
			cup: {
				name: "Cup (US)",
				symbol: "cup",
				toBase: (e) => e * .2365882365,
				fromBase: (e) => e / .2365882365
			},
			floz: {
				name: "Fluid Ounce (US)",
				symbol: "fl oz",
				toBase: (e) => e * .0295735296,
				fromBase: (e) => e / .0295735296
			}
		}
	},
	Speed: {
		name: "Speed",
		base: "m/s",
		units: {
			mps: {
				name: "Meter/sec",
				symbol: "m/s",
				toBase: (e) => e,
				fromBase: (e) => e
			},
			kmh: {
				name: "Kilometer/hour",
				symbol: "km/h",
				toBase: (e) => e / 3.6,
				fromBase: (e) => e * 3.6
			},
			mph: {
				name: "Mile/hour",
				symbol: "mph",
				toBase: (e) => e * .44704,
				fromBase: (e) => e / .44704
			},
			knot: {
				name: "Knot",
				symbol: "kn",
				toBase: (e) => e * .514444,
				fromBase: (e) => e / .514444
			},
			fts: {
				name: "Foot/sec",
				symbol: "ft/s",
				toBase: (e) => e * .3048,
				fromBase: (e) => e / .3048
			}
		}
	},
	Time: {
		name: "Time",
		base: "s",
		units: {
			s: {
				name: "Second",
				symbol: "s",
				toBase: (e) => e,
				fromBase: (e) => e
			},
			min: {
				name: "Minute",
				symbol: "min",
				toBase: (e) => e * 60,
				fromBase: (e) => e / 60
			},
			h: {
				name: "Hour",
				symbol: "h",
				toBase: (e) => e * 3600,
				fromBase: (e) => e / 3600
			},
			day: {
				name: "Day",
				symbol: "day",
				toBase: (e) => e * 86400,
				fromBase: (e) => e / 86400
			},
			week: {
				name: "Week",
				symbol: "wk",
				toBase: (e) => e * 604800,
				fromBase: (e) => e / 604800
			},
			month: {
				name: "Month (avg)",
				symbol: "mo",
				toBase: (e) => e * 2629800,
				fromBase: (e) => e / 2629800
			},
			year: {
				name: "Year",
				symbol: "yr",
				toBase: (e) => e * 31557600,
				fromBase: (e) => e / 31557600
			}
		}
	},
	"Data Size": {
		name: "Data Size",
		base: "B",
		units: {
			B: {
				name: "Byte",
				symbol: "B",
				toBase: (e) => e,
				fromBase: (e) => e
			},
			KB: {
				name: "Kilobyte",
				symbol: "KB",
				toBase: (e) => e * 1e3,
				fromBase: (e) => e / 1e3
			},
			MB: {
				name: "Megabyte",
				symbol: "MB",
				toBase: (e) => e * 1e6,
				fromBase: (e) => e / 1e6
			},
			GB: {
				name: "Gigabyte",
				symbol: "GB",
				toBase: (e) => e * 1e9,
				fromBase: (e) => e / 1e9
			},
			TB: {
				name: "Terabyte",
				symbol: "TB",
				toBase: (e) => e * 0xe8d4a51000,
				fromBase: (e) => e / 0xe8d4a51000
			},
			PB: {
				name: "Petabyte",
				symbol: "PB",
				toBase: (e) => e * 0x38d7ea4c68000,
				fromBase: (e) => e / 0x38d7ea4c68000
			},
			KiB: {
				name: "Kibibyte",
				symbol: "KiB",
				toBase: (e) => e * 1024,
				fromBase: (e) => e / 1024
			},
			MiB: {
				name: "Mebibyte",
				symbol: "MiB",
				toBase: (e) => e * 1024 ** 2,
				fromBase: (e) => e / 1024 ** 2
			},
			GiB: {
				name: "Gibibyte",
				symbol: "GiB",
				toBase: (e) => e * 1024 ** 3,
				fromBase: (e) => e / 1024 ** 3
			},
			TiB: {
				name: "Tebibyte",
				symbol: "TiB",
				toBase: (e) => e * 1024 ** 4,
				fromBase: (e) => e / 1024 ** 4
			}
		}
	}
};
function E(e, t, n) {
	for (let r of Object.values(T)) if (r.units[t] && r.units[n]) {
		let i = r.units[t].toBase(e);
		return r.units[n].fromBase(i);
	}
	return NaN;
}
var D = [
	{
		city: "New York",
		country: "USA",
		region: "North America",
		tz: "America/New_York",
		lat: 40.7128,
		lng: -74.006
	},
	{
		city: "Los Angeles",
		country: "USA",
		region: "North America",
		tz: "America/Los_Angeles",
		lat: 34.0522,
		lng: -118.2437
	},
	{
		city: "Chicago",
		country: "USA",
		region: "North America",
		tz: "America/Chicago",
		lat: 41.8781,
		lng: -87.6298
	},
	{
		city: "Denver",
		country: "USA",
		region: "North America",
		tz: "America/Denver",
		lat: 39.7392,
		lng: -104.9903
	},
	{
		city: "Phoenix",
		country: "USA",
		region: "North America",
		tz: "America/Phoenix",
		lat: 33.4484,
		lng: -112.074
	},
	{
		city: "Anchorage",
		country: "USA",
		region: "North America",
		tz: "America/Anchorage",
		lat: 61.2181,
		lng: -149.9003
	},
	{
		city: "Honolulu",
		country: "USA",
		region: "Pacific",
		tz: "Pacific/Honolulu",
		lat: 21.3069,
		lng: -157.8583
	},
	{
		city: "Toronto",
		country: "Canada",
		region: "North America",
		tz: "America/Toronto",
		lat: 43.6532,
		lng: -79.3832
	},
	{
		city: "Vancouver",
		country: "Canada",
		region: "North America",
		tz: "America/Vancouver",
		lat: 49.2827,
		lng: -123.1207
	},
	{
		city: "Mexico City",
		country: "Mexico",
		region: "North America",
		tz: "America/Mexico_City",
		lat: 19.4326,
		lng: -99.1332
	},
	{
		city: "London",
		country: "UK",
		region: "Europe",
		tz: "Europe/London",
		lat: 51.5074,
		lng: -.1278
	},
	{
		city: "Paris",
		country: "France",
		region: "Europe",
		tz: "Europe/Paris",
		lat: 48.8566,
		lng: 2.3522
	},
	{
		city: "Berlin",
		country: "Germany",
		region: "Europe",
		tz: "Europe/Berlin",
		lat: 52.52,
		lng: 13.405
	},
	{
		city: "Madrid",
		country: "Spain",
		region: "Europe",
		tz: "Europe/Madrid",
		lat: 40.4168,
		lng: -3.7038
	},
	{
		city: "Rome",
		country: "Italy",
		region: "Europe",
		tz: "Europe/Rome",
		lat: 41.9028,
		lng: 12.4964
	},
	{
		city: "Amsterdam",
		country: "Netherlands",
		region: "Europe",
		tz: "Europe/Amsterdam",
		lat: 52.3676,
		lng: 4.9041
	},
	{
		city: "Brussels",
		country: "Belgium",
		region: "Europe",
		tz: "Europe/Brussels",
		lat: 50.8503,
		lng: 4.3517
	},
	{
		city: "Vienna",
		country: "Austria",
		region: "Europe",
		tz: "Europe/Vienna",
		lat: 48.2082,
		lng: 16.3738
	},
	{
		city: "Athens",
		country: "Greece",
		region: "Europe",
		tz: "Europe/Athens",
		lat: 37.9838,
		lng: 23.7275
	},
	{
		city: "Warsaw",
		country: "Poland",
		region: "Europe",
		tz: "Europe/Warsaw",
		lat: 52.2297,
		lng: 21.0122
	},
	{
		city: "Prague",
		country: "Czechia",
		region: "Europe",
		tz: "Europe/Prague",
		lat: 50.0755,
		lng: 14.4378
	},
	{
		city: "Budapest",
		country: "Hungary",
		region: "Europe",
		tz: "Europe/Budapest",
		lat: 47.4979,
		lng: 19.0402
	},
	{
		city: "Stockholm",
		country: "Sweden",
		region: "Europe",
		tz: "Europe/Stockholm",
		lat: 59.3293,
		lng: 18.0686
	},
	{
		city: "Oslo",
		country: "Norway",
		region: "Europe",
		tz: "Europe/Oslo",
		lat: 59.9139,
		lng: 10.7522
	},
	{
		city: "Copenhagen",
		country: "Denmark",
		region: "Europe",
		tz: "Europe/Copenhagen",
		lat: 55.6761,
		lng: 12.5683
	},
	{
		city: "Helsinki",
		country: "Finland",
		region: "Europe",
		tz: "Europe/Helsinki",
		lat: 60.1699,
		lng: 24.9384
	},
	{
		city: "Dublin",
		country: "Ireland",
		region: "Europe",
		tz: "Europe/Dublin",
		lat: 53.3498,
		lng: -6.2603
	},
	{
		city: "Lisbon",
		country: "Portugal",
		region: "Europe",
		tz: "Europe/Lisbon",
		lat: 38.7223,
		lng: -9.1393
	},
	{
		city: "Zurich",
		country: "Switzerland",
		region: "Europe",
		tz: "Europe/Zurich",
		lat: 47.3769,
		lng: 8.5417
	},
	{
		city: "Moscow",
		country: "Russia",
		region: "Europe",
		tz: "Europe/Moscow",
		lat: 55.7558,
		lng: 37.6173
	},
	{
		city: "Istanbul",
		country: "Turkey",
		region: "Europe",
		tz: "Europe/Istanbul",
		lat: 41.0082,
		lng: 28.9784
	},
	{
		city: "Kiev",
		country: "Ukraine",
		region: "Europe",
		tz: "Europe/Kiev",
		lat: 50.4501,
		lng: 30.5234
	},
	{
		city: "Tokyo",
		country: "Japan",
		region: "Asia",
		tz: "Asia/Tokyo",
		lat: 35.6762,
		lng: 139.6503
	},
	{
		city: "Seoul",
		country: "South Korea",
		region: "Asia",
		tz: "Asia/Seoul",
		lat: 37.5665,
		lng: 126.978
	},
	{
		city: "Beijing",
		country: "China",
		region: "Asia",
		tz: "Asia/Shanghai",
		lat: 39.9042,
		lng: 116.4074
	},
	{
		city: "Shanghai",
		country: "China",
		region: "Asia",
		tz: "Asia/Shanghai",
		lat: 31.2304,
		lng: 121.4737
	},
	{
		city: "Hong Kong",
		country: "Hong Kong",
		region: "Asia",
		tz: "Asia/Hong_Kong",
		lat: 22.3193,
		lng: 114.1694
	},
	{
		city: "Taipei",
		country: "Taiwan",
		region: "Asia",
		tz: "Asia/Taipei",
		lat: 25.033,
		lng: 121.5654
	},
	{
		city: "Singapore",
		country: "Singapore",
		region: "Asia",
		tz: "Asia/Singapore",
		lat: 1.3521,
		lng: 103.8198
	},
	{
		city: "Bangkok",
		country: "Thailand",
		region: "Asia",
		tz: "Asia/Bangkok",
		lat: 13.7563,
		lng: 100.5018
	},
	{
		city: "Kuala Lumpur",
		country: "Malaysia",
		region: "Asia",
		tz: "Asia/Kuala_Lumpur",
		lat: 3.139,
		lng: 101.6869
	},
	{
		city: "Jakarta",
		country: "Indonesia",
		region: "Asia",
		tz: "Asia/Jakarta",
		lat: -6.2088,
		lng: 106.8456
	},
	{
		city: "Manila",
		country: "Philippines",
		region: "Asia",
		tz: "Asia/Manila",
		lat: 14.5995,
		lng: 120.9842
	},
	{
		city: "Hanoi",
		country: "Vietnam",
		region: "Asia",
		tz: "Asia/Ho_Chi_Minh",
		lat: 21.0285,
		lng: 105.8542
	},
	{
		city: "Kolkata",
		country: "India",
		region: "Asia",
		tz: "Asia/Kolkata",
		lat: 22.5726,
		lng: 88.3639
	},
	{
		city: "Mumbai",
		country: "India",
		region: "Asia",
		tz: "Asia/Kolkata",
		lat: 19.076,
		lng: 72.8777
	},
	{
		city: "Delhi",
		country: "India",
		region: "Asia",
		tz: "Asia/Kolkata",
		lat: 28.6139,
		lng: 77.209
	},
	{
		city: "Karachi",
		country: "Pakistan",
		region: "Asia",
		tz: "Asia/Karachi",
		lat: 24.8607,
		lng: 67.0011
	},
	{
		city: "Dhaka",
		country: "Bangladesh",
		region: "Asia",
		tz: "Asia/Dhaka",
		lat: 23.8103,
		lng: 90.4125
	},
	{
		city: "Dubai",
		country: "UAE",
		region: "Middle East",
		tz: "Asia/Dubai",
		lat: 25.2048,
		lng: 55.2708
	},
	{
		city: "Riyadh",
		country: "Saudi Arabia",
		region: "Middle East",
		tz: "Asia/Riyadh",
		lat: 24.7136,
		lng: 46.6753
	},
	{
		city: "Tehran",
		country: "Iran",
		region: "Middle East",
		tz: "Asia/Tehran",
		lat: 35.6892,
		lng: 51.389
	},
	{
		city: "Jerusalem",
		country: "Israel",
		region: "Middle East",
		tz: "Asia/Jerusalem",
		lat: 31.7683,
		lng: 35.2137
	},
	{
		city: "Sydney",
		country: "Australia",
		region: "Oceania",
		tz: "Australia/Sydney",
		lat: -33.8688,
		lng: 151.2093
	},
	{
		city: "Melbourne",
		country: "Australia",
		region: "Oceania",
		tz: "Australia/Melbourne",
		lat: -37.8136,
		lng: 144.9631
	},
	{
		city: "Brisbane",
		country: "Australia",
		region: "Oceania",
		tz: "Australia/Brisbane",
		lat: -27.4698,
		lng: 153.0251
	},
	{
		city: "Perth",
		country: "Australia",
		region: "Oceania",
		tz: "Australia/Perth",
		lat: -31.9505,
		lng: 115.8605
	},
	{
		city: "Adelaide",
		country: "Australia",
		region: "Oceania",
		tz: "Australia/Adelaide",
		lat: -34.9285,
		lng: 138.6007
	},
	{
		city: "Auckland",
		country: "New Zealand",
		region: "Oceania",
		tz: "Pacific/Auckland",
		lat: -36.8485,
		lng: 174.7633
	},
	{
		city: "Suva",
		country: "Fiji",
		region: "Pacific",
		tz: "Pacific/Fiji",
		lat: -18.1416,
		lng: 178.4419
	},
	{
		city: "São Paulo",
		country: "Brazil",
		region: "South America",
		tz: "America/Sao_Paulo",
		lat: -23.5505,
		lng: -46.6333
	},
	{
		city: "Buenos Aires",
		country: "Argentina",
		region: "South America",
		tz: "America/Argentina/Buenos_Aires",
		lat: -34.6037,
		lng: -58.3816
	},
	{
		city: "Lima",
		country: "Peru",
		region: "South America",
		tz: "America/Lima",
		lat: -12.0464,
		lng: -77.0428
	},
	{
		city: "Santiago",
		country: "Chile",
		region: "South America",
		tz: "America/Santiago",
		lat: -33.4489,
		lng: -70.6693
	},
	{
		city: "Bogotá",
		country: "Colombia",
		region: "South America",
		tz: "America/Bogota",
		lat: 4.711,
		lng: -74.0721
	},
	{
		city: "Cairo",
		country: "Egypt",
		region: "Africa",
		tz: "Africa/Cairo",
		lat: 30.0444,
		lng: 31.2357
	},
	{
		city: "Lagos",
		country: "Nigeria",
		region: "Africa",
		tz: "Africa/Lagos",
		lat: 6.5244,
		lng: 3.3792
	},
	{
		city: "Nairobi",
		country: "Kenya",
		region: "Africa",
		tz: "Africa/Nairobi",
		lat: -1.2921,
		lng: 36.8219
	},
	{
		city: "Johannesburg",
		country: "South Africa",
		region: "Africa",
		tz: "Africa/Johannesburg",
		lat: -26.2041,
		lng: 28.0473
	}
], O = {
	UTC: {
		lat: 0,
		lng: 0
	},
	"Etc/UTC": {
		lat: 0,
		lng: 0
	},
	GMT: {
		lat: 51.4769,
		lng: 5e-4
	},
	"Etc/GMT": {
		lat: 0,
		lng: 0
	},
	"Etc/GMT+0": {
		lat: 0,
		lng: 0
	},
	"Etc/GMT-0": {
		lat: 0,
		lng: 0
	},
	"Etc/GMT0": {
		lat: 0,
		lng: 0
	},
	"Etc/Greenwich": {
		lat: 51.4769,
		lng: 5e-4
	},
	"GMT+0": {
		lat: 51.4769,
		lng: 5e-4
	},
	"GMT-0": {
		lat: 51.4769,
		lng: 5e-4
	},
	GMT0: {
		lat: 51.4769,
		lng: 5e-4
	},
	Zulu: {
		lat: 0,
		lng: 0
	},
	Universal: {
		lat: 0,
		lng: 0
	},
	"Etc/UCT": {
		lat: 0,
		lng: 0
	},
	"Etc/UCT+0": {
		lat: 0,
		lng: 0
	},
	UCT: {
		lat: 0,
		lng: 0
	},
	"Etc/Universal": {
		lat: 0,
		lng: 0
	},
	"America/New_York": {
		lat: 40.7128,
		lng: -74.006
	},
	"America/Detroit": {
		lat: 42.3314,
		lng: -83.0458
	},
	"America/Indiana/Indianapolis": {
		lat: 39.7684,
		lng: -86.1581
	},
	"America/Indiana/Knox": {
		lat: 41.2959,
		lng: -86.6247
	},
	"America/Indiana/Marengo": {
		lat: 38.3676,
		lng: -86.2056
	},
	"America/Indiana/Petersburg": {
		lat: 38.4919,
		lng: -87.2786
	},
	"America/Indiana/Tell_City": {
		lat: 37.9531,
		lng: -86.7625
	},
	"America/Indiana/Vevay": {
		lat: 38.7477,
		lng: -84.9701
	},
	"America/Indiana/Vincennes": {
		lat: 38.6773,
		lng: -87.5286
	},
	"America/Indiana/Winamac": {
		lat: 41.0515,
		lng: -86.6027
	},
	"America/Kentucky/Louisville": {
		lat: 38.2527,
		lng: -85.7585
	},
	"America/Kentucky/Monticello": {
		lat: 36.8295,
		lng: -84.8491
	},
	"America/Chicago": {
		lat: 41.8781,
		lng: -87.6298
	},
	"America/Menominee": {
		lat: 45.1077,
		lng: -87.6149
	},
	"America/North_Dakota/Beulah": {
		lat: 47.2634,
		lng: -101.778
	},
	"America/North_Dakota/Center": {
		lat: 47.1164,
		lng: -101.301
	},
	"America/North_Dakota/New_Salem": {
		lat: 46.8397,
		lng: -101.4114
	},
	"America/Denver": {
		lat: 39.7392,
		lng: -104.9903
	},
	"America/Boise": {
		lat: 43.615,
		lng: -116.2023
	},
	"America/Phoenix": {
		lat: 33.4484,
		lng: -112.074
	},
	"America/Los_Angeles": {
		lat: 34.0522,
		lng: -118.2437
	},
	"America/Anchorage": {
		lat: 61.2181,
		lng: -149.9003
	},
	"America/Juneau": {
		lat: 58.3019,
		lng: -134.4197
	},
	"America/Sitka": {
		lat: 57.0533,
		lng: -135.33
	},
	"America/Metlakatla": {
		lat: 55.1269,
		lng: -131.5736
	},
	"America/Yakutat": {
		lat: 59.5469,
		lng: -139.7272
	},
	"America/Adak": {
		lat: 51.88,
		lng: -176.658
	},
	"Pacific/Honolulu": {
		lat: 21.3069,
		lng: -157.8583
	},
	"Pacific/Johnston": {
		lat: 16.7296,
		lng: -169.5244
	},
	"US/Hawaii": {
		lat: 21.3069,
		lng: -157.8583
	},
	"US/Alaska": {
		lat: 61.2181,
		lng: -149.9003
	},
	"US/Pacific": {
		lat: 34.0522,
		lng: -118.2437
	},
	"US/Mountain": {
		lat: 39.7392,
		lng: -104.9903
	},
	"US/Central": {
		lat: 41.8781,
		lng: -87.6298
	},
	"US/Eastern": {
		lat: 40.7128,
		lng: -74.006
	},
	"US/Michigan": {
		lat: 42.3314,
		lng: -83.0458
	},
	"US/Arizona": {
		lat: 33.4484,
		lng: -112.074
	},
	"US/East-Indiana": {
		lat: 39.7684,
		lng: -86.1581
	},
	"US/Samoa": {
		lat: -14.2781,
		lng: -170.7025
	},
	"US/Aleutian": {
		lat: 51.88,
		lng: -176.658
	},
	"America/Shiprock": {
		lat: 36.7867,
		lng: -108.7214
	},
	"America/Nome": {
		lat: 64.5011,
		lng: -165.4064
	},
	"America/Atka": {
		lat: 52.1967,
		lng: -174.205
	},
	"America/Coral_Harbour": {
		lat: 64.1333,
		lng: -83.1667
	},
	"America/St_Thomas": {
		lat: 18.3439,
		lng: -64.9297
	},
	"America/Virgin": {
		lat: 18.3439,
		lng: -64.9297
	},
	"America/Tortola": {
		lat: 18.4283,
		lng: -64.6211
	},
	"America/Puerto_Rico": {
		lat: 18.4655,
		lng: -66.1057
	},
	"America/Toronto": {
		lat: 43.6532,
		lng: -79.3832
	},
	"America/Vancouver": {
		lat: 49.2827,
		lng: -123.1207
	},
	"America/Montreal": {
		lat: 45.5017,
		lng: -73.5673
	},
	"America/Edmonton": {
		lat: 53.5461,
		lng: -113.4938
	},
	"America/Winnipeg": {
		lat: 49.8951,
		lng: -97.1384
	},
	"America/Halifax": {
		lat: 44.6488,
		lng: -63.5752
	},
	"America/St_Johns": {
		lat: 47.5615,
		lng: -52.7126
	},
	"America/Regina": {
		lat: 50.4452,
		lng: -104.6189
	},
	"America/Saskatoon": {
		lat: 52.1332,
		lng: -106.67
	},
	"America/Swift_Current": {
		lat: 50.2885,
		lng: -107.8022
	},
	"America/Rainy_River": {
		lat: 48.7167,
		lng: -94.5667
	},
	"America/Rankin_Inlet": {
		lat: 62.8083,
		lng: -92.0883
	},
	"America/Resolute": {
		lat: 74.6956,
		lng: -94.8292
	},
	"America/Iqaluit": {
		lat: 63.7467,
		lng: -68.517
	},
	"America/Cambridge_Bay": {
		lat: 69.1191,
		lng: -105.0641
	},
	"America/Inuvik": {
		lat: 68.3617,
		lng: -133.717
	},
	"America/Whitehorse": {
		lat: 60.7212,
		lng: -135.0568
	},
	"America/Dawson": {
		lat: 64.0635,
		lng: -139.4308
	},
	"America/Atikokan": {
		lat: 48.7586,
		lng: -91.6214
	},
	"America/Blanc-Sablon": {
		lat: 51.4167,
		lng: -57.1167
	},
	"America/Glace_Bay": {
		lat: 46.2168,
		lng: -59.9547
	},
	"America/Goose_Bay": {
		lat: 53.3275,
		lng: -60.3458
	},
	"America/Moncton": {
		lat: 46.0892,
		lng: -64.7753
	},
	"America/Nipigon": {
		lat: 49.0167,
		lng: -88.2667
	},
	"America/Pangnirtung": {
		lat: 66.1452,
		lng: -65.7125
	},
	"America/Thunder_Bay": {
		lat: 48.3809,
		lng: -89.2477
	},
	"America/Mexico_City": {
		lat: 19.4326,
		lng: -99.1332
	},
	"America/Cancun": {
		lat: 21.1619,
		lng: -86.8515
	},
	"America/Merida": {
		lat: 20.9674,
		lng: -89.5926
	},
	"America/Monterrey": {
		lat: 25.6866,
		lng: -100.3161
	},
	"America/Mazatlan": {
		lat: 23.2494,
		lng: -106.4111
	},
	"America/Bahia_de_Banderas": {
		lat: 20.7167,
		lng: -105.25
	},
	"America/Chihuahua": {
		lat: 28.6327,
		lng: -106.0691
	},
	"America/Hermosillo": {
		lat: 29.0729,
		lng: -110.9559
	},
	"America/Tijuana": {
		lat: 32.5149,
		lng: -117.0382
	},
	"America/Santa_Isabel": {
		lat: 32.5149,
		lng: -117.0382
	},
	"America/Ojinaga": {
		lat: 29.5592,
		lng: -104.4119
	},
	"America/Costa_Rica": {
		lat: 9.7489,
		lng: -83.7533
	},
	"America/Guatemala": {
		lat: 14.6349,
		lng: -90.5069
	},
	"America/Belize": {
		lat: 17.2514,
		lng: -88.759
	},
	"America/El_Salvador": {
		lat: 13.6929,
		lng: -89.2182
	},
	"America/Honduras": {
		lat: 14.0723,
		lng: -87.1921
	},
	"America/Nicaragua": {
		lat: 12.1149,
		lng: -86.2362
	},
	"America/Panama": {
		lat: 8.538,
		lng: -80.7821
	},
	"America/Tegucigalpa": {
		lat: 14.0723,
		lng: -87.1921
	},
	"America/Managua": {
		lat: 12.1149,
		lng: -86.2362
	},
	"America/Havana": {
		lat: 23.1136,
		lng: -82.3666
	},
	"America/Jamaica": {
		lat: 17.9712,
		lng: -76.7928
	},
	"America/Cayman": {
		lat: 19.3133,
		lng: -81.2547
	},
	"America/Port-au-Prince": {
		lat: 18.5944,
		lng: -72.3074
	},
	"America/Santo_Domingo": {
		lat: 18.4861,
		lng: -69.9312
	},
	"America/Barbados": {
		lat: 13.1939,
		lng: -59.5432
	},
	"America/St_Lucia": {
		lat: 13.9094,
		lng: -60.9789
	},
	"America/St_Vincent": {
		lat: 13.1561,
		lng: -61.2251
	},
	"America/Grenada": {
		lat: 12.0563,
		lng: -61.7484
	},
	"America/St_Kitts": {
		lat: 17.3578,
		lng: -62.7825
	},
	"America/Antigua": {
		lat: 17.0508,
		lng: -61.7964
	},
	"America/Dominica": {
		lat: 15.3011,
		lng: -61.3881
	},
	"America/Martinique": {
		lat: 14.6415,
		lng: -61.0242
	},
	"America/Guadeloupe": {
		lat: 16.265,
		lng: -61.551
	},
	"America/Marigot": {
		lat: 18.0714,
		lng: -63.0847
	},
	"America/Anguilla": {
		lat: 18.2176,
		lng: -63.0508
	},
	"America/Grand_Turk": {
		lat: 21.4612,
		lng: -71.1446
	},
	"America/Port_of_Spain": {
		lat: 10.6918,
		lng: -61.2225
	},
	"America/Curacao": {
		lat: 12.1696,
		lng: -68.99
	},
	"America/Aruba": {
		lat: 12.5211,
		lng: -69.9683
	},
	"America/Kralendijk": {
		lat: 12.1443,
		lng: -68.2664
	},
	"America/Lower_Princes": {
		lat: 12.1443,
		lng: -68.2664
	},
	"America/Paramaribo": {
		lat: 5.852,
		lng: -55.2038
	},
	"America/Cayenne": {
		lat: 4.9224,
		lng: -52.3135
	},
	"America/Guyana": {
		lat: 6.8013,
		lng: -58.1551
	},
	"America/Montevideo": {
		lat: -34.9011,
		lng: -56.1645
	},
	"America/Asuncion": {
		lat: -25.2637,
		lng: -57.5759
	},
	"America/Caracas": {
		lat: 10.4806,
		lng: -66.9036
	},
	"America/Bogota": {
		lat: 4.711,
		lng: -74.0721
	},
	"America/Lima": {
		lat: -12.0464,
		lng: -77.0428
	},
	"America/Quito": {
		lat: -.1807,
		lng: -78.4678
	},
	"America/La_Paz": {
		lat: -16.5,
		lng: -68.15
	},
	"America/Santiago": {
		lat: -33.4489,
		lng: -70.6693
	},
	"America/Buenos_Aires": {
		lat: -34.6037,
		lng: -58.3816
	},
	"America/Argentina/Buenos_Aires": {
		lat: -34.6037,
		lng: -58.3816
	},
	"America/Argentina/Cordoba": {
		lat: -31.4201,
		lng: -64.1888
	},
	"America/Argentina/Tucuman": {
		lat: -26.8083,
		lng: -65.2176
	},
	"America/Argentina/La_Rioja": {
		lat: -29.4117,
		lng: -66.8506
	},
	"America/Argentina/San_Juan": {
		lat: -31.5372,
		lng: -68.5254
	},
	"America/Argentina/Salta": {
		lat: -24.7821,
		lng: -65.4232
	},
	"America/Argentina/Jujuy": {
		lat: -24.1918,
		lng: -65.2619
	},
	"America/Argentina/Catamarca": {
		lat: -28.4706,
		lng: -65.7794
	},
	"America/Argentina/Mendoza": {
		lat: -32.8895,
		lng: -68.8458
	},
	"America/Argentina/San_Luis": {
		lat: -33.2953,
		lng: -66.3356
	},
	"America/Argentina/Rio_Gallegos": {
		lat: -51.6236,
		lng: -69.2181
	},
	"America/Argentina/Ushuaia": {
		lat: -54.8019,
		lng: -68.303
	},
	"America/Argentina/ComodRivadavia": {
		lat: -45.8632,
		lng: -67.4814
	},
	"America/Sao_Paulo": {
		lat: -23.5505,
		lng: -46.6333
	},
	"America/Fortaleza": {
		lat: -3.7172,
		lng: -38.5432
	},
	"America/Recife": {
		lat: -8.0476,
		lng: -34.877
	},
	"America/Salvador": {
		lat: -12.9714,
		lng: -38.5014
	},
	"America/Belem": {
		lat: -1.4558,
		lng: -48.4902
	},
	"America/Manaus": {
		lat: -3.119,
		lng: -60.0217
	},
	"America/Cuiaba": {
		lat: -15.6014,
		lng: -56.0979
	},
	"America/Campo_Grande": {
		lat: -20.4697,
		lng: -54.6201
	},
	"America/Porto_Velho": {
		lat: -8.7619,
		lng: -63.9003
	},
	"America/Boa_Vista": {
		lat: 2.8235,
		lng: -60.6758
	},
	"America/Maceio": {
		lat: -9.6498,
		lng: -35.7089
	},
	"America/Araguaina": {
		lat: -7.1881,
		lng: -48.2028
	},
	"America/Bahia": {
		lat: -12.9714,
		lng: -38.5014
	},
	"America/Santarem": {
		lat: -2.4436,
		lng: -54.7081
	},
	"America/Punta_Arenas": {
		lat: -53.1638,
		lng: -70.9171
	},
	"Europe/London": {
		lat: 51.5074,
		lng: -.1278
	},
	"Europe/Dublin": {
		lat: 53.3498,
		lng: -6.2603
	},
	"Europe/Paris": {
		lat: 48.8566,
		lng: 2.3522
	},
	"Europe/Berlin": {
		lat: 52.52,
		lng: 13.405
	},
	"Europe/Madrid": {
		lat: 40.4168,
		lng: -3.7038
	},
	"Europe/Rome": {
		lat: 41.9028,
		lng: 12.4964
	},
	"Europe/Amsterdam": {
		lat: 52.3676,
		lng: 4.9041
	},
	"Europe/Brussels": {
		lat: 50.8503,
		lng: 4.3517
	},
	"Europe/Vienna": {
		lat: 48.2082,
		lng: 16.3738
	},
	"Europe/Athens": {
		lat: 37.9838,
		lng: 23.7275
	},
	"Europe/Warsaw": {
		lat: 52.2297,
		lng: 21.0122
	},
	"Europe/Prague": {
		lat: 50.0755,
		lng: 14.4378
	},
	"Europe/Budapest": {
		lat: 47.4979,
		lng: 19.0402
	},
	"Europe/Bucharest": {
		lat: 44.4268,
		lng: 26.1025
	},
	"Europe/Helsinki": {
		lat: 60.1699,
		lng: 24.9384
	},
	"Europe/Copenhagen": {
		lat: 55.6761,
		lng: 12.5683
	},
	"Europe/Stockholm": {
		lat: 59.3293,
		lng: 18.0686
	},
	"Europe/Oslo": {
		lat: 59.9139,
		lng: 10.7522
	},
	"Europe/Lisbon": {
		lat: 38.7223,
		lng: -9.1393
	},
	"Europe/Zurich": {
		lat: 47.3769,
		lng: 8.5417
	},
	"Europe/Istanbul": {
		lat: 41.0082,
		lng: 28.9784
	},
	"Europe/Moscow": {
		lat: 55.7558,
		lng: 37.6173
	},
	"Europe/Kiev": {
		lat: 50.4501,
		lng: 30.5234
	},
	"Europe/Minsk": {
		lat: 53.9006,
		lng: 27.559
	},
	"Europe/Sofia": {
		lat: 42.6977,
		lng: 23.3219
	},
	"Europe/Zagreb": {
		lat: 45.815,
		lng: 15.9819
	},
	"Europe/Ljubljana": {
		lat: 46.0569,
		lng: 14.5058
	},
	"Europe/Sarajevo": {
		lat: 43.8563,
		lng: 18.4131
	},
	"Europe/Skopje": {
		lat: 41.9981,
		lng: 21.4308
	},
	"Europe/Tirane": {
		lat: 41.3275,
		lng: 19.8187
	},
	"Europe/Tallinn": {
		lat: 59.437,
		lng: 24.7536
	},
	"Europe/Riga": {
		lat: 56.9496,
		lng: 24.1052
	},
	"Europe/Vilnius": {
		lat: 54.6872,
		lng: 25.2798
	},
	"Europe/Chisinau": {
		lat: 47.0105,
		lng: 28.8638
	},
	"Europe/Nicosia": {
		lat: 35.1856,
		lng: 33.3823
	},
	"Europe/Volgograd": {
		lat: 48.708,
		lng: 44.5133
	},
	"Europe/Samara": {
		lat: 53.2415,
		lng: 50.2212
	},
	"Europe/Kaliningrad": {
		lat: 54.7065,
		lng: 20.511
	},
	"Europe/Astrakhan": {
		lat: 46.3497,
		lng: 48.0408
	},
	"Europe/Ulyanovsk": {
		lat: 54.3162,
		lng: 48.3705
	},
	"Europe/Kirov": {
		lat: 58.6035,
		lng: 49.6667
	},
	"Europe/Andorra": {
		lat: 42.5063,
		lng: 1.5218
	},
	"Europe/Belgrade": {
		lat: 44.7866,
		lng: 20.4489
	},
	"Europe/Bratislava": {
		lat: 48.1486,
		lng: 17.1077
	},
	"Europe/Busingen": {
		lat: 47.6965,
		lng: 8.6886
	},
	"Europe/Gibraltar": {
		lat: 36.1408,
		lng: -5.3536
	},
	"Europe/Guernsey": {
		lat: 49.4657,
		lng: -2.5852
	},
	"Europe/Isle_of_Man": {
		lat: 54.2361,
		lng: -4.5481
	},
	"Europe/Jersey": {
		lat: 49.2144,
		lng: -2.1313
	},
	"Europe/Mariehamn": {
		lat: 60.0972,
		lng: 19.9348
	},
	"Europe/Monaco": {
		lat: 43.7384,
		lng: 7.4246
	},
	"Europe/Podgorica": {
		lat: 42.4433,
		lng: 19.2636
	},
	"Europe/San_Marino": {
		lat: 43.9424,
		lng: 12.4578
	},
	"Europe/Simferopol": {
		lat: 44.9521,
		lng: 34.1024
	},
	"Europe/Vaduz": {
		lat: 47.1411,
		lng: 9.5203
	},
	"Europe/Vatican": {
		lat: 41.9029,
		lng: 12.4534
	},
	"Europe/Uzhgorod": {
		lat: 48.6208,
		lng: 22.2879
	},
	"Europe/Zaporozhye": {
		lat: 47.8508,
		lng: 35.1183
	},
	"Asia/Calcutta": {
		lat: 22.5726,
		lng: 88.3639
	},
	"Asia/Kolkata": {
		lat: 22.5726,
		lng: 88.3639
	},
	"Asia/Bombay": {
		lat: 19.076,
		lng: 72.8777
	},
	"Asia/Delhi": {
		lat: 28.6139,
		lng: 77.209
	},
	"Asia/Colombo": {
		lat: 6.9271,
		lng: 79.8612
	},
	"Asia/Karachi": {
		lat: 24.8607,
		lng: 67.0011
	},
	"Asia/Dhaka": {
		lat: 23.8103,
		lng: 90.4125
	},
	"Asia/Dacca": {
		lat: 23.8103,
		lng: 90.4125
	},
	"Asia/Kathmandu": {
		lat: 27.7172,
		lng: 85.324
	},
	"Asia/Thimphu": {
		lat: 27.4728,
		lng: 89.639
	},
	"Asia/Male": {
		lat: 4.1755,
		lng: 73.5093
	},
	"Asia/Kabul": {
		lat: 34.5553,
		lng: 69.2075
	},
	"Asia/Tashkent": {
		lat: 41.2995,
		lng: 69.2401
	},
	"Asia/Ashgabat": {
		lat: 37.9601,
		lng: 58.3261
	},
	"Asia/Dushanbe": {
		lat: 38.5598,
		lng: 68.787
	},
	"Asia/Bishkek": {
		lat: 42.8746,
		lng: 74.5698
	},
	"Asia/Almaty": {
		lat: 43.2389,
		lng: 76.8897
	},
	"Asia/Qyzylorda": {
		lat: 44.8528,
		lng: 65.5089
	},
	"Asia/Aqtobe": {
		lat: 50.2867,
		lng: 57.1667
	},
	"Asia/Aqtau": {
		lat: 44.0519,
		lng: 51.1656
	},
	"Asia/Atyrau": {
		lat: 47.0945,
		lng: 51.9239
	},
	"Asia/Oral": {
		lat: 51.2167,
		lng: 51.3667
	},
	"Asia/Samarkand": {
		lat: 39.6542,
		lng: 66.9597
	},
	"Asia/Yerevan": {
		lat: 40.1792,
		lng: 44.4991
	},
	"Asia/Baku": {
		lat: 40.4093,
		lng: 49.8671
	},
	"Asia/Tbilisi": {
		lat: 41.6938,
		lng: 44.8015
	},
	"Asia/Tehran": {
		lat: 35.6892,
		lng: 51.389
	},
	"Asia/Baghdad": {
		lat: 33.3152,
		lng: 44.3661
	},
	"Asia/Riyadh": {
		lat: 24.7136,
		lng: 46.6753
	},
	"Asia/Qatar": {
		lat: 25.2854,
		lng: 51.531
	},
	"Asia/Kuwait": {
		lat: 29.3759,
		lng: 47.9774
	},
	"Asia/Bahrain": {
		lat: 26.2285,
		lng: 50.5857
	},
	"Asia/Muscat": {
		lat: 23.5883,
		lng: 58.3829
	},
	"Asia/Aden": {
		lat: 12.7794,
		lng: 45.0367
	},
	"Asia/Damascus": {
		lat: 33.5138,
		lng: 36.2765
	},
	"Asia/Amman": {
		lat: 31.9454,
		lng: 35.9284
	},
	"Asia/Beirut": {
		lat: 33.8938,
		lng: 35.5018
	},
	"Asia/Jerusalem": {
		lat: 31.7683,
		lng: 35.2137
	},
	"Asia/Tel_Aviv": {
		lat: 32.0853,
		lng: 34.7818
	},
	"Asia/Gaza": {
		lat: 31.5017,
		lng: 34.4668
	},
	"Asia/Hebron": {
		lat: 31.7321,
		lng: 35.1801
	},
	"Asia/Nicosia": {
		lat: 35.1856,
		lng: 33.3823
	},
	"Asia/Famagusta": {
		lat: 35.1289,
		lng: 33.9417
	},
	"Asia/Tokyo": {
		lat: 35.6762,
		lng: 139.6503
	},
	"Asia/Seoul": {
		lat: 37.5665,
		lng: 126.978
	},
	"Asia/Pyongyang": {
		lat: 39.0392,
		lng: 125.7625
	},
	"Asia/Shanghai": {
		lat: 31.2304,
		lng: 121.4737
	},
	"Asia/Urumqi": {
		lat: 43.8256,
		lng: 87.6168
	},
	"Asia/Kashgar": {
		lat: 39.4704,
		lng: 75.9898
	},
	"Asia/Hong_Kong": {
		lat: 22.3193,
		lng: 114.1694
	},
	"Asia/Macau": {
		lat: 22.1987,
		lng: 113.5439
	},
	"Asia/Macao": {
		lat: 22.1987,
		lng: 113.5439
	},
	"Asia/Taipei": {
		lat: 25.033,
		lng: 121.5654
	},
	"Asia/Singapore": {
		lat: 1.3521,
		lng: 103.8198
	},
	"Asia/Kuala_Lumpur": {
		lat: 3.139,
		lng: 101.6869
	},
	"Asia/Kuching": {
		lat: 1.5533,
		lng: 110.3593
	},
	"Asia/Manila": {
		lat: 14.5995,
		lng: 120.9842
	},
	"Asia/Bangkok": {
		lat: 13.7563,
		lng: 100.5018
	},
	"Asia/Hanoi": {
		lat: 21.0285,
		lng: 105.8542
	},
	"Asia/Ho_Chi_Minh": {
		lat: 10.7626,
		lng: 106.6602
	},
	"Asia/Saigon": {
		lat: 10.7626,
		lng: 106.6602
	},
	"Asia/Jakarta": {
		lat: -6.2088,
		lng: 106.8456
	},
	"Asia/Pontianak": {
		lat: -.0263,
		lng: 109.3219
	},
	"Asia/Makassar": {
		lat: -5.1477,
		lng: 119.4327
	},
	"Asia/Jayapura": {
		lat: -2.5333,
		lng: 140.7
	},
	"Asia/Phnom_Penh": {
		lat: 11.5564,
		lng: 104.9282
	},
	"Asia/Vientiane": {
		lat: 17.9757,
		lng: 102.6331
	},
	"Asia/Brunei": {
		lat: 4.9031,
		lng: 114.9398
	},
	"Asia/Dili": {
		lat: -8.5569,
		lng: 125.5603
	},
	"Asia/Yangon": {
		lat: 16.8409,
		lng: 96.1735
	},
	"Asia/Rangoon": {
		lat: 16.8409,
		lng: 96.1735
	},
	"Asia/Sakhalin": {
		lat: 46.9596,
		lng: 142.7358
	},
	"Asia/Vladivostok": {
		lat: 43.1198,
		lng: 131.8869
	},
	"Asia/Khandyga": {
		lat: 62.6547,
		lng: 135.5497
	},
	"Asia/Yakutsk": {
		lat: 62.0273,
		lng: 129.7316
	},
	"Asia/Chita": {
		lat: 52.0333,
		lng: 113.5
	},
	"Asia/Krasnoyarsk": {
		lat: 56.0153,
		lng: 92.8932
	},
	"Asia/Novosibirsk": {
		lat: 55.0084,
		lng: 82.9357
	},
	"Asia/Omsk": {
		lat: 54.9889,
		lng: 73.3219
	},
	"Asia/Barnaul": {
		lat: 53.3469,
		lng: 83.7768
	},
	"Asia/Tomsk": {
		lat: 56.4847,
		lng: 84.9476
	},
	"Asia/Novokuznetsk": {
		lat: 53.7563,
		lng: 87.8864
	},
	"Asia/Irkutsk": {
		lat: 52.2935,
		lng: 104.2745
	},
	"Asia/Ulaanbaatar": {
		lat: 47.8864,
		lng: 106.9057
	},
	"Asia/Ulan_Bator": {
		lat: 47.8864,
		lng: 106.9057
	},
	"Asia/Hovd": {
		lat: 47.9814,
		lng: 91.6425
	},
	"Asia/Choibalsan": {
		lat: 48.0786,
		lng: 114.5375
	},
	"Asia/Magadan": {
		lat: 59.5647,
		lng: 150.8047
	},
	"Asia/Srednekolymsk": {
		lat: 67.45,
		lng: 153.7167
	},
	"Asia/Anadyr": {
		lat: 64.7333,
		lng: 177.5167
	},
	"Asia/Kamchatka": {
		lat: 53.0451,
		lng: 158.6483
	},
	"Asia/Ust-Nera": {
		lat: 64.5667,
		lng: 143.2333
	},
	"Asia/Qostanay": {
		lat: 53.1959,
		lng: 63.6289
	},
	"Australia/Sydney": {
		lat: -33.8688,
		lng: 151.2093
	},
	"Australia/Melbourne": {
		lat: -37.8136,
		lng: 144.9631
	},
	"Australia/Brisbane": {
		lat: -27.4698,
		lng: 153.0251
	},
	"Australia/Perth": {
		lat: -31.9505,
		lng: 115.8605
	},
	"Australia/Adelaide": {
		lat: -34.9285,
		lng: 138.6007
	},
	"Australia/Hobart": {
		lat: -42.8821,
		lng: 147.3272
	},
	"Australia/Darwin": {
		lat: -12.4634,
		lng: 130.8456
	},
	"Australia/Lord_Howe": {
		lat: -31.55,
		lng: 159.0833
	},
	"Australia/Lindeman": {
		lat: -20.45,
		lng: 149.0333
	},
	"Australia/Broken_Hill": {
		lat: -31.9467,
		lng: 141.4667
	},
	"Australia/Eucla": {
		lat: -31.6833,
		lng: 128.8833
	},
	"Australia/Currie": {
		lat: -39.9333,
		lng: 143.85
	},
	"Australia/ACT": {
		lat: -35.4735,
		lng: 149.0134
	},
	"Australia/Canberra": {
		lat: -35.4735,
		lng: 149.0134
	},
	"Australia/North": {
		lat: -12.4634,
		lng: 130.8456
	},
	"Australia/South": {
		lat: -34.9285,
		lng: 138.6007
	},
	"Australia/Tasmania": {
		lat: -42.8821,
		lng: 147.3272
	},
	"Australia/Victoria": {
		lat: -37.8136,
		lng: 144.9631
	},
	"Australia/West": {
		lat: -31.9505,
		lng: 115.8605
	},
	"Australia/NSW": {
		lat: -33.8688,
		lng: 151.2093
	},
	"Australia/LHI": {
		lat: -31.55,
		lng: 159.0833
	},
	"Australia/Queensland": {
		lat: -27.4698,
		lng: 153.0251
	},
	"Australia/Yancowinna": {
		lat: -31.9467,
		lng: 141.4667
	},
	"Pacific/Fiji": {
		lat: -18.1416,
		lng: 178.4419
	},
	"Pacific/Samoa": {
		lat: -13.5,
		lng: -172.3333
	},
	"Pacific/Pago_Pago": {
		lat: -14.2781,
		lng: -170.7025
	},
	"Pacific/Guam": {
		lat: 13.4443,
		lng: 144.7937
	},
	"Pacific/Saipan": {
		lat: 15.1833,
		lng: 145.75
	},
	"Pacific/Port_Moresby": {
		lat: -9.4438,
		lng: 147.1803
	},
	"Pacific/Noumea": {
		lat: -22.2758,
		lng: 166.458
	},
	"Pacific/Tahiti": {
		lat: -17.6509,
		lng: -149.426
	},
	"Pacific/Majuro": {
		lat: 7.0897,
		lng: 171.3803
	},
	"Pacific/Tarawa": {
		lat: 1.45,
		lng: 173
	},
	"Pacific/Funafuti": {
		lat: -8.5211,
		lng: 179.1964
	},
	"Pacific/Wallis": {
		lat: -13.2816,
		lng: -176.1745
	},
	"Pacific/Efate": {
		lat: -17.7333,
		lng: 168.3
	},
	"Pacific/Niue": {
		lat: -19.05,
		lng: -169.8667
	},
	"Pacific/Cook_Islands": {
		lat: -21.2333,
		lng: -159.7667
	},
	"Pacific/Enderbury": {
		lat: -3.1,
		lng: -171.0833
	},
	"Pacific/Kiritimati": {
		lat: 1.8667,
		lng: -157.3333
	},
	"Pacific/Kwajalein": {
		lat: 8.7333,
		lng: 167.7333
	},
	"Pacific/Midway": {
		lat: 28.2096,
		lng: -177.3741
	},
	"Pacific/Wake": {
		lat: 19.29,
		lng: 166.6167
	},
	"Pacific/Palau": {
		lat: 7.5,
		lng: 134.5
	},
	"Pacific/Chuuk": {
		lat: 7.4167,
		lng: 151.7833
	},
	"Pacific/Pohnpei": {
		lat: 6.9167,
		lng: 158.1833
	},
	"Pacific/Kosrae": {
		lat: 5.3167,
		lng: 162.9833
	},
	"Pacific/Tongatapu": {
		lat: -21.2,
		lng: -175.2
	},
	"Pacific/Apia": {
		lat: -13.8333,
		lng: -171.75
	},
	"Pacific/Nauru": {
		lat: -.5477,
		lng: 166.9209
	},
	"Pacific/Marquesas": {
		lat: -9,
		lng: -139.6667
	},
	"Pacific/Pitcairn": {
		lat: -25.0667,
		lng: -130.1
	},
	"Pacific/Gambier": {
		lat: -23.0833,
		lng: -134.9667
	},
	"Pacific/Galapagos": {
		lat: -.8,
		lng: -89.4
	},
	"Pacific/Easter": {
		lat: -27.1127,
		lng: -109.3497
	},
	"Pacific/Norfolk": {
		lat: -29.0333,
		lng: 167.95
	},
	"Pacific/Fakaofo": {
		lat: -9.3667,
		lng: -171.2333
	},
	"Pacific/Rarotonga": {
		lat: -21.2333,
		lng: -159.7667
	},
	"Pacific/Auckland": {
		lat: -36.8485,
		lng: 174.7633
	},
	"Pacific/Chatham": {
		lat: -43.95,
		lng: -176.55
	},
	"Africa/Cairo": {
		lat: 30.0444,
		lng: 31.2357
	},
	"Africa/Lagos": {
		lat: 6.5244,
		lng: 3.3792
	},
	"Africa/Nairobi": {
		lat: -1.2921,
		lng: 36.8219
	},
	"Africa/Johannesburg": {
		lat: -26.2041,
		lng: 28.0473
	},
	"Africa/Casablanca": {
		lat: 33.5731,
		lng: -7.5898
	},
	"Africa/Tunis": {
		lat: 36.8065,
		lng: 10.1815
	},
	"Africa/Algiers": {
		lat: 36.7372,
		lng: 3.0865
	},
	"Africa/Tripoli": {
		lat: 32.8872,
		lng: 13.1913
	},
	"Africa/Khartoum": {
		lat: 15.5007,
		lng: 32.5599
	},
	"Africa/Addis_Ababa": {
		lat: 9.032,
		lng: 38.7446
	},
	"Africa/Dar_es_Salaam": {
		lat: -6.7924,
		lng: 39.2083
	},
	"Africa/Kampala": {
		lat: .3476,
		lng: 32.5825
	},
	"Africa/Accra": {
		lat: 5.6037,
		lng: -.187
	},
	"Africa/Dakar": {
		lat: 14.7167,
		lng: -17.4677
	},
	"Africa/Bamako": {
		lat: 12.65,
		lng: -8
	},
	"Africa/Abidjan": {
		lat: 5.3167,
		lng: -4.0333
	},
	"Africa/Douala": {
		lat: 4.0511,
		lng: 9.7679
	},
	"Africa/Luanda": {
		lat: -8.839,
		lng: 13.2894
	},
	"Africa/Maputo": {
		lat: -25.9692,
		lng: 32.5732
	},
	"Africa/Harare": {
		lat: -17.8252,
		lng: 31.0335
	},
	"Africa/Lusaka": {
		lat: -15.3875,
		lng: 28.3228
	},
	"Africa/Windhoek": {
		lat: -22.5609,
		lng: 17.0658
	},
	"Africa/Monrovia": {
		lat: 6.3005,
		lng: -10.7969
	},
	"Africa/Freetown": {
		lat: 8.4657,
		lng: -13.2317
	},
	"Africa/Niamey": {
		lat: 13.5117,
		lng: 2.1251
	},
	"Africa/Nouakchott": {
		lat: 18.0735,
		lng: -15.9582
	},
	"Africa/Porto-Novo": {
		lat: 6.4969,
		lng: 2.6283
	},
	"Africa/Cotonou": {
		lat: 6.3654,
		lng: 2.4182
	},
	"Africa/Ouagadougou": {
		lat: 12.3714,
		lng: -1.5197
	},
	"Africa/Libreville": {
		lat: .3924,
		lng: 9.4534
	},
	"Africa/Brazzaville": {
		lat: -4.2634,
		lng: 15.2429
	},
	"Africa/Kinshasa": {
		lat: -4.325,
		lng: 15.3222
	},
	"Africa/Kigali": {
		lat: -1.9536,
		lng: 30.0606
	},
	"Africa/Bujumbura": {
		lat: -3.3614,
		lng: 29.3599
	},
	"Africa/Djibouti": {
		lat: 11.5721,
		lng: 43.1456
	},
	"Africa/Asmara": {
		lat: 15.3229,
		lng: 38.9251
	},
	"Africa/Mogadishu": {
		lat: 2.0469,
		lng: 45.3182
	},
	"Africa/Mbabane": {
		lat: -26.3054,
		lng: 31.1367
	},
	"Africa/Maseru": {
		lat: -29.3151,
		lng: 27.4869
	},
	"Africa/Gaborone": {
		lat: -24.6282,
		lng: 25.9231
	},
	"Africa/Blantyre": {
		lat: -15.7861,
		lng: 35.0058
	},
	"Africa/Ceuta": {
		lat: 35.888,
		lng: -5.3167
	},
	"Africa/El_Aaiun": {
		lat: 27.1536,
		lng: -13.2033
	},
	"Africa/Juba": {
		lat: 4.8594,
		lng: 31.5713
	},
	"Africa/Timbuktu": {
		lat: 16.7666,
		lng: -3.0026
	},
	"Africa/Bissau": {
		lat: 11.8636,
		lng: -15.5977
	},
	"Africa/Malabo": {
		lat: 3.75,
		lng: 8.7667
	},
	"Africa/Lubumbashi": {
		lat: -11.6876,
		lng: 27.8394
	},
	"Africa/Bangui": {
		lat: 4.3947,
		lng: 18.5582
	},
	"Africa/Ndjamena": {
		lat: 12.1134,
		lng: 15.0491
	},
	"Africa/Lome": {
		lat: 6.1725,
		lng: 1.2314
	},
	"Africa/Banjul": {
		lat: 13.4549,
		lng: -16.579
	},
	"Africa/Asmera": {
		lat: 15.3229,
		lng: 38.9251
	},
	"Antarctica/Casey": {
		lat: -66.2833,
		lng: 110.5333
	},
	"Antarctica/Davis": {
		lat: -69.3833,
		lng: 76.3667
	},
	"Antarctica/DumontDUrville": {
		lat: -66.6667,
		lng: 140.0167
	},
	"Antarctica/Mawson": {
		lat: -67.6,
		lng: 62.8667
	},
	"Antarctica/McMurdo": {
		lat: -77.85,
		lng: 166.6667
	},
	"Antarctica/Palmer": {
		lat: -64.7667,
		lng: -64.05
	},
	"Antarctica/Rothera": {
		lat: -67.5667,
		lng: -68.1333
	},
	"Antarctica/Syowa": {
		lat: -69,
		lng: 39.5833
	},
	"Antarctica/Troll": {
		lat: -72.0167,
		lng: 2.5333
	},
	"Antarctica/Vostok": {
		lat: -78.4667,
		lng: 106.8333
	},
	"Atlantic/Azores": {
		lat: 37.7412,
		lng: -25.6756
	},
	"Atlantic/Bermuda": {
		lat: 32.3078,
		lng: -64.7505
	},
	"Atlantic/Canary": {
		lat: 28.1248,
		lng: -15.43
	},
	"Atlantic/Cape_Verde": {
		lat: 14.9333,
		lng: -23.5133
	},
	"Atlantic/Faeroe": {
		lat: 62.012,
		lng: -6.7833
	},
	"Atlantic/Faroe": {
		lat: 62.012,
		lng: -6.7833
	},
	"Atlantic/Jan_Mayen": {
		lat: 70.9861,
		lng: -8.4944
	},
	"Atlantic/Madeira": {
		lat: 32.6669,
		lng: -16.9241
	},
	"Atlantic/Reykjavik": {
		lat: 64.1466,
		lng: -21.9426
	},
	"Atlantic/South_Georgia": {
		lat: -54.2811,
		lng: -36.5083
	},
	"Atlantic/St_Helena": {
		lat: -15.9333,
		lng: -5.7
	},
	"Atlantic/Stanley": {
		lat: -51.6967,
		lng: -57.8517
	},
	"Indian/Antananarivo": {
		lat: -18.8792,
		lng: 47.5079
	},
	"Indian/Chagos": {
		lat: -6,
		lng: 71.5
	},
	"Indian/Christmas": {
		lat: -10.4167,
		lng: 105.7167
	},
	"Indian/Cocos": {
		lat: -12.1167,
		lng: 96.9
	},
	"Indian/Comoro": {
		lat: -11.6,
		lng: 43.35
	},
	"Indian/Kerguelen": {
		lat: -49.35,
		lng: 70.2167
	},
	"Indian/Mahe": {
		lat: -4.6843,
		lng: 55.4783
	},
	"Indian/Maldives": {
		lat: 4.1755,
		lng: 73.5093
	},
	"Indian/Mauritius": {
		lat: -20.3484,
		lng: 57.5522
	},
	"Indian/Mayotte": {
		lat: -12.7833,
		lng: 45.25
	},
	"Indian/Reunion": {
		lat: -21.1151,
		lng: 55.5364
	},
	"Arctic/Longyearbyen": {
		lat: 78.2232,
		lng: 15.6267
	}
};
function k(e) {
	let t = D.find((t) => t.tz === e);
	if (t) return {
		lat: t.lat,
		lng: t.lng
	};
	let n = O[e];
	return n ? {
		lat: n.lat,
		lng: n.lng
	} : {
		lat: 0,
		lng: 0
	};
}
function A(e, t = new Date()) {
	try {
		let n = new Intl.DateTimeFormat("en-US", {
			timeZone: e,
			hour12: !1,
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit"
		}).formatToParts(t), r = {};
		for (let e of n) e.type !== "literal" && (r[e.type] = parseInt(e.value, 10));
		r.hour === 24 && (r.hour = 0);
		let i = Date.UTC(r.year, r.month - 1, r.day, r.hour, r.minute, r.second);
		return Math.round((i - t.getTime()) / 6e4);
	} catch {
		return 0;
	}
}
function j(e, t, n, r) {
	return {
		x: (t + 180) / 360 * n,
		y: (90 - e) / 180 * r
	};
}
function ee(e, t) {
	try {
		return new Intl.DateTimeFormat(void 0, {
			timeZone: t,
			hour: "numeric",
			minute: "2-digit",
			hour12: !0
		}).format(e);
	} catch {
		return e.toLocaleTimeString();
	}
}
function te(e, t) {
	try {
		return new Intl.DateTimeFormat(void 0, {
			timeZone: t,
			hour: "numeric",
			minute: "2-digit",
			second: "2-digit",
			hour12: !0
		}).format(e);
	} catch {
		return e.toLocaleTimeString();
	}
}
function M(e, t = new Date()) {
	let n = A(e, t), r = n >= 0 ? "+" : "-", i = Math.abs(n), a = Math.floor(i / 60), o = i % 60;
	return `UTC${r}${a.toString().padStart(2, "0")}:${o.toString().padStart(2, "0")}`;
}
function N(e, t, n) {
	return e <= 0 || n <= 0 ? 0 : ((t / e) ** (1 / n) - 1) * 100;
}
function P(e, t, n, r, i, a, o, s, c, l, u) {
	let d = e * t / 100, f = e - d, p = n / 12 / 100, m = r * 12, h = p === 0 ? f / m : f * p * (1 + p) ** +m / ((1 + p) ** +m - 1), g = f, _ = d, v = 0;
	for (let t = 1; t <= u; t++) {
		let n = e * (1 + s / 100) ** (t - 1), r = n * i / 100, u = a, d = n * o / 100;
		_ += h * 12 + r + u + d;
		let f = c * 12 * (1 + l / 100) ** (t - 1);
		v += f;
		for (let e = 0; e < 12; e++) {
			let e = h - g * p;
			g -= e;
		}
	}
	g = Math.max(0, g);
	let y = e * (1 + s / 100) ** u, b = y - g, x = _ - b, S = v - x;
	return {
		downPayment: d,
		loan: f,
		monthlyMortgage: h,
		homeValueAtSale: y,
		remainingBalance: g,
		netProceeds: b,
		totalBuyCost: _,
		totalRentCost: v,
		netBuyCost: x,
		savings: S,
		recommendation: S > 0 ? "buy" : "rent"
	};
}
function F(e, t, n, r, i) {
	let a = e / 12, o = a * .28, s = a * .36, c = Math.max(0, s - t), l = Math.min(o, c), u = r / 12 / 100, d = i * 12, f = u === 0 ? l * d : l * ((1 + u) ** +d - 1) / (u * (1 + u) ** +d);
	return {
		monthlyIncome: a,
		maxHousingPmt: o,
		maxTotalDebtPmt: s,
		maxMortgagePmt: l,
		maxLoan: f,
		maxHomePrice: f + n,
		within28: l <= o,
		within36: l + t <= s
	};
}
function I(e, t, n, r, i, a, o) {
	let s = e * t / 100, c = e - s, l = n / 12 / 100, u = o * 12, d = l === 0 ? c / u : c * l * (1 + l) ** +u / ((1 + l) ** +u - 1), f = d * 12, p = r * 12 - i, m = e > 0 ? p / e * 100 : 0, h = p - f, g = s > 0 ? h / s * 100 : 0, _ = o * 12, v = c, y = l;
	for (let e = 0; e < _; e++) {
		let e = d - v * y;
		v -= e;
	}
	v = Math.max(0, v);
	let b = e * (1 + a / 100) ** o, x = b - v, S = h * o, C = S + x - s, w = s > 0 ? C / s * 100 : 0, T = o > 0 && s > 0 ? ((1 + w / 100) ** (1 / o) - 1) * 100 : 0;
	return {
		downPayment: s,
		loan: c,
		monthlyMortgage: d,
		annualDebtService: f,
		noi: p,
		capRate: m,
		annualCashFlow: h,
		cashOnCash: g,
		homeValueAtSale: b,
		remainingBalance: v,
		netProceeds: x,
		totalCashFlow: S,
		totalReturn: C,
		totalRoi: w,
		annualizedRoi: T
	};
}
function L(e, t, n) {
	let r = e.map((e) => ({ ...e }));
	r.sort(n);
	let i = 0, a = 0, o = 0, s = [];
	for (; r.some((e) => e.balance > .01) && i < 1200;) {
		i++;
		let e = t;
		for (let e of r) {
			if (e.balance <= 0) continue;
			let t = e.balance * e.apr / 12 / 100;
			e.balance += t, a += t;
		}
		for (let e of r) {
			if (e.balance <= 0) continue;
			let t = Math.min(e.minPayment, e.balance);
			e.balance -= t, o += t;
		}
		for (let t of r) {
			if (t.balance <= 0) {
				s.includes(t.name) || s.push(t.name);
				continue;
			}
			if (e <= 0) break;
			let n = Math.min(e, t.balance);
			t.balance -= n, o += n, e -= n;
		}
	}
	for (let e of r) s.includes(e.name) || s.push(e.name);
	return {
		monthsToPayoff: i,
		totalInterest: a,
		totalPaid: o,
		payoffOrder: s
	};
}
function R(e, t = 0) {
	let n = L(e, t, (e, t) => t.apr - e.apr), r = L(e, t, (e, t) => e.balance - t.balance);
	return {
		avalanche: n,
		snowball: r,
		recommended: n.totalInterest <= r.totalInterest ? "avalanche" : "snowball"
	};
}
function z(e, t) {
	return { realReturn: ((1 + e / 100) / (1 + t / 100) - 1) * 100 };
}
function B(e, t) {
	let n = e / 2.54, r = Math.max(0, n - 60), i, a, o;
	t === "male" ? (i = 50 + 2.3 * r, a = 48 + 2.7 * r, o = 52 + 1.9 * r) : (i = 45.5 + 2.3 * r, a = 45.5 + 2.2 * r, o = 49 + 1.7 * r);
	let s = [
		i,
		a,
		o
	], c = s.reduce((e, t) => e + t, 0) / s.length, l = s.reduce((e, t) => e + (t - c) ** 2, 0) / Math.max(1, s.length - 1), u = Math.sqrt(l), d = {
		low: c - 2 * u,
		high: c + 2 * u
	};
	return {
		devine: i,
		hamwi: a,
		robinson: o,
		average: c,
		sd: u,
		sdRange: d
	};
}
function V(e, t, n, r, i, a, o, s = .5) {
	let { bmr: c, tdee: l } = p(n, r, e, t, i), u = Math.min(1.5, Math.max(.1, s)), d = e * u / 100, f = d * 7700 / 7, m = l;
	a === "lose" ? m -= f : a === "gain" && (m += f);
	let h = r === "female" ? 1200 : 1500;
	m = Math.max(m, h), m = Math.max(m, c * .9);
	let g = {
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
	}[o], _ = m * g.protein / 100 / 4, v = m * g.carbs / 100 / 4, y = m * g.fat / 100 / 9;
	return {
		bmr: c,
		tdee: l,
		weeklyRatePct: u,
		weeklyWeightChangeKg: d,
		dailyCalorieChange: f,
		targetCalories: m,
		protein: _,
		carbs: v,
		fat: y,
		split: g,
		floorApplied: m === Math.max(l + (a === "lose" ? -f : a === "gain" ? f : 0), h)
	};
}
function H(e, t, n = new Date()) {
	let r = A(e, n), i = A(t, n), a = (i - r) / 60, o = Math.abs(a);
	return {
		fromOffset: r,
		toOffset: i,
		diffHours: a,
		absHours: o,
		recoveryDays: Math.ceil(o),
		direction: a > 0 ? "east" : a < 0 ? "west" : "none"
	};
}
var U = [
	{
		country: "United States",
		code: "US",
		custom: "expected",
		rateRange: [15, 25],
		notes: "Tipping is expected at sit-down restaurants; 15–25% is standard."
	},
	{
		country: "Canada",
		code: "CA",
		custom: "expected",
		rateRange: [15, 20],
		notes: "Similar to the US; 15–20% is standard."
	},
	{
		country: "Mexico",
		code: "MX",
		custom: "common",
		rateRange: [10, 15],
		notes: "10–15% is typical; often added automatically for large groups."
	},
	{
		country: "United Kingdom",
		code: "GB",
		custom: "optional",
		rateRange: [10, 12.5],
		notes: "10–12.5% is common; check if service is already included."
	},
	{
		country: "Ireland",
		code: "IE",
		custom: "optional",
		rateRange: [10, 15],
		notes: "10–15% for good service; not strictly required."
	},
	{
		country: "France",
		code: "FR",
		custom: "service_included",
		rateRange: null,
		notes: "Service is included by law (\"service compris\"); round up for good service."
	},
	{
		country: "Germany",
		code: "DE",
		custom: "common",
		rateRange: [5, 10],
		notes: "Round up the bill; 5–10% for good service."
	},
	{
		country: "Italy",
		code: "IT",
		custom: "optional",
		rateRange: null,
		notes: "Service is usually included; round up or leave small change."
	},
	{
		country: "Spain",
		code: "ES",
		custom: "optional",
		rateRange: [5, 10],
		notes: "Small change is appreciated; not expected in tapas bars."
	},
	{
		country: "Portugal",
		code: "PT",
		custom: "optional",
		rateRange: [5, 10],
		notes: "5–10% is appreciated for good service."
	},
	{
		country: "Netherlands",
		code: "NL",
		custom: "optional",
		rateRange: [5, 10],
		notes: "Round up the bill; 5–10% for exceptional service."
	},
	{
		country: "Belgium",
		code: "BE",
		custom: "optional",
		rateRange: [5, 10],
		notes: "Round up; 5–10% for good service."
	},
	{
		country: "Switzerland",
		code: "CH",
		custom: "service_included",
		rateRange: null,
		notes: "Service is included by law; round up for excellent service."
	},
	{
		country: "Austria",
		code: "AT",
		custom: "common",
		rateRange: [5, 10],
		notes: "Round up; 5–10% for good service."
	},
	{
		country: "Greece",
		code: "GR",
		custom: "optional",
		rateRange: [5, 10],
		notes: "Round up; 5–10% appreciated."
	},
	{
		country: "Sweden",
		code: "SE",
		custom: "service_included",
		rateRange: null,
		notes: "Service is included; round up if you wish."
	},
	{
		country: "Denmark",
		code: "DK",
		custom: "service_included",
		rateRange: null,
		notes: "Service is included; round up for good service."
	},
	{
		country: "Norway",
		code: "NO",
		custom: "service_included",
		rateRange: null,
		notes: "Service is included; round up if you wish."
	},
	{
		country: "Japan",
		code: "JP",
		custom: "not_expected",
		rateRange: null,
		notes: "Tipping is not part of the culture; can be considered rude."
	},
	{
		country: "South Korea",
		code: "KR",
		custom: "not_expected",
		rateRange: null,
		notes: "Tipping is not customary; service charge is included."
	},
	{
		country: "China",
		code: "CN",
		custom: "not_expected",
		rateRange: null,
		notes: "Not expected; some hotels may accept tips."
	},
	{
		country: "India",
		code: "IN",
		custom: "common",
		rateRange: [5, 10],
		notes: "5–10% is common; some restaurants add a service charge."
	},
	{
		country: "Australia",
		code: "AU",
		custom: "optional",
		rateRange: [10, 15],
		notes: "Not required; 10–15% for exceptional service."
	},
	{
		country: "New Zealand",
		code: "NZ",
		custom: "optional",
		rateRange: [10, 15],
		notes: "Not expected; round up or 10% for great service."
	},
	{
		country: "Brazil",
		code: "BR",
		custom: "common",
		rateRange: [10, 10],
		notes: "10% is standard and often added to the bill."
	},
	{
		country: "Argentina",
		code: "AR",
		custom: "common",
		rateRange: [10, 15],
		notes: "10–15% is customary."
	},
	{
		country: "South Africa",
		code: "ZA",
		custom: "common",
		rateRange: [10, 15],
		notes: "10–15% is standard; tip in cash when possible."
	},
	{
		country: "Egypt",
		code: "EG",
		custom: "common",
		rateRange: [10, 15],
		notes: "10–15% is expected in restaurants."
	},
	{
		country: "Turkey",
		code: "TR",
		custom: "common",
		rateRange: [10, 15],
		notes: "10–15% is customary; round up for small bills."
	},
	{
		country: "Russia",
		code: "RU",
		custom: "common",
		rateRange: [10, 15],
		notes: "10–15% is customary for good service."
	},
	{
		country: "UAE",
		code: "AE",
		custom: "common",
		rateRange: [10, 15],
		notes: "10–15% is customary; service charge often included."
	},
	{
		country: "Thailand",
		code: "TH",
		custom: "optional",
		rateRange: [10, 15],
		notes: "Not required; 10–15% appreciated in upscale restaurants."
	}
];
function W(e, t) {
	for (e = Math.abs(e), t = Math.abs(t); t;) [e, t] = [t, e % t];
	return e || 1;
}
function G(e) {
	if (e.denominator === 0) return {
		numerator: 0,
		denominator: 0
	};
	let t = W(e.numerator, e.denominator), n = e.numerator / t, r = e.denominator / t;
	return r < 0 ? {
		numerator: -n,
		denominator: -r
	} : {
		numerator: n,
		denominator: r
	};
}
function K(e, t) {
	return G({
		numerator: e.numerator * t.denominator + t.numerator * e.denominator,
		denominator: e.denominator * t.denominator
	});
}
function q(e, t) {
	return G({
		numerator: e.numerator * t.denominator - t.numerator * e.denominator,
		denominator: e.denominator * t.denominator
	});
}
function J(e, t) {
	return G({
		numerator: e.numerator * t.numerator,
		denominator: e.denominator * t.denominator
	});
}
function Y(e, t) {
	return t.numerator === 0 ? {
		numerator: 0,
		denominator: 0
	} : G({
		numerator: e.numerator * t.denominator,
		denominator: e.denominator * t.numerator
	});
}
var X = 29.530588853, Z = 2451550.1;
function ne(e) {
	return e.getTime() / 864e5 + 2440587.5;
}
function Q(e) {
	let t = ((ne(e) - Z) / X % 1 + 1) % 1, n = t * X, r = t * 360, i = r * Math.PI / 180, a = (1 - Math.cos(i)) / 2, o = r < 180, s;
	s = n < 1.84566 ? "New Moon" : n < 5.53699 ? "Waxing Crescent" : n < 9.22831 ? "First Quarter" : n < 12.91963 ? "Waxing Gibbous" : n < 16.61096 ? "Full Moon" : n < 20.30228 ? "Waning Gibbous" : n < 23.99361 ? "Last Quarter" : n < 27.68493 ? "Waning Crescent" : "New Moon";
	let c = (1 - t) * X, l = (.5 - t) * X;
	return l < 0 && (l += X), {
		age: n,
		phaseFraction: t,
		illumination: a,
		phaseName: s,
		daysToNewMoon: c,
		daysToFullMoon: l,
		elongation: r,
		isWaxing: o
	};
}
function re(e, t = 6) {
	let n = [], r = [
		"New Moon",
		"First Quarter",
		"Full Moon",
		"Last Quarter"
	], i = [
		"New Moon — darkest sky, best for stargazing",
		"First Quarter — half illuminated, rising afternoon",
		"Full Moon — fully illuminated, rising at sunset",
		"Last Quarter — half illuminated, rising midnight"
	], a = Q(e).phaseFraction, o = new Date(e);
	for (let e = 0; e < t; e++) {
		let e = Math.floor(a / .25) + 1, t = e * .25, s = (t - a) * X;
		o = new Date(o.getTime() + s * 864e5);
		let c = e % 4;
		n.push({
			date: new Date(o),
			name: r[c],
			description: i[c]
		}), a = t;
	}
	return n;
}
function ie(e, t, n) {
	let r = Q(e).elongation / 360 * 24 * 60, i = Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), 12, 0, 0) + r * 6e4, a = new Date(i - 216e5), o = new Date(i + 216e5), s = n / 15 * 60 * 6e4, c = new Date(a.getTime() + s), l = new Date(o.getTime() + s), u = Math.abs(t) < 66.5;
	return {
		rise: u ? c : null,
		set: u ? l : null,
		isVisible: u
	};
}
var $ = {
	"America/New_York": 40,
	"America/Chicago": 41,
	"America/Denver": 40,
	"America/Los_Angeles": 34,
	"America/Toronto": 43,
	"America/Vancouver": 49,
	"America/Anchorage": 61,
	"America/Halifax": 44,
	"America/Mexico_City": 19,
	"America/Sao_Paulo": -23,
	"America/Buenos_Aires": -34,
	"America/Lima": -12,
	"America/Bogota": 4,
	"America/Santiago": -33,
	"Europe/London": 51,
	"Europe/Paris": 48,
	"Europe/Berlin": 52,
	"Europe/Madrid": 40,
	"Europe/Rome": 41,
	"Europe/Lisbon": 38,
	"Europe/Amsterdam": 52,
	"Europe/Brussels": 50,
	"Europe/Vienna": 48,
	"Europe/Stockholm": 59,
	"Europe/Oslo": 59,
	"Europe/Copenhagen": 55,
	"Europe/Helsinki": 60,
	"Europe/Dublin": 53,
	"Europe/Athens": 37,
	"Europe/Warsaw": 52,
	"Europe/Prague": 50,
	"Europe/Budapest": 47,
	"Europe/Moscow": 55,
	"Europe/Istanbul": 41,
	"Europe/Zurich": 47,
	"Asia/Kolkata": 22,
	"Asia/Calcutta": 22,
	"Asia/Dubai": 25,
	"Asia/Tehran": 35,
	"Asia/Karachi": 25,
	"Asia/Dhaka": 24,
	"Asia/Colombo": 7,
	"Asia/Bangkok": 13,
	"Asia/Jakarta": -6,
	"Asia/Manila": 14,
	"Asia/Singapore": 1,
	"Asia/Kuala_Lumpur": 3,
	"Asia/Hong_Kong": 22,
	"Asia/Taipei": 25,
	"Asia/Seoul": 37,
	"Asia/Tokyo": 35,
	"Asia/Shanghai": 31,
	"Asia/Beijing": 39,
	"Asia/Kathmandu": 27,
	"Asia/Yangon": 17,
	"Asia/Tashkent": 41,
	"Asia/Almaty": 43,
	"Asia/Riyadh": 24,
	"Asia/Jerusalem": 31,
	"Asia/Beirut": 33,
	"Asia/Baghdad": 33,
	"Asia/Kuwait": 29,
	"Asia/Qatar": 25,
	"Africa/Cairo": 30,
	"Africa/Lagos": 6,
	"Africa/Nairobi": -1,
	"Africa/Johannesburg": -26,
	"Africa/Casablanca": 33,
	"Africa/Accra": 5,
	"Africa/Addis_Ababa": 9,
	"Africa/Algiers": 36,
	"Africa/Tunis": 36,
	"Africa/Dakar": 14,
	"Australia/Sydney": -33,
	"Australia/Melbourne": -37,
	"Australia/Brisbane": -27,
	"Australia/Perth": -31,
	"Pacific/Auckland": -36,
	"Pacific/Honolulu": 21,
	"Pacific/Fiji": -18,
	"Pacific/Guam": 13,
	UTC: 0,
	"Etc/UTC": 0,
	GMT: 0,
	"Etc/GMT": 0
};
function ae(e) {
	if (!e) return 0;
	if ($[e] !== void 0) return $[e];
	for (let t of Object.keys($)) if (e.startsWith(t + "/") || e.startsWith(t.split("/")[0] + "/")) {
		let e = t.split("/")[0], n = Object.keys($).find((t) => t.startsWith(e + "/"));
		if (n) return $[n];
	}
	return 0;
}
function oe() {
	return -new Date().getTimezoneOffset() / 60 * 15;
}
export { re as $, H as A, j as B, q as C, B as D, F as E, n as F, k as G, z as H, w as I, _ as J, t as K, v as L, x as M, Q as N, d as O, ie as P, A as Q, c as R, J as S, l as T, i as U, I as V, P as W, ae as X, G as Y, oe as Z, M as _, m as a, K as b, f as c, N as d, y as et, b as f, u as g, h, T as i, V as j, s as k, p as l, R as m, D as n, o, E as p, a as q, U as r, r as s, e as t, C as u, ee as v, g as w, Y as x, te as y, S as z };
