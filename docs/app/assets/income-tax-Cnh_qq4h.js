import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { y as r } from "./extra-BQd2TLMK.js";
import { a as i, g as a, h as o, m as s, o as c } from "./calc-DApcuf_b.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-zubUpOUD.js";
import { t as h } from "./currency-select-DJD2MjQR.js";
import { t as g } from "./reset-button-k2Mt5cmZ.js";
import { h as _ } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/income-tax.tsx
var v = e(t(), 1), y = n(), b = {
	US: {
		label: "United States (2024 single filer)",
		currency: "USD",
		slabs: [
			{
				upTo: 11600,
				rate: 10
			},
			{
				upTo: 47150,
				rate: 12
			},
			{
				upTo: 100525,
				rate: 22
			},
			{
				upTo: 191950,
				rate: 24
			},
			{
				upTo: 243725,
				rate: 32
			},
			{
				upTo: 609350,
				rate: 35
			},
			{
				upTo: Infinity,
				rate: 37
			}
		]
	},
	India: {
		label: "India (FY 2024-25 new regime)",
		currency: "INR",
		slabs: [
			{
				upTo: 3e5,
				rate: 0
			},
			{
				upTo: 7e5,
				rate: 5
			},
			{
				upTo: 1e6,
				rate: 10
			},
			{
				upTo: 12e5,
				rate: 15
			},
			{
				upTo: 15e5,
				rate: 20
			},
			{
				upTo: Infinity,
				rate: 30
			}
		]
	},
	UK: {
		label: "United Kingdom (2024-25)",
		currency: "GBP",
		slabs: [
			{
				upTo: 12570,
				rate: 0
			},
			{
				upTo: 50270,
				rate: 20
			},
			{
				upTo: 125140,
				rate: 40
			},
			{
				upTo: Infinity,
				rate: 45
			}
		]
	},
	Generic: {
		label: "Generic 3-slab progressive",
		currency: "USD",
		slabs: [
			{
				upTo: 1e4,
				rate: 10
			},
			{
				upTo: 5e4,
				rate: 20
			},
			{
				upTo: Infinity,
				rate: 30
			}
		]
	}
};
function x() {
	let [e, t] = v.useState("75000"), [n, x] = v.useState("US"), [S, C] = v.useState(() => l("USD")), w = () => {
		t("75000"), x("US"), C(l("USD"));
	}, T = b[n].slabs, { tax: E, effectiveRate: D, marginalRate: O } = r(c(e), T), k = c(e) - E, A = T.map((t, n) => {
		let r = isFinite(t.upTo) ? t.upTo : Infinity, i = n > 0 && isFinite(T[n - 1].upTo) ? T[n - 1].upTo : 0, a = Math.max(0, Math.min(c(e), r) - i);
		return {
			slab: t,
			taxable: a,
			slabTax: a * t.rate / 100
		};
	});
	return (0, y.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(u, {
				kicker: "Finance",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(_, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Income Tax",
						(0, y.jsx)(g, {
							onClick: w,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Explore historical example brackets or enter your own rates. Includes only the income and slabs shown."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(m, {
						label: "Annual Income",
						prefix: o(S),
						flag: s(S),
						value: e,
						onChange: t
					}),
					(0, y.jsxs)("label", {
						className: "block",
						children: [(0, y.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Tax Slab Preset"
						}), (0, y.jsx)("select", {
							value: n,
							onChange: (e) => {
								let t = e.target.value;
								x(t), C(b[t].currency);
							},
							className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
							children: Object.keys(b).map((e) => (0, y.jsx)("option", {
								value: e,
								children: b[e].label
							}, e))
						})]
					}),
					(0, y.jsx)(h, {
						value: S,
						onChange: C
					})
				]
			}),
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(p, {
					label: "Tax Owed",
					value: a(E, S),
					sub: `Effective ${i(D, 2)}% · Marginal ${i(O, 1)}% bracket`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Gross Income",
							value: a(c(e), S)
						}),
						(0, y.jsx)(d, {
							label: "Total Tax",
							value: a(E, S),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Net Income",
							value: a(k, S)
						}),
						(0, y.jsx)(d, {
							label: "Effective Rate",
							value: `${i(D, 2)}%`
						}),
						(0, y.jsx)(d, {
							label: "Marginal Rate",
							value: `${i(O, 1)}%`
						})
					]
				})]
			}),
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)("div", {
					className: "text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide",
					children: "Slab Breakdown"
				}), (0, y.jsxs)("div", {
					className: "rounded-lg border border-border overflow-hidden",
					children: [(0, y.jsxs)("div", {
						className: "grid grid-cols-4 bg-muted/50 text-[10px] font-semibold uppercase tracking-wide px-2 py-1.5",
						children: [
							(0, y.jsx)("div", { children: "Bracket" }),
							(0, y.jsx)("div", {
								className: "text-right",
								children: "Rate"
							}),
							(0, y.jsx)("div", {
								className: "text-right",
								children: "Taxable"
							}),
							(0, y.jsx)("div", {
								className: "text-right",
								children: "Tax"
							})
						]
					}), A.map((e, t) => (0, y.jsxs)("div", {
						className: "grid grid-cols-4 px-2 py-1.5 text-xs tabular-nums border-t border-border/50",
						children: [
							(0, y.jsx)("div", {
								className: "font-medium",
								children: isFinite(e.slab.upTo) ? `Up to ${a(e.slab.upTo, S, 0)}` : `Above ${a(T[t - 1]?.upTo ?? 0, S, 0)}`
							}),
							(0, y.jsxs)("div", {
								className: "text-right",
								children: [i(e.slab.rate, 1), "%"]
							}),
							(0, y.jsx)("div", {
								className: "text-right",
								children: a(e.taxable, S, 0)
							}),
							(0, y.jsx)("div", {
								className: "text-right text-[var(--palm-accent-bright)]",
								children: a(e.slabTax, S, 0)
							})
						]
					}, t))]
				})]
			})
		]
	});
}
export { x as IncomeTaxCalc };
