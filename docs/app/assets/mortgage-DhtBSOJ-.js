import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { T as r } from "./extra-BQd2TLMK.js";
import { a as i, g as a, h as o, m as s, o as c, r as l } from "./calc-DApcuf_b.js";
import { t as u } from "./preferred-currency-B3-nUSZc.js";
import { a as d, i as f, n as p, r as m, t as h } from "./primitives-zubUpOUD.js";
import { t as g } from "./currency-select-DJD2MjQR.js";
import { n as _, t as v } from "./reset-button-k2Mt5cmZ.js";
import { t as y } from "./export-buttons-zUcgrQGL.js";
import { g as b } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/mortgage.tsx
var x = e(t(), 1), S = n();
function C() {
	let [e, t] = x.useState("400000"), [n, C] = x.useState("20"), [w, T] = x.useState("6.5"), [E, D] = x.useState("30"), [O, k] = x.useState("1.2"), [A, j] = x.useState("1500"), [M, N] = x.useState("0.5"), [P, F] = x.useState(() => u("USD")), I = () => {
		t("400000"), C("20"), T("6.5"), D("30"), k("1.2"), j("1500"), N("0.5"), F(u("USD"));
	}, L = c(e) * c(n) / 100, { loan: R, ltv: z, principalAndInterest: B, monthlyTax: V, monthlyInsurance: H, monthlyPmi: U, totalMonthly: W, totalPaid: G, totalInterest: K } = r(c(e), L, c(w), c(E), c(O), c(A), c(M)), q = Math.max(1, Math.round(c(E) * 12)), { schedule: J } = l(R, c(w), q), Y = {
		title: "Mortgage Calculator",
		kicker: "Finance",
		description: "Full PITI payment — principal, interest, property tax, insurance, and PMI when LTV > 80%.",
		inputs: [
			{
				label: "Home Price",
				value: `${o(P)}${c(e).toLocaleString()}`
			},
			{
				label: "Down Payment",
				value: `${n}% (${o(P)}${L.toLocaleString(void 0, { maximumFractionDigits: 0 })})`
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
				value: `${o(P)}${c(A).toLocaleString()} / yr`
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
		resultValue: a(W, P),
		resultSub: `P&I ${a(B, P)} · LTV ${i(z * 100, 1)}%`,
		breakdown: [
			{
				label: "Loan Amount",
				value: a(R, P)
			},
			{
				label: "Down Payment",
				value: a(L, P)
			},
			{
				label: "Principal & Interest",
				value: a(B, P)
			},
			{
				label: "Property Tax / mo",
				value: a(V, P)
			},
			{
				label: "Insurance / mo",
				value: a(H, P)
			},
			{
				label: "PMI / mo",
				value: U > 0 ? a(U, P) : "—",
				sub: z > .8 ? "Active (LTV > 80%)" : "Not required"
			},
			{
				label: "Total Interest",
				value: a(K, P),
				highlight: !0
			},
			{
				label: "Total Paid",
				value: a(G, P)
			}
		],
		schedule: J.map((e) => ({
			period: e.month,
			periodLabel: `M${e.month}`,
			principal: a(e.principal, P, 0),
			interest: a(e.interest, P, 0),
			balance: a(e.balance, P, 0)
		})),
		scheduleTitle: "AMORTIZATION SCHEDULE (P&I ONLY)",
		currencySymbol: o(P),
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
						prefix: o(P),
						flag: s(P),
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
							prefix: o(P),
							flag: s(P),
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
					value: a(W, P),
					sub: `P&I ${a(B, P)} · LTV ${i(z * 100, 1)}%`
				}), (0, S.jsxs)("div", {
					className: "px-1",
					children: [
						(0, S.jsx)(f, {
							label: "Loan Amount",
							value: a(R, P)
						}),
						(0, S.jsx)(f, {
							label: "Down Payment",
							value: a(L, P)
						}),
						(0, S.jsx)(f, {
							label: "Principal & Interest",
							value: a(B, P)
						}),
						(0, S.jsx)(f, {
							label: "Property Tax / mo",
							value: a(V, P)
						}),
						(0, S.jsx)(f, {
							label: "Insurance / mo",
							value: a(H, P)
						}),
						(0, S.jsx)(f, {
							label: "PMI / mo",
							value: U > 0 ? a(U, P) : "—",
							sub: z > .8 ? "Active (LTV > 80%)" : "Not required"
						}),
						(0, S.jsx)(f, {
							label: "Total Interest",
							value: a(K, P),
							highlight: !0
						}),
						(0, S.jsx)(f, {
							label: "Total Paid",
							value: a(G, P)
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
