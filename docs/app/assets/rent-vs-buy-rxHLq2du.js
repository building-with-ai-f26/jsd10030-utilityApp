import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { n as r } from "./property-roi-luS3UVf3.js";
import { a as i, g as a, h as o, m as s, o as c } from "./calc-DApcuf_b.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-zubUpOUD.js";
import { t as h } from "./currency-select-DJD2MjQR.js";
import { t as g } from "./reset-button-k2Mt5cmZ.js";
import { g as _ } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/rent-vs-buy.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("500000"), [n, b] = v.useState("20"), [x, S] = v.useState("6.5"), [C, w] = v.useState("30"), [T, E] = v.useState("1.2"), [D, O] = v.useState("1500"), [k, A] = v.useState("1.5"), [j, M] = v.useState("3"), [N, P] = v.useState("2200"), [F, I] = v.useState("3"), [L, R] = v.useState("10"), [z, B] = v.useState(() => l("USD")), V = () => {
		t("500000"), b("20"), S("6.5"), w("30"), E("1.2"), O("1500"), A("1.5"), M("3"), P("2200"), I("3"), R("10"), B(l("USD"));
	}, H = r(c(e), c(n), c(x), c(C), c(T), c(D), c(k), c(j), c(N), c(F), c(L)), U = H?.recommendation === "buy" ? "Buy" : "Rent";
	return (0, y.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(u, {
				kicker: "Finance",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(_, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Rent vs Buy",
						(0, y.jsx)(g, {
							onClick: V,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Full multi-year comparison: buyer costs (mortgage, tax, insurance, maintenance) minus sale proceeds vs cumulative rent."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(m, {
						label: "Home Price",
						prefix: o(z),
						flag: s(z),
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
							label: "Years",
							suffix: "yr",
							value: L,
							onChange: R
						})]
					}),
					(0, y.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, y.jsx)(m, {
							label: "Mortgage Rate",
							suffix: "% p.a.",
							value: x,
							onChange: S
						}), (0, y.jsx)(m, {
							label: "Term",
							suffix: "years",
							value: C,
							onChange: w
						})]
					}),
					(0, y.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, y.jsx)(m, {
							label: "Property Tax",
							suffix: "%/yr",
							value: T,
							onChange: E
						}), (0, y.jsx)(m, {
							label: "Insurance",
							suffix: "/yr",
							prefix: o(z),
							flag: s(z),
							value: D,
							onChange: O
						})]
					}),
					(0, y.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, y.jsx)(m, {
							label: "Maintenance",
							suffix: "%/yr",
							value: k,
							onChange: A
						}), (0, y.jsx)(m, {
							label: "Appreciation",
							suffix: "%/yr",
							value: j,
							onChange: M
						})]
					}),
					(0, y.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, y.jsx)(m, {
							label: "Monthly Rent",
							prefix: o(z),
							flag: s(z),
							value: N,
							onChange: P
						}), (0, y.jsx)(m, {
							label: "Rent Inflation",
							suffix: "%/yr",
							value: F,
							onChange: I
						})]
					}),
					(0, y.jsx)(h, {
						value: z,
						onChange: B
					})
				]
			}),
			H ? (0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(p, {
					label: `${U} saves`,
					value: a(Math.abs(H.savings), z),
					sub: `Over ${L} years — net cost of buying vs renting`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Down Payment",
							value: a(H.downPayment, z)
						}),
						(0, y.jsx)(d, {
							label: "Loan Amount",
							value: a(H.loan, z)
						}),
						(0, y.jsx)(d, {
							label: "Monthly Mortgage",
							value: a(H.monthlyMortgage, z)
						}),
						(0, y.jsx)(d, {
							label: "Home Value at Sale",
							value: a(H.homeValueAtSale, z)
						}),
						(0, y.jsx)(d, {
							label: "Remaining Balance",
							value: a(H.remainingBalance, z)
						}),
						(0, y.jsx)(d, {
							label: "Net Sale Proceeds",
							value: a(H.netProceeds, z)
						}),
						(0, y.jsx)(d, {
							label: "Total Buy Cost",
							value: a(H.totalBuyCost, z)
						}),
						(0, y.jsx)(d, {
							label: "Total Rent Cost",
							value: a(H.totalRentCost, z)
						}),
						(0, y.jsx)(d, {
							label: "Net Buy Cost",
							value: a(H.netBuyCost, z)
						}),
						(0, y.jsx)(d, {
							label: H.savings > 0 ? "Rent − Buy (savings)" : "Buy − Rent (extra)",
							value: a(Math.abs(H.savings), z),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Recommendation",
							value: U,
							sub: `Saves ${a(Math.abs(H.savings), z)} over ${i(c(L), 2)} years`
						})
					]
				})]
			}) : (0, y.jsx)("p", {
				role: "status",
				className: "mt-5",
				children: "Enter a positive home price and holding period, 0–100% down, and a positive mortgage term for a financed purchase. Enter periods in whole months and growth rates of −100% or higher."
			})
		]
	});
}
export { b as RentVsBuyCalc };
