import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { V as r } from "./extra-KjkawUoU.js";
import { _ as i, a, s as o, v as s, y as c } from "./calc-CKJc2HP8.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-DSvfKVO0.js";
import { t as h } from "./currency-select-DaEwcXVl.js";
import { t as g } from "./reset-button-B03I8PpX.js";
import { r as _ } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/property-roi.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("400000"), [n, b] = v.useState("25"), [x, S] = v.useState("6.5"), [C, w] = v.useState("2400"), [T, E] = v.useState("6000"), [D, O] = v.useState("3"), [k, A] = v.useState("10"), [j, M] = v.useState(() => l("USD")), N = () => {
		t("400000"), b("25"), S("6.5"), w("2400"), E("6000"), O("3"), A("10"), M(l("USD"));
	}, { downPayment: P, loan: F, monthlyMortgage: I, annualDebtService: L, noi: R, capRate: z, annualCashFlow: B, cashOnCash: V, homeValueAtSale: H, remainingBalance: U, netProceeds: W, totalCashFlow: G, totalReturn: K, totalRoi: q, annualizedRoi: J } = r(o(e), o(n), o(x), o(C), o(T), o(D), o(k));
	return (0, y.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(u, {
				kicker: "Finance",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(_, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Property ROI",
						(0, y.jsx)(g, {
							onClick: N,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Investment property returns — cap rate, cash-on-cash, and total ROI over the holding period."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(m, {
						label: "Purchase Price",
						prefix: s(j),
						flag: i(j),
						value: e,
						onChange: t
					}),
					(0, y.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, y.jsx)(m, {
							label: "Down Payment",
							suffix: "%",
							value: n,
							onChange: b
						}), (0, y.jsx)(m, {
							label: "Mortgage Rate",
							suffix: "% p.a.",
							value: x,
							onChange: S
						})]
					}),
					(0, y.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, y.jsx)(m, {
							label: "Monthly Rent",
							prefix: s(j),
							flag: i(j),
							value: C,
							onChange: w
						}), (0, y.jsx)(m, {
							label: "Annual Expenses",
							prefix: s(j),
							flag: i(j),
							value: T,
							onChange: E
						})]
					}),
					(0, y.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, y.jsx)(m, {
							label: "Appreciation",
							suffix: "%/yr",
							value: D,
							onChange: O
						}), (0, y.jsx)(m, {
							label: "Hold Period",
							suffix: "years",
							value: k,
							onChange: A
						})]
					}),
					(0, y.jsx)(h, {
						value: j,
						onChange: M
					})
				]
			}),
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(p, {
					label: "Total ROI",
					value: `${a(q, 2)}%`,
					sub: `${a(J, 2)}% annualized over ${k} years`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Down Payment",
							value: c(P, j)
						}),
						(0, y.jsx)(d, {
							label: "Loan Amount",
							value: c(F, j)
						}),
						(0, y.jsx)(d, {
							label: "Monthly Mortgage",
							value: c(I, j)
						}),
						(0, y.jsx)(d, {
							label: "Annual Debt Service",
							value: c(L, j)
						}),
						(0, y.jsx)(d, {
							label: "Net Operating Income",
							value: c(R, j)
						}),
						(0, y.jsx)(d, {
							label: "Cap Rate",
							value: `${a(z, 2)}%`
						}),
						(0, y.jsx)(d, {
							label: "Annual Cash Flow",
							value: c(B, j)
						}),
						(0, y.jsx)(d, {
							label: "Cash-on-Cash",
							value: `${a(V, 2)}%`
						}),
						(0, y.jsx)(d, {
							label: "Home Value at Sale",
							value: c(H, j)
						}),
						(0, y.jsx)(d, {
							label: "Remaining Balance",
							value: c(U, j)
						}),
						(0, y.jsx)(d, {
							label: "Net Sale Proceeds",
							value: c(W, j)
						}),
						(0, y.jsx)(d, {
							label: "Total Cash Flow",
							value: c(G, j)
						}),
						(0, y.jsx)(d, {
							label: "Total Return",
							value: c(K, j)
						}),
						(0, y.jsx)(d, {
							label: "Total ROI",
							value: `${a(q, 2)}%`,
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Annualized ROI",
							value: `${a(J, 2)}%`,
							highlight: !0
						})
					]
				})]
			})
		]
	});
}
export { b as PropertyRoiCalc };
