import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { _ as r, g as i, l as a, o, v as s } from "./calc-DSVK-0NG.js";
import { t as c } from "./preferred-currency-BU8HbZPm.js";
import { a as l, i as u, n as d, r as f, t as p } from "./primitives-DI4pWGX-.js";
import { t as m } from "./currency-select-Bn2qFe7S.js";
import { n as h, t as g } from "./reset-button-CpJ9VLeL.js";
import { t as _ } from "./export-buttons-CZMqHvJi.js";
import { j as v } from "./catalog-DT7u2GeG.js";
var y = v("target", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "6",
		key: "1vlfrh"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "2",
		key: "1c9p78"
	}]
]), b = e(t(), 1), x = n();
function S() {
	let [e, t] = b.useState("100000"), [n, v] = b.useState("10000"), [S, C] = b.useState("7"), [w, T] = b.useState("5"), [E, D] = b.useState(() => c("USD")), O = () => {
		t("100000"), v("10000"), C("7"), T("5"), D(c("USD"));
	}, k = Math.max(1, Math.round(o(w) * 12)), { pmt: A, totalContributions: j, interestEarned: M, fvOfPresent: N, projectedTotal: P } = a(o(e), o(n), o(S), k), F = b.useMemo(() => {
		let e = o(S) / 100, t = e / 12, r = o(A), i = o(n), a = [];
		for (let n = 1; n <= Math.max(1, Math.round(o(w))); n++) {
			let o = i, c = o * (1 + e) + (t === 0 ? r * 12 : r * (((1 + t) ** 12 - 1) / t)), l = c - o - r * 12;
			a.push({
				period: n,
				periodLabel: `Y${n}`,
				principal: s(r * 12, E, 0),
				interest: s(l, E, 0),
				balance: s(c, E, 0)
			}), i = c;
		}
		return a;
	}, [
		n,
		A,
		S,
		w,
		E
	]), I = {
		title: "Savings Goal Calculator",
		kicker: "Planning",
		description: "Find the monthly contribution needed to hit a future target — interest + lump sum combined.",
		inputs: [
			{
				label: "Target Amount",
				value: `${r(E)}${o(e).toLocaleString()}`
			},
			{
				label: "Already Saved",
				value: `${r(E)}${o(n).toLocaleString()}`
			},
			{
				label: "Expected Return",
				value: `${S}% p.a.`
			},
			{
				label: "Time Horizon",
				value: `${w} years (${k} months)`
			},
			{
				label: "Currency",
				value: E
			}
		],
		resultLabel: "Monthly Saving Needed",
		resultValue: s(A, E),
		resultSub: `For ${w} years at ${S}% p.a. to reach ${s(o(e), E)}`,
		breakdown: [
			{
				label: "Present Savings",
				value: s(o(n), E)
			},
			{
				label: "Growth of Savings",
				value: s(N, E)
			},
			{
				label: "Total Contributions",
				value: s(j, E)
			},
			{
				label: "Interest Earned",
				value: s(M, E),
				highlight: !0
			},
			{
				label: "Projected Total",
				value: s(P, E)
			}
		],
		schedule: F,
		scheduleTitle: "YEARLY GROWTH PROJECTION",
		currencySymbol: r(E),
		filename: `savings-goal-${w}yr-${S}pct`
	};
	return (0, x.jsxs)(d, {
		className: "palm-page-enter p-5",
		children: [
			(0, x.jsx)(l, {
				kicker: "Planning",
				children: (0, x.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, x.jsx)(y, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Savings Goal",
						(0, x.jsx)(g, {
							onClick: O,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, x.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Find the monthly contribution needed to hit a future target — interest + lump sum combined."
			}),
			(0, x.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, x.jsx)(p, {
						label: "Target Amount",
						prefix: r(E),
						flag: i(E),
						value: e,
						onChange: t
					}),
					(0, x.jsx)(p, {
						label: "Already Saved",
						prefix: r(E),
						flag: i(E),
						value: n,
						onChange: v
					}),
					(0, x.jsx)(p, {
						label: "Expected Return",
						suffix: "% p.a.",
						value: S,
						onChange: C
					}),
					(0, x.jsx)(p, {
						label: "Time Horizon",
						suffix: "years",
						value: w,
						onChange: T
					}),
					(0, x.jsx)(m, {
						value: E,
						onChange: (e) => {
							h("select"), D(e);
						}
					})
				]
			}),
			(0, x.jsxs)("div", {
				className: "mt-5",
				children: [(0, x.jsx)(f, {
					label: "Monthly Saving Needed",
					value: s(A, E),
					sub: `For ${w} years at ${S}% p.a. to reach ${s(o(e), E)}`
				}), (0, x.jsxs)("div", {
					className: "px-1",
					children: [
						(0, x.jsx)(u, {
							label: "Present Savings",
							value: s(o(n), E)
						}),
						(0, x.jsx)(u, {
							label: "Growth of Savings",
							value: s(N, E)
						}),
						(0, x.jsx)(u, {
							label: "Total Contributions",
							value: s(j, E)
						}),
						(0, x.jsx)(u, {
							label: "Interest Earned",
							value: s(M, E),
							highlight: !0
						}),
						(0, x.jsx)(u, {
							label: "Projected Total",
							value: s(P, E)
						})
					]
				})]
			}),
			(0, x.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, x.jsx)(_, {
					pdf: I,
					csv: {
						title: "Savings Goal Calculator",
						inputs: I.inputs,
						breakdown: I.breakdown,
						schedule: I.schedule,
						filename: I.filename
					}
				})
			})
		]
	});
}
export { S as SavingsGoalCalc };
