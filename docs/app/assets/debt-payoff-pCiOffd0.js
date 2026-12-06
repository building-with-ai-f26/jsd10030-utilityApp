import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { a as r, i, r as a } from "./payoff-B_pVHLtS.js";
import { a as o, g as s, h as c, m as l, o as u } from "./calc-DApcuf_b.js";
import { t as d } from "./preferred-currency-B3-nUSZc.js";
import { a as f, i as p, n as m, r as h, t as g } from "./primitives-zubUpOUD.js";
import { t as _ } from "./currency-select-DJD2MjQR.js";
import { n as v, t as y } from "./reset-button-k2Mt5cmZ.js";
import { t as b } from "./export-buttons-zUcgrQGL.js";
import { C as x } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/debt-payoff.tsx
var S = e(t(), 1), C = n();
function w(e) {
	if (e === null) return "Unavailable";
	if (!isFinite(e)) return "Never";
	let t = Math.floor(e / 12), n = Math.round(e % 12);
	return t === 0 ? `${n} mo` : n === 0 ? `${t} yr` : `${t} yr ${n} mo`;
}
function T() {
	let [e, t] = S.useState("10000"), [n, T] = S.useState("18"), [E, D] = S.useState("250"), [O, k] = S.useState("100"), [A, j] = S.useState(() => d("USD")), M = () => {
		t("10000"), T("18"), D("250"), k("100"), j(d("USD"));
	}, { monthsWithoutExtra: N, monthsWithExtra: P, monthsSaved: F, interestWithoutExtra: I, interestWithExtra: L, interestSaved: R } = a(u(e), u(n), u(E), u(O)), z = S.useMemo(() => r(u(e), u(n), u(E) + u(O), P), [
		e,
		n,
		E,
		O,
		P
	]), B = (e) => e !== null && Number.isFinite(e) ? s(e, A) : "Unavailable", V = R !== null && I > 0 ? `${o(R / I * 100, 1)}% reduction` : void 0, H = {
		title: "Debt Payoff Calculator",
		kicker: "Finance",
		description: "See how much sooner you'll be debt-free by adding an extra monthly payment on top of your minimum.",
		inputs: [
			{
				label: "Balance",
				value: `${c(A)}${u(e).toLocaleString()}`
			},
			{
				label: "APR",
				value: `${n}%`
			},
			{
				label: "Current Payment",
				value: `${c(A)}${u(E).toLocaleString()}`
			},
			{
				label: "Extra Payment",
				value: `${c(A)}${u(O).toLocaleString()}`
			},
			{
				label: "Total Payment",
				value: `${c(A)}${(u(E) + u(O)).toLocaleString()} / mo`
			},
			{
				label: "Currency",
				value: A
			}
		],
		resultLabel: "Time Saved",
		resultValue: w(F),
		resultSub: isFinite(P) ? `${w(N)} → ${w(P)}` : "The monthly payments do not cover the interest.",
		breakdown: [
			{
				label: "Without Extra",
				value: w(N)
			},
			{
				label: "With Extra",
				value: w(P)
			},
			{
				label: "Time Saved",
				value: w(F),
				highlight: !0
			},
			{
				label: "Interest Without Extra",
				value: B(I)
			},
			{
				label: "Interest With Extra",
				value: B(L)
			},
			...Number.isFinite(P) && P > 2400 ? [{
				label: "Schedule",
				value: `Full schedule exceeds the ${i}-month export limit.`
			}] : [],
			{
				label: "Interest Saved",
				value: B(R),
				highlight: !0,
				sub: V
			}
		],
		schedule: z.map((e) => ({
			period: e.month,
			periodLabel: `M${e.month}`,
			principal: s(e.principal, A, 0),
			interest: s(e.interest, A, 0),
			balance: s(e.balance, A, 0)
		})),
		scheduleTitle: "PAYOFF SCHEDULE (WITH EXTRA PAYMENT)",
		currencySymbol: c(A),
		filename: `debt-payoff-${n}pct`
	}, U = H.schedule.length > 24 ? {
		...H,
		scheduleTitle: "PAYOFF SCHEDULE: FIRST AND LAST 6 MONTHS (FULL SCHEDULE IN CSV)",
		schedule: [...H.schedule.slice(0, 6), ...H.schedule.slice(-6)]
	} : H;
	return (0, C.jsxs)(m, {
		className: "palm-page-enter p-5",
		children: [
			(0, C.jsx)(f, {
				kicker: "Finance",
				children: (0, C.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, C.jsx)(x, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Debt Payoff",
						(0, C.jsx)(y, {
							onClick: M,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, C.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "See how much sooner you'll be debt-free by adding an extra monthly payment on top of your minimum."
			}),
			(0, C.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, C.jsx)(g, {
						label: "Balance",
						prefix: c(A),
						flag: l(A),
						value: e,
						onChange: t
					}),
					(0, C.jsx)(g, {
						label: "APR",
						suffix: "%",
						value: n,
						onChange: T
					}),
					(0, C.jsx)(g, {
						label: "Current Payment",
						prefix: c(A),
						flag: l(A),
						value: E,
						onChange: D
					}),
					(0, C.jsx)(g, {
						label: "Extra Payment",
						prefix: c(A),
						flag: l(A),
						value: O,
						onChange: k
					}),
					(0, C.jsx)(_, {
						value: A,
						onChange: (e) => {
							v("select"), j(e);
						}
					})
				]
			}),
			(0, C.jsxs)("div", {
				className: "mt-5",
				children: [(0, C.jsx)(h, {
					label: H.resultLabel,
					value: H.resultValue,
					sub: H.resultSub
				}), (0, C.jsx)("div", {
					className: "px-1",
					children: H.breakdown.map((e) => (0, C.jsx)(p, { ...e }, e.label))
				})]
			}),
			(0, C.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, C.jsx)(b, {
					pdf: U,
					csv: {
						title: "Debt Payoff Calculator",
						inputs: H.inputs,
						breakdown: H.breakdown,
						schedule: H.schedule,
						filename: H.filename
					}
				})
			})
		]
	});
}
export { T as DebtPayoffCalc };
