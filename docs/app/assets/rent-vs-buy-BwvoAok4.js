import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { L as r } from "./extra-J_5CuJn_.js";
import { _ as i, a, g as o, o as s, v as c } from "./calc-DSVK-0NG.js";
import { t as l } from "./preferred-currency-BU8HbZPm.js";
import { a as u, i as d, n as f, r as ee, t as p } from "./primitives-DI4pWGX-.js";
import { t as m } from "./currency-select-Bn2qFe7S.js";
import { t as h } from "./reset-button-CpJ9VLeL.js";
import { g } from "./catalog-DT7u2GeG.js";
// catalog/components/calculators/rent-vs-buy.tsx
var _ = e(t(), 1), v = n();
function y() {
	let [e, t] = _.useState("500000"), [n, y] = _.useState("20"), [b, x] = _.useState("6.5"), [S, C] = _.useState("30"), [w, T] = _.useState("1.2"), [E, D] = _.useState("1500"), [O, k] = _.useState("1.5"), [A, j] = _.useState("3"), [M, N] = _.useState("2200"), [P, F] = _.useState("3"), [I, L] = _.useState("10"), [R, z] = _.useState(() => l("USD")), B = () => {
		t("500000"), y("20"), x("6.5"), C("30"), T("1.2"), D("1500"), k("1.5"), j("3"), N("2200"), F("3"), L("10"), z(l("USD"));
	}, { downPayment: V, loan: H, monthlyMortgage: U, homeValueAtSale: W, remainingBalance: G, netProceeds: K, totalBuyCost: q, totalRentCost: J, netBuyCost: Y, savings: X, recommendation: Z } = r(s(e), s(n), s(b), s(S), s(w), s(E), s(O), s(A), s(M), s(P), s(I)), Q = Z === "buy" ? "Buy" : "Rent", $ = Math.abs(X);
	return (0, v.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, v.jsx)(u, {
				kicker: "Finance",
				children: (0, v.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, v.jsx)(g, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Rent vs Buy",
						(0, v.jsx)(h, {
							onClick: B,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, v.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Full multi-year comparison: buyer costs (mortgage, tax, insurance, maintenance) minus sale proceeds vs cumulative rent."
			}),
			(0, v.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, v.jsx)(p, {
						label: "Home Price",
						prefix: i(R),
						flag: o(R),
						value: e,
						onChange: t
					}),
					(0, v.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, v.jsx)(p, {
							label: "Down Payment",
							suffix: "%",
							value: n,
							onChange: y
						}), (0, v.jsx)(p, {
							label: "Years",
							suffix: "yr",
							value: I,
							onChange: L
						})]
					}),
					(0, v.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, v.jsx)(p, {
							label: "Mortgage Rate",
							suffix: "% p.a.",
							value: b,
							onChange: x
						}), (0, v.jsx)(p, {
							label: "Term",
							suffix: "years",
							value: S,
							onChange: C
						})]
					}),
					(0, v.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, v.jsx)(p, {
							label: "Property Tax",
							suffix: "%/yr",
							value: w,
							onChange: T
						}), (0, v.jsx)(p, {
							label: "Insurance",
							suffix: "/yr",
							prefix: i(R),
							flag: o(R),
							value: E,
							onChange: D
						})]
					}),
					(0, v.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, v.jsx)(p, {
							label: "Maintenance",
							suffix: "%/yr",
							value: O,
							onChange: k
						}), (0, v.jsx)(p, {
							label: "Appreciation",
							suffix: "%/yr",
							value: A,
							onChange: j
						})]
					}),
					(0, v.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, v.jsx)(p, {
							label: "Monthly Rent",
							prefix: i(R),
							flag: o(R),
							value: M,
							onChange: N
						}), (0, v.jsx)(p, {
							label: "Rent Inflation",
							suffix: "%/yr",
							value: P,
							onChange: F
						})]
					}),
					(0, v.jsx)(m, {
						value: R,
						onChange: z
					})
				]
			}),
			(0, v.jsxs)("div", {
				className: "mt-5",
				children: [(0, v.jsx)(ee, {
					label: `${Q} saves`,
					value: c($, R),
					sub: `Over ${I} years — net cost of buying vs renting`
				}), (0, v.jsxs)("div", {
					className: "px-1",
					children: [
						(0, v.jsx)(d, {
							label: "Down Payment",
							value: c(V, R)
						}),
						(0, v.jsx)(d, {
							label: "Loan Amount",
							value: c(H, R)
						}),
						(0, v.jsx)(d, {
							label: "Monthly Mortgage",
							value: c(U, R)
						}),
						(0, v.jsx)(d, {
							label: "Home Value at Sale",
							value: c(W, R)
						}),
						(0, v.jsx)(d, {
							label: "Remaining Balance",
							value: c(G, R)
						}),
						(0, v.jsx)(d, {
							label: "Net Sale Proceeds",
							value: c(K, R)
						}),
						(0, v.jsx)(d, {
							label: "Total Buy Cost",
							value: c(q, R)
						}),
						(0, v.jsx)(d, {
							label: "Total Rent Cost",
							value: c(J, R)
						}),
						(0, v.jsx)(d, {
							label: "Net Buy Cost",
							value: c(Y, R)
						}),
						(0, v.jsx)(d, {
							label: X > 0 ? "Rent − Buy (savings)" : "Buy − Rent (extra)",
							value: c(Math.abs(X), R),
							highlight: !0
						}),
						(0, v.jsx)(d, {
							label: "Recommendation",
							value: Q,
							sub: `Saves ${c($, R)} over ${a(s(I), 0)} years`
						})
					]
				})]
			})
		]
	});
}
export { y as RentVsBuyCalc };
