import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { A as r } from "./extra-J_5CuJn_.js";
import { _ as i, a, g as o, o as s, v as c } from "./calc-DSVK-0NG.js";
import { t as l } from "./preferred-currency-BU8HbZPm.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-DI4pWGX-.js";
import { t as h } from "./currency-select-Bn2qFe7S.js";
import { t as g } from "./reset-button-CpJ9VLeL.js";
import { O as _ } from "./catalog-DT7u2GeG.js";
// catalog/components/calculators/net-profit.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("50000"), [n, b] = v.useState("20000"), [x, S] = v.useState("12000"), [C, w] = v.useState("25"), [T, E] = v.useState(() => l("USD")), D = () => {
		t("50000"), b("20000"), S("12000"), w("25"), E(l("USD"));
	}, O = r(s(e), s(n), s(x), s(C));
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
						prefix: i(T),
						flag: o(T),
						value: e,
						onChange: t
					}),
					(0, y.jsx)(m, {
						label: "COGS",
						prefix: i(T),
						flag: o(T),
						value: n,
						onChange: b,
						hint: "Cost of goods sold"
					}),
					(0, y.jsx)(m, {
						label: "Operating Expenses",
						prefix: i(T),
						flag: o(T),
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
							value: c(s(e), T)
						}),
						(0, y.jsx)(d, {
							label: "COGS",
							value: c(s(n), T)
						}),
						(0, y.jsx)(d, {
							label: "Gross Profit",
							value: c(O.grossProfit, T),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Operating Expenses",
							value: c(s(x), T)
						}),
						(0, y.jsx)(d, {
							label: "Operating Profit",
							value: c(O.operatingProfit, T),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: `Tax (${a(s(C), 2)}%)`,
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
