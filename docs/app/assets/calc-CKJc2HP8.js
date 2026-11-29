// catalog/lib/currencies.ts
var e = [
	{
		code: "USD",
		name: "US Dollar",
		symbol: "$",
		short: "$",
		flag: "🇺🇸"
	},
	{
		code: "EUR",
		name: "Euro",
		symbol: "€",
		short: "€",
		flag: "🇪🇺"
	},
	{
		code: "GBP",
		name: "British Pound",
		symbol: "£",
		short: "£",
		flag: "🇬🇧"
	},
	{
		code: "JPY",
		name: "Japanese Yen",
		symbol: "¥",
		short: "¥",
		flag: "🇯🇵"
	},
	{
		code: "CNY",
		name: "Chinese Yuan",
		symbol: "¥",
		short: "¥",
		flag: "🇨🇳"
	},
	{
		code: "INR",
		name: "Indian Rupee",
		symbol: "₹",
		short: "₹",
		flag: "🇮🇳"
	},
	{
		code: "AUD",
		name: "Australian Dollar",
		symbol: "A$",
		short: "A$",
		flag: "🇦🇺"
	},
	{
		code: "CAD",
		name: "Canadian Dollar",
		symbol: "C$",
		short: "C$",
		flag: "🇨🇦"
	},
	{
		code: "CHF",
		name: "Swiss Franc",
		symbol: "CHF",
		short: "CHF",
		flag: "🇨🇭"
	},
	{
		code: "HKD",
		name: "Hong Kong Dollar",
		symbol: "HK$",
		short: "HK$",
		flag: "🇭🇰"
	},
	{
		code: "SGD",
		name: "Singapore Dollar",
		symbol: "S$",
		short: "S$",
		flag: "🇸🇬"
	},
	{
		code: "NZD",
		name: "New Zealand Dollar",
		symbol: "NZ$",
		short: "NZ$",
		flag: "🇳🇿"
	},
	{
		code: "SEK",
		name: "Swedish Krona",
		symbol: "kr",
		short: "kr",
		flag: "🇸🇪"
	},
	{
		code: "NOK",
		name: "Norwegian Krone",
		symbol: "kr",
		short: "kr",
		flag: "🇳🇴"
	},
	{
		code: "DKK",
		name: "Danish Krone",
		symbol: "kr",
		short: "kr",
		flag: "🇩🇰"
	},
	{
		code: "ISK",
		name: "Icelandic Krona",
		symbol: "kr",
		short: "kr",
		flag: "🇮🇸"
	},
	{
		code: "KRW",
		name: "South Korean Won",
		symbol: "₩",
		short: "₩",
		flag: "🇰🇷"
	},
	{
		code: "THB",
		name: "Thai Baht",
		symbol: "฿",
		short: "฿",
		flag: "🇹🇭"
	},
	{
		code: "IDR",
		name: "Indonesian Rupiah",
		symbol: "Rp",
		short: "Rp",
		flag: "🇮🇩"
	},
	{
		code: "MYR",
		name: "Malaysian Ringgit",
		symbol: "RM",
		short: "RM",
		flag: "🇲🇾"
	},
	{
		code: "PHP",
		name: "Philippine Peso",
		symbol: "₱",
		short: "₱",
		flag: "🇵🇭"
	},
	{
		code: "VND",
		name: "Vietnamese Dong",
		symbol: "₫",
		short: "₫",
		flag: "🇻🇳"
	},
	{
		code: "AED",
		name: "UAE Dirham",
		symbol: "د.إ",
		short: "AED",
		flag: "🇦🇪"
	},
	{
		code: "SAR",
		name: "Saudi Riyal",
		symbol: "﷼",
		short: "SAR",
		flag: "🇸🇦"
	},
	{
		code: "QAR",
		name: "Qatari Riyal",
		symbol: "﷼",
		short: "QAR",
		flag: "🇶🇦"
	},
	{
		code: "KWD",
		name: "Kuwaiti Dinar",
		symbol: "د.ك",
		short: "KWD",
		flag: "🇰🇼"
	},
	{
		code: "BHD",
		name: "Bahraini Dinar",
		symbol: ".د.ب",
		short: "BHD",
		flag: "🇧🇭"
	},
	{
		code: "OMR",
		name: "Omani Rial",
		symbol: "﷼",
		short: "OMR",
		flag: "🇴🇲"
	},
	{
		code: "JOD",
		name: "Jordanian Dinar",
		symbol: "د.ا",
		short: "JOD",
		flag: "🇯🇴"
	},
	{
		code: "ILS",
		name: "Israeli Shekel",
		symbol: "₪",
		short: "₪",
		flag: "🇮🇱"
	},
	{
		code: "ZAR",
		name: "South African Rand",
		symbol: "R",
		short: "R",
		flag: "🇿🇦"
	},
	{
		code: "EGP",
		name: "Egyptian Pound",
		symbol: "£E",
		short: "E£",
		flag: "🇪🇬"
	},
	{
		code: "NGN",
		name: "Nigerian Naira",
		symbol: "₦",
		short: "₦",
		flag: "🇳🇬"
	},
	{
		code: "KES",
		name: "Kenyan Shilling",
		symbol: "KSh",
		short: "KSh",
		flag: "🇰🇪"
	},
	{
		code: "UGX",
		name: "Ugandan Shilling",
		symbol: "USh",
		short: "USh",
		flag: "🇺🇬"
	},
	{
		code: "TZS",
		name: "Tanzanian Shilling",
		symbol: "TSh",
		short: "TSh",
		flag: "🇹🇿"
	},
	{
		code: "GHS",
		name: "Ghanaian Cedi",
		symbol: "₵",
		short: "₵",
		flag: "🇬🇭"
	},
	{
		code: "ETB",
		name: "Ethiopian Birr",
		symbol: "Br",
		short: "Br",
		flag: "🇪🇹"
	},
	{
		code: "MAD",
		name: "Moroccan Dirham",
		symbol: "د.م.",
		short: "MAD",
		flag: "🇲🇦"
	},
	{
		code: "DZD",
		name: "Algerian Dinar",
		symbol: "د.ج",
		short: "DZD",
		flag: "🇩🇿"
	},
	{
		code: "TND",
		name: "Tunisian Dinar",
		symbol: "د.ت",
		short: "TND",
		flag: "🇹🇳"
	},
	{
		code: "MXN",
		name: "Mexican Peso",
		symbol: "$",
		short: "Mex$",
		flag: "🇲🇽"
	},
	{
		code: "BRL",
		name: "Brazilian Real",
		symbol: "R$",
		short: "R$",
		flag: "🇧🇷"
	},
	{
		code: "ARS",
		name: "Argentine Peso",
		symbol: "$",
		short: "Ar$",
		flag: "🇦🇷"
	},
	{
		code: "CLP",
		name: "Chilean Peso",
		symbol: "$",
		short: "CLP$",
		flag: "🇨🇱"
	},
	{
		code: "COP",
		name: "Colombian Peso",
		symbol: "$",
		short: "Col$",
		flag: "🇨🇴"
	},
	{
		code: "PEN",
		name: "Peruvian Sol",
		symbol: "S/",
		short: "S/",
		flag: "🇵🇪"
	},
	{
		code: "TRY",
		name: "Turkish Lira",
		symbol: "₺",
		short: "₺",
		flag: "🇹🇷"
	},
	{
		code: "RUB",
		name: "Russian Ruble",
		symbol: "₽",
		short: "₽",
		flag: "🇷🇺"
	},
	{
		code: "UAH",
		name: "Ukrainian Hryvnia",
		symbol: "₴",
		short: "₴",
		flag: "🇺🇦"
	},
	{
		code: "PLN",
		name: "Polish Zloty",
		symbol: "zł",
		short: "zł",
		flag: "🇵🇱"
	},
	{
		code: "CZK",
		name: "Czech Koruna",
		symbol: "Kč",
		short: "Kč",
		flag: "🇨🇿"
	},
	{
		code: "HUF",
		name: "Hungarian Forint",
		symbol: "Ft",
		short: "Ft",
		flag: "🇭🇺"
	},
	{
		code: "RON",
		name: "Romanian Leu",
		symbol: "lei",
		short: "lei",
		flag: "🇷🇴"
	},
	{
		code: "BGN",
		name: "Bulgarian Lev",
		symbol: "лв",
		short: "лв",
		flag: "🇧🇬"
	},
	{
		code: "HRK",
		name: "Croatian Kuna",
		symbol: "kn",
		short: "kn",
		flag: "🇭🇷"
	},
	{
		code: "KZT",
		name: "Kazakhstani Tenge",
		symbol: "₸",
		short: "₸",
		flag: "🇰🇿"
	},
	{
		code: "BYN",
		name: "Belarusian Ruble",
		symbol: "Br",
		short: "Br",
		flag: "🇧🇾"
	},
	{
		code: "GEL",
		name: "Georgian Lari",
		symbol: "₾",
		short: "₾",
		flag: "🇬🇪"
	},
	{
		code: "AMD",
		name: "Armenian Dram",
		symbol: "֏",
		short: "AMD",
		flag: "🇦🇲"
	},
	{
		code: "AZN",
		name: "Azerbaijani Manat",
		symbol: "₼",
		short: "AZN",
		flag: "🇦🇿"
	},
	{
		code: "UZS",
		name: "Uzbekistani Som",
		symbol: "soʻm",
		short: "UZS",
		flag: "🇺🇿"
	},
	{
		code: "PKR",
		name: "Pakistani Rupee",
		symbol: "₨",
		short: "PKR",
		flag: "🇵🇰"
	},
	{
		code: "BDT",
		name: "Bangladeshi Taka",
		symbol: "৳",
		short: "৳",
		flag: "🇧🇩"
	},
	{
		code: "LKR",
		name: "Sri Lankan Rupee",
		symbol: "Rs",
		short: "LKR",
		flag: "🇱🇰"
	},
	{
		code: "NPR",
		name: "Nepalese Rupee",
		symbol: "₨",
		short: "NPR",
		flag: "🇳🇵"
	}
], t = [
	{
		code: "BTC",
		name: "Bitcoin",
		symbol: "₿",
		short: "BTC",
		flag: "₿"
	},
	{
		code: "ETH",
		name: "Ethereum",
		symbol: "Ξ",
		short: "ETH",
		flag: "Ξ"
	},
	{
		code: "USDT",
		name: "Tether (USDT)",
		symbol: "₮",
		short: "USDT",
		flag: "₮"
	},
	{
		code: "BNB",
		name: "BNB",
		symbol: "B",
		short: "BNB",
		flag: "🟡"
	},
	{
		code: "SOL",
		name: "Solana",
		symbol: "◎",
		short: "SOL",
		flag: "◎"
	},
	{
		code: "XRP",
		name: "Ripple (XRP)",
		symbol: "✕",
		short: "XRP",
		flag: "✕"
	},
	{
		code: "USDC",
		name: "USD Coin",
		symbol: "$",
		short: "USDC",
		flag: "💵"
	},
	{
		code: "ADA",
		name: "Cardano",
		symbol: "₳",
		short: "ADA",
		flag: "₳"
	}
];
t.map((e) => ({
	value: e.code,
	label: `${e.flag} ${e.code} — ${e.name}`
}));
var n = new Set(t.map((e) => e.code));
function r(e) {
	return n.has(e);
}
var i = Object.fromEntries([...e, ...t].map((e) => [e.code, e]));
e.map((e) => ({
	value: e.code,
	label: `${e.flag} ${e.code} — ${e.name}`
}));
function a(e) {
	return i[e]?.flag ?? "🌐";
}
function o(e) {
	return i[e]?.short ?? "$";
}
function s(e, t = "USD", n = 4) {
	if (isFinite(e) || (e = 0), r(t)) return c(e, t, n);
	let i = Math.max(0, Math.min(4, n)), a, s = Math.abs(e);
	a = e === 0 || Number.isInteger(e) ? 0 : s >= 1 ? 2 : s >= .01 ? 3 : 4, a = Math.min(a, i);
	try {
		return new Intl.NumberFormat(void 0, {
			style: "currency",
			currency: t,
			maximumFractionDigits: a,
			minimumFractionDigits: 0
		}).format(e);
	} catch {
		return `${o(t)}${e.toFixed(a)}`;
	}
}
function c(e, t = "BTC", n = 4) {
	isFinite(e) || (e = 0);
	let r = Math.max(0, Math.min(4, n)), i = Math.abs(e), a;
	return a = e === 0 || Number.isInteger(e) ? 0 : i >= 1 ? 2 : i >= .01 ? 3 : 4, a = Math.min(a, r), `${o(t)} ${new Intl.NumberFormat(void 0, {
		maximumFractionDigits: a,
		minimumFractionDigits: 0
	}).format(e)}`;
}
// catalog/lib/calc.ts
function l(e, t = 5) {
	if (!isFinite(e) || e === 0) return 0;
	let n = Math.abs(e);
	if (Number.isInteger(e)) return 0;
	let r;
	return r = n >= 1e3 || n >= 1 ? 2 : n >= .01 ? 3 : 4, Math.min(r, t);
}
function u(e, t = 5) {
	if (!isFinite(e)) return "0";
	let n = l(e, Math.max(0, Math.min(5, t)));
	return new Intl.NumberFormat(void 0, {
		maximumFractionDigits: n,
		minimumFractionDigits: 0
	}).format(e);
}
function d(e, t, n, r) {
	let i = e * (1 + t / 100 / n) ** (n * r);
	return {
		amount: i,
		interest: i - e
	};
}
function f(e, t, n) {
	let r = e * t * n / 100;
	return {
		interest: r,
		amount: e + r
	};
}
function p(e, t, n) {
	let r = t / 12 / 100;
	if (r === 0) return {
		emi: e / n,
		totalInterest: 0,
		totalPayment: e,
		schedule: []
	};
	let i = e * r * (1 + r) ** +n / ((1 + r) ** +n - 1), a = i * n, o = a - e, s = e, c = [];
	for (let e = 1; e <= n && e <= 360; e++) {
		let t = s * r, n = i - t;
		s -= n, c.push({
			month: e,
			principal: n,
			interest: t,
			balance: Math.max(0, s)
		});
	}
	return {
		emi: i,
		totalInterest: o,
		totalPayment: a,
		schedule: c
	};
}
function m(e, t, n, r, i = .5) {
	let a = Math.max(0, e - t), o = a * i, s = n / 12 / 100, c = 0;
	return c = s === 0 ? o * r : o * ((1 + s) ** +r - 1) / (s * (1 + s) ** +r), {
		availableMonthly: a,
		maxEmi: o,
		maxPrincipal: c,
		totalPayment: o * r,
		totalInterest: o * r - c
	};
}
function h(e, t, n) {
	let r = e * t / 100, i = e + r;
	return {
		tipAmt: r,
		total: i,
		perPerson: n > 0 ? i / n : i,
		tipPerPerson: n > 0 ? r / n : r
	};
}
function g(e, t) {
	return e / 100 * t;
}
function _(e, t) {
	return t === 0 ? 0 : e / t * 100;
}
function v(e, t) {
	return e === 0 ? 0 : (t - e) / e * 100;
}
function y(e, t) {
	let n = e * t / 100;
	return {
		tax: n,
		total: e + n
	};
}
function b(e, t) {
	let n = e / (1 + t / 100);
	return {
		amount: n,
		tax: e - n
	};
}
function x(e, t, n, r) {
	let i = n / 12 / 100, a = t * (1 + i) ** +r, o = Math.max(0, e - a), s = 0;
	s = i === 0 ? o / r : o * i / ((1 + i) ** +r - 1);
	let c = s * r, l = e - t - c;
	return {
		pmt: s,
		totalContributions: c,
		interestEarned: l,
		fvOfPresent: a,
		projectedTotal: a + (i === 0 ? s * r : s * (((1 + i) ** +r - 1) / i))
	};
}
function S(e) {
	if (typeof e == "number") return isFinite(e) ? e : 0;
	let t = parseFloat(String(e).replace(/[^0-9.\-]/g, ""));
	return isFinite(t) ? t : 0;
}
export { a as _, u as a, v as c, f as d, h as f, i as g, e as h, b as i, g as l, t as m, d as n, m as o, _ as p, p as r, S as s, y as t, x as u, o as v, s as y };
