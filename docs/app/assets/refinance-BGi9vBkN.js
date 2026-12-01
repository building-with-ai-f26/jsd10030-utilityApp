import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { I as r } from "./extra-J_5CuJn_.js";
import { _ as i, a, g as o, o as s, r as c, v as l } from "./calc-DSVK-0NG.js";
import { t as u } from "./preferred-currency-BU8HbZPm.js";
import { a as d, i as f, n as p, r as m, t as h } from "./primitives-DI4pWGX-.js";
import { t as g } from "./currency-select-Bn2qFe7S.js";
import { n as _, t as v } from "./reset-button-CpJ9VLeL.js";
import { t as y } from "./export-buttons-CZMqHvJi.js";
import { j as b } from "./catalog-DT7u2GeG.js";
var x = b("replace", [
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
]), S = e(t(), 1), C = n();
function w() {
	let [e, t] = S.useState("250000"), [n, b] = S.useState("7"), [w, T] = S.useState("300"), [E, D] = S.useState("5.5"), [O, k] = S.useState("360"), [A, j] = S.useState("4000"), [M, N] = S.useState(() => u("USD")), P = () => {
		t("250000"), b("7"), T("300"), D("5.5"), k("360"), j("4000"), N(u("USD"));
	}, { oldMonthly: F, newMonthly: I, monthlySavings: L, oldTotalInterest: R, newTotalInterest: z, lifetimeSavings: B, breakEvenMonths: V, worthIt: H } = r(s(e), s(n), s(w), s(E), s(O), s(A)), { schedule: U } = c(s(e), s(E), Math.max(1, Math.round(s(O)))), W = {
		title: "Refinance Analysis",
		kicker: "Finance",
		description: "Compare your current mortgage with a refinanced loan — see monthly savings, break-even, and lifetime savings.",
		inputs: [
			{
				label: "Current Balance",
				value: `${i(M)}${s(e).toLocaleString()}`
			},
			{
				label: "Current Rate",
				value: `${n}% p.a.`
			},
			{
				label: "Remaining Term",
				value: `${w} months`
			},
			{
				label: "New Rate",
				value: `${E}% p.a.`
			},
			{
				label: "New Term",
				value: `${O} months`
			},
			{
				label: "Closing Costs",
				value: `${i(M)}${s(A).toLocaleString()}`
			},
			{
				label: "Currency",
				value: M
			}
		],
		resultLabel: "Monthly Savings",
		resultValue: l(L, M),
		resultSub: H ? `Break-even in ${a(V, 1)} months` : "Refinancing is not worthwhile",
		breakdown: [
			{
				label: "Old Payment",
				value: l(F, M)
			},
			{
				label: "New Payment",
				value: l(I, M)
			},
			{
				label: "Monthly Savings",
				value: l(L, M),
				highlight: !0
			},
			{
				label: "Old Total Interest",
				value: l(R, M)
			},
			{
				label: "New Total Interest",
				value: l(z, M)
			},
			{
				label: "Break-even",
				value: isFinite(V) ? `${a(V, 1)} months` : "—"
			},
			{
				label: "Lifetime Savings",
				value: l(B, M),
				highlight: !0,
				sub: "After closing costs"
			}
		],
		schedule: U.map((e) => ({
			period: e.month,
			periodLabel: `M${e.month}`,
			principal: l(e.principal, M, 0),
			interest: l(e.interest, M, 0),
			balance: l(e.balance, M, 0)
		})),
		scheduleTitle: "NEW LOAN AMORTIZATION SCHEDULE",
		currencySymbol: i(M),
		filename: `refinance-${n}-to-${E}`
	};
	return (0, C.jsxs)(p, {
		className: "palm-page-enter p-5",
		children: [
			(0, C.jsx)(d, {
				kicker: "Finance",
				children: (0, C.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, C.jsx)(x, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Refinance",
						(0, C.jsx)(v, {
							onClick: P,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, C.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Compare your current mortgage with a refinanced loan — see monthly savings, break-even, and lifetime savings."
			}),
			(0, C.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, C.jsx)(h, {
						label: "Current Balance",
						prefix: i(M),
						flag: o(M),
						value: e,
						onChange: t
					}),
					(0, C.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, C.jsx)(h, {
							label: "Current Rate",
							suffix: "% p.a.",
							value: n,
							onChange: b
						}), (0, C.jsx)(h, {
							label: "Remaining Term",
							suffix: "months",
							value: w,
							onChange: T
						})]
					}),
					(0, C.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, C.jsx)(h, {
							label: "New Rate",
							suffix: "% p.a.",
							value: E,
							onChange: D
						}), (0, C.jsx)(h, {
							label: "New Term",
							suffix: "months",
							value: O,
							onChange: k
						})]
					}),
					(0, C.jsx)(h, {
						label: "Closing Costs",
						prefix: i(M),
						flag: o(M),
						value: A,
						onChange: j
					}),
					(0, C.jsx)(g, {
						value: M,
						onChange: (e) => {
							_("select"), N(e);
						}
					})
				]
			}),
			(0, C.jsxs)("div", {
				className: "mt-5",
				children: [(0, C.jsx)(m, {
					label: "Monthly Savings",
					value: l(L, M),
					sub: H ? `Break-even in ${a(V, 1)} months` : "Refinancing is not worthwhile"
				}), (0, C.jsxs)("div", {
					className: "px-1",
					children: [
						(0, C.jsx)(f, {
							label: "Old Payment",
							value: l(F, M)
						}),
						(0, C.jsx)(f, {
							label: "New Payment",
							value: l(I, M)
						}),
						(0, C.jsx)(f, {
							label: "Monthly Savings",
							value: l(L, M),
							highlight: !0
						}),
						(0, C.jsx)(f, {
							label: "Old Total Interest",
							value: l(R, M)
						}),
						(0, C.jsx)(f, {
							label: "New Total Interest",
							value: l(z, M)
						}),
						(0, C.jsx)(f, {
							label: "Break-even",
							value: isFinite(V) ? `${a(V, 1)} months` : "—"
						}),
						(0, C.jsx)(f, {
							label: "Lifetime Savings",
							value: l(B, M),
							highlight: !0,
							sub: "After closing costs"
						})
					]
				})]
			}),
			(0, C.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, C.jsx)(y, {
					pdf: W,
					csv: {
						title: "Refinance Analysis",
						inputs: W.inputs,
						breakdown: W.breakdown,
						schedule: W.schedule,
						filename: W.filename
					}
				})
			})
		]
	});
}
export { w as RefinanceCalc };
