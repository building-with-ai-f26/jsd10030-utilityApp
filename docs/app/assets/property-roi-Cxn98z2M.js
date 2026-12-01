import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { _ as r, a as i, g as a, v as o } from "./calc-DSVK-0NG.js";
import { t as s } from "./preferred-currency-B3-nUSZc.js";
import { a as c, i as l, n as u, r as d, t as f } from "./primitives-Cu4slWPr.js";
import { t as p } from "./currency-select-DdpBPU4e.js";
import { t as m } from "./reset-button-CoFf9SFk.js";
import { r as h } from "./catalog-DNQ9JyP7.js";
// catalog/lib/property-roi.js
function g(e, t) {
	return e === 0 ? t : -Math.expm1(-t * Math.log1p(e)) / e;
}
function _(e) {
	let t = e * 12, n = Math.round(t);
	return !Number.isSafeInteger(n) || Math.abs(t - n) > 1e-8 ? NaN : n;
}
function v(e, t, n, r, i, a, o, s = 30) {
	if (![
		e,
		t,
		r,
		i,
		a,
		o
	].every(Number.isFinite) || e <= 0 || t < 0 || t > 100 || r < 0 || i < 0 || a < -100 || o <= 0) return null;
	let c = _(o);
	if (!(c >= 1)) return null;
	let l = t / 100 * e, u = e - l, d = 0, f = 0, p = 0, m = 0;
	if (u > 0) {
		let e = _(s);
		if (!Number.isFinite(n) || n < 0 || !(e >= 1)) return null;
		let t = n / 1200;
		d = u / g(t, e);
		let r = Math.min(c, e);
		m = d * r, f = d * Math.min(12, e);
		let i = e - r;
		p = Math.min(u, d * g(t, i));
	}
	let h = r * 12 - i, v = h - f, y = h / e * 100, b = e * (1 + a / 100) ** (c / 12), x = c / 12 * h - m, S = b - p, C = S + x, w = C - l, T = l > 0 ? v / l * 100 : null, E = l > 0 ? w / l * 100 : null, D = l > 0 && C >= 0 ? ((C / l) ** (12 / c) - 1) * 100 : null, O = {
		downPayment: l,
		loan: u,
		monthlyMortgage: d,
		annualDebtService: f,
		noi: h,
		capRate: y,
		annualCashFlow: v,
		cashOnCash: T,
		homeValueAtSale: b,
		remainingBalance: p,
		netProceeds: S,
		totalCashFlow: x,
		totalReturn: w,
		totalRoi: E,
		annualizedRoi: D
	};
	return Object.values(O).every((e) => e === null || Number.isFinite(e)) ? O : null;
}
// catalog/components/calculators/property-roi.tsx
var y = e(t(), 1), b = n();
function x(e) {
	return e === null ? "N/A" : `${i(e, 2)}%`;
}
function S() {
	let [e, t] = y.useState("400000"), [n, i] = y.useState("25"), [g, _] = y.useState("6.5"), [S, C] = y.useState("30"), [w, T] = y.useState("2400"), [E, D] = y.useState("6000"), [O, k] = y.useState("3"), [A, j] = y.useState("10"), [M, N] = y.useState(() => s("USD")), P = () => {
		t("400000"), i("25"), _("6.5"), C("30"), T("2400"), D("6000"), k("3"), j("10"), N(s("USD"));
	}, F = v(Number.parseFloat(e), Number.parseFloat(n), Number.parseFloat(g), Number.parseFloat(w), Number.parseFloat(E), Number.parseFloat(O), Number.parseFloat(A), Number.parseFloat(S));
	return (0, b.jsxs)(u, {
		className: "palm-page-enter p-5",
		children: [
			(0, b.jsx)(c, {
				kicker: "Finance",
				children: (0, b.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, b.jsx)(h, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Property ROI",
						(0, b.jsx)(m, {
							onClick: P,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, b.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Estimate returns with flat rent and operating expenses. Mortgage payments cover principal and interest. The estimate excludes purchase and sale fees and income taxes."
			}),
			(0, b.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, b.jsx)(f, {
						label: "Purchase Price",
						prefix: r(M),
						flag: a(M),
						value: e,
						onChange: t
					}),
					(0, b.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, b.jsx)(f, {
							label: "Down Payment",
							suffix: "%",
							value: n,
							onChange: i
						}), Number.parseFloat(n) !== 100 && (0, b.jsxs)(b.Fragment, { children: [(0, b.jsx)(f, {
							label: "Mortgage Rate",
							suffix: "% p.a.",
							value: g,
							onChange: _
						}), (0, b.jsx)(f, {
							label: "Mortgage Term",
							suffix: "years",
							value: S,
							onChange: C
						})] })]
					}),
					(0, b.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, b.jsx)(f, {
							label: "Monthly Rent",
							prefix: r(M),
							flag: a(M),
							value: w,
							onChange: T
						}), (0, b.jsx)(f, {
							label: "Annual Expenses",
							prefix: r(M),
							flag: a(M),
							value: E,
							onChange: D
						})]
					}),
					(0, b.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, b.jsx)(f, {
							label: "Appreciation",
							suffix: "%/yr",
							value: O,
							onChange: k
						}), (0, b.jsx)(f, {
							label: "Hold Period",
							suffix: "years",
							value: A,
							onChange: j
						})]
					}),
					(0, b.jsx)(p, {
						value: M,
						onChange: N
					})
				]
			}),
			F ? (0, b.jsxs)("div", {
				className: "mt-5",
				children: [(0, b.jsx)(d, {
					label: F.totalRoi === null ? "Total Return" : "Total ROI",
					value: F.totalRoi === null ? o(F.totalReturn, M) : x(F.totalRoi),
					sub: `Held for ${A} ${Number(A) === 1 ? "year" : "years"}${F.loan > 0 ? ` · ${S}-year mortgage` : " · Cash purchase"}`
				}), (0, b.jsxs)("div", {
					className: "px-1",
					children: [
						(0, b.jsx)(l, {
							label: "Down Payment",
							value: o(F.downPayment, M)
						}),
						(0, b.jsx)(l, {
							label: "Loan Amount",
							value: o(F.loan, M)
						}),
						(0, b.jsx)(l, {
							label: "Monthly Mortgage",
							value: o(F.monthlyMortgage, M)
						}),
						(0, b.jsx)(l, {
							label: "First-Year Debt Service",
							value: o(F.annualDebtService, M)
						}),
						(0, b.jsx)(l, {
							label: "Annual Net Operating Income",
							value: o(F.noi, M)
						}),
						(0, b.jsx)(l, {
							label: "Cap Rate",
							value: x(F.capRate)
						}),
						(0, b.jsx)(l, {
							label: "First-Year Cash Flow",
							value: o(F.annualCashFlow, M)
						}),
						(0, b.jsx)(l, {
							label: "First-Year Cash-on-Cash",
							value: x(F.cashOnCash)
						}),
						(0, b.jsx)(l, {
							label: "Home Value at Sale",
							value: o(F.homeValueAtSale, M)
						}),
						(0, b.jsx)(l, {
							label: "Remaining Balance",
							value: o(F.remainingBalance, M)
						}),
						(0, b.jsx)(l, {
							label: "Net Sale Proceeds",
							value: o(F.netProceeds, M)
						}),
						(0, b.jsx)(l, {
							label: "Total Cash Flow",
							value: o(F.totalCashFlow, M)
						}),
						F.totalRoi !== null && (0, b.jsx)(l, {
							label: "Total Return",
							value: o(F.totalReturn, M)
						}),
						F.totalRoi === null && (0, b.jsx)(l, {
							label: "Total ROI",
							value: "N/A",
							sub: "No initial cash investment"
						}),
						(0, b.jsx)(l, {
							label: "Annualized ROI",
							value: x(F.annualizedRoi),
							sub: "Based on the ending value with accumulated cash flow held without reinvestment"
						})
					]
				})]
			}) : (0, b.jsx)("p", {
				role: "status",
				className: "mt-5 text-sm",
				children: "Enter a positive purchase price, 0–100% down, and positive periods in whole months (0.5 years is 6 months). Rent, expenses and mortgage rate must be zero or higher. Appreciation can be as low as −100%."
			})
		]
	});
}
export { S as PropertyRoiCalc };
