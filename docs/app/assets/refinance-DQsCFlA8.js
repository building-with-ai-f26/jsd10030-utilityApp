import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { i as r } from "./accuracy-BXEOpoX5.js";
import { A as i } from "./extra-BQd2TLMK.js";
import { a, g as o, h as s, m as c, o as l, r as u } from "./calc-DApcuf_b.js";
import { t as d } from "./preferred-currency-B3-nUSZc.js";
import { a as f, i as p, n as m, r as h, t as g } from "./primitives-zubUpOUD.js";
import { t as _ } from "./currency-select-DJD2MjQR.js";
import { n as v, t as y } from "./reset-button-k2Mt5cmZ.js";
import { t as b } from "./export-buttons-zUcgrQGL.js";
import { j as x } from "./catalog-DuOJtshF.js";
var S = x("replace", [
	["path", {
		d: "M14 4a2 2 0 0 1 2-2",
		key: "1w2hp7"
	}],
	["path", {
		d: "M16 10a2 2 0 0 1-2-2",
		key: "shjach"
	}],
	["path", {
		d: "M20 2a2 2 0 0 1 2 2",
		key: "188mtx"
	}],
	["path", {
		d: "M22 8a2 2 0 0 1-2 2",
		key: "ddf4tu"
	}],
	["path", {
		d: "m3 7 3 3 3-3",
		key: "x25e72"
	}],
	["path", {
		d: "M6 10V5a3 3 0 0 1 3-3h1",
		key: "3y3t5z"
	}],
	["rect", {
		x: "2",
		y: "14",
		width: "8",
		height: "8",
		rx: "2",
		key: "4rksxw"
	}]
]), C = e(t(), 1), w = n();
function T() {
	let [e, t] = C.useState("250000"), [n, x] = C.useState("7"), [T, E] = C.useState("300"), [D, O] = C.useState("5.5"), [k, A] = C.useState("360"), [j, M] = C.useState("4000"), [N, P] = C.useState(() => d("USD")), F = () => {
		t("250000"), x("7"), E("300"), O("5.5"), A("360"), M("4000"), P(d("USD"));
	}, { oldMonthly: I, newMonthly: L, monthlySavings: R, oldTotalInterest: z, newTotalInterest: B, lifetimeSavings: V, breakEvenMonths: H, worthIt: U } = i(l(e), l(n), l(T), l(D), l(k), l(j)), W = r({
		monthlySavings: R,
		lifetimeSavings: V,
		breakEvenMonths: H
	}), { schedule: G } = u(l(e), l(D), Math.max(1, Math.round(l(k)))), K = {
		title: "Refinance Analysis",
		kicker: "Finance",
		description: "Compare your current mortgage with a refinanced loan — see monthly savings, break-even, and lifetime savings.",
		inputs: [
			{
				label: "Current Balance",
				value: `${s(N)}${l(e).toLocaleString()}`
			},
			{
				label: "Current Rate",
				value: `${n}% p.a.`
			},
			{
				label: "Remaining Term",
				value: `${T} months`
			},
			{
				label: "New Rate",
				value: `${D}% p.a.`
			},
			{
				label: "New Term",
				value: `${k} months`
			},
			{
				label: "Closing Costs",
				value: `${s(N)}${l(j).toLocaleString()}`
			},
			{
				label: "Currency",
				value: N
			}
		],
		resultLabel: "Monthly Savings",
		resultValue: o(R, N),
		resultSub: W,
		breakdown: [
			{
				label: "Old Payment",
				value: o(I, N)
			},
			{
				label: "New Payment",
				value: o(L, N)
			},
			{
				label: "Monthly Savings",
				value: o(R, N),
				highlight: !0
			},
			{
				label: "Old Total Interest",
				value: o(z, N)
			},
			{
				label: "New Total Interest",
				value: o(B, N)
			},
			{
				label: "Break-even",
				value: isFinite(H) ? `${a(H, 1)} months` : "—"
			},
			{
				label: "Lifetime Savings",
				value: o(V, N),
				highlight: !0,
				sub: "After closing costs"
			}
		],
		schedule: G.map((e) => ({
			period: e.month,
			periodLabel: `M${e.month}`,
			principal: o(e.principal, N, 0),
			interest: o(e.interest, N, 0),
			balance: o(e.balance, N, 0)
		})),
		scheduleTitle: "NEW LOAN AMORTIZATION SCHEDULE",
		currencySymbol: s(N),
		filename: `refinance-${n}-to-${D}`
	};
	return (0, w.jsxs)(m, {
		className: "palm-page-enter p-5",
		children: [
			(0, w.jsx)(f, {
				kicker: "Finance",
				children: (0, w.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, w.jsx)(S, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Refinance",
						(0, w.jsx)(y, {
							onClick: F,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, w.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Compare your current mortgage with a refinanced loan — see monthly savings, break-even, and lifetime savings."
			}),
			(0, w.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, w.jsx)(g, {
						label: "Current Balance",
						prefix: s(N),
						flag: c(N),
						value: e,
						onChange: t
					}),
					(0, w.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, w.jsx)(g, {
							label: "Current Rate",
							suffix: "% p.a.",
							value: n,
							onChange: x
						}), (0, w.jsx)(g, {
							label: "Remaining Term",
							suffix: "months",
							value: T,
							onChange: E
						})]
					}),
					(0, w.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, w.jsx)(g, {
							label: "New Rate",
							suffix: "% p.a.",
							value: D,
							onChange: O
						}), (0, w.jsx)(g, {
							label: "New Term",
							suffix: "months",
							value: k,
							onChange: A
						})]
					}),
					(0, w.jsx)(g, {
						label: "Closing Costs",
						prefix: s(N),
						flag: c(N),
						value: j,
						onChange: M
					}),
					(0, w.jsx)(_, {
						value: N,
						onChange: (e) => {
							v("select"), P(e);
						}
					})
				]
			}),
			(0, w.jsxs)("div", {
				className: "mt-5",
				children: [(0, w.jsx)(h, {
					label: "Monthly Savings",
					value: o(R, N),
					sub: W
				}), (0, w.jsxs)("div", {
					className: "px-1",
					children: [
						(0, w.jsx)(p, {
							label: "Old Payment",
							value: o(I, N)
						}),
						(0, w.jsx)(p, {
							label: "New Payment",
							value: o(L, N)
						}),
						(0, w.jsx)(p, {
							label: "Monthly Savings",
							value: o(R, N),
							highlight: !0
						}),
						(0, w.jsx)(p, {
							label: "Old Total Interest",
							value: o(z, N)
						}),
						(0, w.jsx)(p, {
							label: "New Total Interest",
							value: o(B, N)
						}),
						(0, w.jsx)(p, {
							label: "Break-even",
							value: isFinite(H) ? `${a(H, 1)} months` : "—"
						}),
						(0, w.jsx)(p, {
							label: "Lifetime Savings",
							value: o(V, N),
							highlight: !0,
							sub: "After closing costs"
						})
					]
				})]
			}),
			(0, w.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, w.jsx)(b, {
					pdf: K,
					csv: {
						title: "Refinance Analysis",
						inputs: K.inputs,
						breakdown: K.breakdown,
						schedule: K.schedule,
						filename: K.filename
					}
				})
			})
		]
	});
}
export { T as RefinanceCalc };
