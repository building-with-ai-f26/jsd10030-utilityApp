import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { I as r } from "./extra-KjkawUoU.js";
import { _ as i, a, s as o, v as s, y as c } from "./calc-CKJc2HP8.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-DSvfKVO0.js";
import { t as h } from "./currency-select-DaEwcXVl.js";
import { t as g } from "./reset-button-B03I8PpX.js";
import { O as _ } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/net-profit.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("50000"), [n, b] = v.useState("20000"), [x, S] = v.useState("12000"), [C, w] = v.useState("25"), [T, E] = v.useState(() => l("USD")), D = () => {
		t("50000"), b("20000"), S("12000"), w("25"), E(l("USD"));
	}, O = r(o(e), o(n), o(x), o(C));
	return (0, y.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(u, {
				kicker: "Business",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(_, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Net Profit (P&L)",
						(0, y.jsx)(g, {
							onClick: D,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Build a mini income statement: revenue − COGS − OpEx − tax to arrive at net profit."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(m, {
						label: "Revenue",
						prefix: s(T),
						flag: i(T),
						value: e,
						onChange: t
					}),
					(0, y.jsx)(m, {
						label: "COGS",
						prefix: s(T),
						flag: i(T),
						value: n,
						onChange: b,
						hint: "Cost of goods sold"
					}),
					(0, y.jsx)(m, {
						label: "Operating Expenses",
						prefix: s(T),
						flag: i(T),
						value: x,
						onChange: S
					}),
					(0, y.jsx)(m, {
						label: "Tax Rate",
						suffix: "%",
						value: C,
						onChange: w
					}),
					(0, y.jsx)(h, {
						value: T,
						onChange: E
					})
				]
			}),
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(p, {
					label: "Net Profit",
					value: c(O.net, T),
					sub: `Net margin ${a(O.netMargin, 2)}% · gross margin ${a(O.grossMargin, 2)}%`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Revenue",
							value: c(o(e), T)
						}),
						(0, y.jsx)(d, {
							label: "COGS",
							value: c(o(n), T)
						}),
						(0, y.jsx)(d, {
							label: "Gross Profit",
							value: c(O.grossProfit, T),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Operating Expenses",
							value: c(o(x), T)
						}),
						(0, y.jsx)(d, {
							label: "Operating Profit",
							value: c(O.operatingProfit, T),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: `Tax (${a(o(C), 2)}%)`,
							value: c(O.tax, T)
						}),
						(0, y.jsx)(d, {
							label: "Net Profit",
							value: c(O.net, T),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Gross Margin",
							value: `${a(O.grossMargin, 2)}%`
						}),
						(0, y.jsx)(d, {
							label: "Net Margin",
							value: `${a(O.netMargin, 2)}%`
						})
					]
				})]
			})
		]
	});
}
export { b as NetProfitCalc };
