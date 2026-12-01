import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { k as r } from "./extra-J_5CuJn_.js";
import { _ as i, a, g as o, o as s, r as c, v as l } from "./calc-DSVK-0NG.js";
import { t as u } from "./preferred-currency-B3-nUSZc.js";
import { a as d, i as f, n as p, r as m, t as h } from "./primitives-Cu4slWPr.js";
import { t as g } from "./currency-select-DdpBPU4e.js";
import { n as _, t as v } from "./reset-button-CoFf9SFk.js";
import { t as y } from "./export-buttons-DMe-tejn.js";
import { g as b } from "./catalog-DNQ9JyP7.js";
// catalog/components/calculators/mortgage.tsx
var x = e(t(), 1), S = n();
function C() {
	let [e, t] = x.useState("400000"), [n, C] = x.useState("20"), [w, T] = x.useState("6.5"), [E, D] = x.useState("30"), [O, k] = x.useState("1.2"), [A, j] = x.useState("1500"), [M, N] = x.useState("0.5"), [P, F] = x.useState(() => u("USD")), I = () => {
		t("400000"), C("20"), T("6.5"), D("30"), k("1.2"), j("1500"), N("0.5"), F(u("USD"));
	}, L = s(e) * s(n) / 100, { loan: R, ltv: z, principalAndInterest: B, monthlyTax: V, monthlyInsurance: H, monthlyPmi: U, totalMonthly: W, totalPaid: G, totalInterest: K } = r(s(e), L, s(w), s(E), s(O), s(A), s(M)), q = Math.max(1, Math.round(s(E) * 12)), { schedule: J } = c(R, s(w), q), Y = {
		title: "Mortgage Calculator",
		kicker: "Finance",
		description: "Full PITI payment — principal, interest, property tax, insurance, and PMI when LTV > 80%.",
		inputs: [
			{
				label: "Home Price",
				value: `${i(P)}${s(e).toLocaleString()}`
			},
			{
				label: "Down Payment",
				value: `${n}% (${i(P)}${L.toLocaleString(void 0, { maximumFractionDigits: 0 })})`
			},
			{
				label: "Interest Rate",
				value: `${w}% p.a.`
			},
			{
				label: "Term",
				value: `${E} years`
			},
			{
				label: "Property Tax",
				value: `${O}% / yr`
			},
			{
				label: "Insurance",
				value: `${i(P)}${s(A).toLocaleString()} / yr`
			},
			{
				label: "PMI Rate",
				value: `${M}%`
			},
			{
				label: "Currency",
				value: P
			}
		],
		resultLabel: "Monthly Payment (PITI)",
		resultValue: l(W, P),
		resultSub: `P&I ${l(B, P)} · LTV ${a(z * 100, 1)}%`,
		breakdown: [
			{
				label: "Loan Amount",
				value: l(R, P)
			},
			{
				label: "Down Payment",
				value: l(L, P)
			},
			{
				label: "Principal & Interest",
				value: l(B, P)
			},
			{
				label: "Property Tax / mo",
				value: l(V, P)
			},
			{
				label: "Insurance / mo",
				value: l(H, P)
			},
			{
				label: "PMI / mo",
				value: U > 0 ? l(U, P) : "—",
				sub: z > .8 ? "Active (LTV > 80%)" : "Not required"
			},
			{
				label: "Total Interest",
				value: l(K, P),
				highlight: !0
			},
			{
				label: "Total Paid",
				value: l(G, P)
			}
		],
		schedule: J.map((e) => ({
			period: e.month,
			periodLabel: `M${e.month}`,
			principal: l(e.principal, P, 0),
			interest: l(e.interest, P, 0),
			balance: l(e.balance, P, 0)
		})),
		scheduleTitle: "AMORTIZATION SCHEDULE (P&I ONLY)",
		currencySymbol: i(P),
		filename: `mortgage-${E}yr-${w}pct`
	};
	return (0, S.jsxs)(p, {
		className: "palm-page-enter p-5",
		children: [
			(0, S.jsx)(d, {
				kicker: "Finance",
				children: (0, S.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, S.jsx)(b, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Mortgage",
						(0, S.jsx)(v, {
							onClick: I,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, S.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Full PITI payment — principal, interest, property tax, insurance, and PMI when LTV > 80%."
			}),
			(0, S.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, S.jsx)(h, {
						label: "Home Price",
						prefix: i(P),
						flag: o(P),
						value: e,
						onChange: t
					}),
					(0, S.jsx)(h, {
						label: "Down Payment",
						suffix: "%",
						value: n,
						onChange: C
					}),
					(0, S.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, S.jsx)(h, {
							label: "Rate",
							suffix: "% p.a.",
							value: w,
							onChange: T
						}), (0, S.jsx)(h, {
							label: "Term",
							suffix: "years",
							value: E,
							onChange: D
						})]
					}),
					(0, S.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, S.jsx)(h, {
							label: "Property Tax",
							suffix: "%/yr",
							value: O,
							onChange: k
						}), (0, S.jsx)(h, {
							label: "Insurance",
							suffix: "/yr",
							prefix: i(P),
							flag: o(P),
							value: A,
							onChange: j
						})]
					}),
					(0, S.jsx)(h, {
						label: "PMI Rate",
						suffix: "%",
						value: M,
						onChange: N
					}),
					(0, S.jsx)(g, {
						value: P,
						onChange: (e) => {
							_("select"), F(e);
						}
					})
				]
			}),
			(0, S.jsxs)("div", {
				className: "mt-5",
				children: [(0, S.jsx)(m, {
					label: "Monthly Payment",
					value: l(W, P),
					sub: `P&I ${l(B, P)} · LTV ${a(z * 100, 1)}%`
				}), (0, S.jsxs)("div", {
					className: "px-1",
					children: [
						(0, S.jsx)(f, {
							label: "Loan Amount",
							value: l(R, P)
						}),
						(0, S.jsx)(f, {
							label: "Down Payment",
							value: l(L, P)
						}),
						(0, S.jsx)(f, {
							label: "Principal & Interest",
							value: l(B, P)
						}),
						(0, S.jsx)(f, {
							label: "Property Tax / mo",
							value: l(V, P)
						}),
						(0, S.jsx)(f, {
							label: "Insurance / mo",
							value: l(H, P)
						}),
						(0, S.jsx)(f, {
							label: "PMI / mo",
							value: U > 0 ? l(U, P) : "—",
							sub: z > .8 ? "Active (LTV > 80%)" : "Not required"
						}),
						(0, S.jsx)(f, {
							label: "Total Interest",
							value: l(K, P),
							highlight: !0
						}),
						(0, S.jsx)(f, {
							label: "Total Paid",
							value: l(G, P)
						})
					]
				})]
			}),
			(0, S.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, S.jsx)(y, {
					pdf: Y,
					csv: {
						title: "Mortgage Calculator",
						inputs: Y.inputs,
						breakdown: Y.breakdown,
						schedule: Y.schedule,
						filename: Y.filename
					}
				})
			})
		]
	});
}
export { C as MortgageCalc };
