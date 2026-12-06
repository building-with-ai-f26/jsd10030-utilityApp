import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { n as r } from "./accuracy-BXEOpoX5.js";
import { a as i, g as a, h as o, m as s, o as c } from "./calc-DApcuf_b.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-zubUpOUD.js";
import { t as h } from "./currency-select-DJD2MjQR.js";
import { t as g } from "./reset-button-k2Mt5cmZ.js";
import { O as _ } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/net-profit.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("50000"), [n, b] = v.useState("20000"), [x, S] = v.useState("12000"), [C, w] = v.useState("25"), [T, E] = v.useState(() => l("USD")), D = () => {
		t("50000"), b("20000"), S("12000"), w("25"), E(l("USD"));
	}, O = r(c(e), c(n), c(x), c(C)), k = (e) => e === null ? "Undefined — revenue is zero" : `${i(e, 2)}%`;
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
						prefix: o(T),
						flag: s(T),
						value: e,
						onChange: t
					}),
					(0, y.jsx)(m, {
						label: "COGS",
						prefix: o(T),
						flag: s(T),
						value: n,
						onChange: b,
						hint: "Cost of goods sold"
					}),
					(0, y.jsx)(m, {
						label: "Operating Expenses",
						prefix: o(T),
						flag: s(T),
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
					value: a(O.net, T),
					sub: `Net margin ${k(O.netMargin)} · gross margin ${k(O.grossMargin)}`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Revenue",
							value: a(c(e), T)
						}),
						(0, y.jsx)(d, {
							label: "COGS",
							value: a(c(n), T)
						}),
						(0, y.jsx)(d, {
							label: "Gross Profit",
							value: a(O.grossProfit, T),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Operating Expenses",
							value: a(c(x), T)
						}),
						(0, y.jsx)(d, {
							label: "Operating Profit",
							value: a(O.operatingProfit, T),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: `Tax (${i(c(C), 2)}%)`,
							value: a(O.tax, T)
						}),
						(0, y.jsx)(d, {
							label: "Net Profit",
							value: a(O.net, T),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Gross Margin",
							value: `${k(O.grossMargin)}`
						}),
						(0, y.jsx)(d, {
							label: "Net Margin",
							value: `${k(O.netMargin)}`
						})
					]
				})]
			})
		]
	});
}
export { b as NetProfitCalc };
