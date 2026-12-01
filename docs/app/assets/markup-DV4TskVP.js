import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { E as r } from "./extra-J_5CuJn_.js";
import { _ as i, a, g as o, o as s, v as c } from "./calc-DSVK-0NG.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-Cu4slWPr.js";
import { t as h } from "./currency-select-DdpBPU4e.js";
import { t as g } from "./reset-button-CoFf9SFk.js";
import { s as _ } from "./catalog-DNQ9JyP7.js";
// catalog/components/calculators/markup.tsx
var v = e(t(), 1), y = n(), b = [
	10,
	15,
	20,
	25,
	30,
	50,
	75,
	100
];
function x() {
	let [e, t] = v.useState("100"), [n, x] = v.useState("40"), [S, C] = v.useState(() => l("USD")), w = () => {
		t("100"), x("40"), C(l("USD"));
	}, { sellingPrice: T, margin: E } = r(s(e), s(n)), D = T - s(e);
	return (0, y.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(u, {
				kicker: "Business",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(_, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Markup Calculator",
						(0, y.jsx)(g, {
							onClick: w,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Set the cost and a markup percentage to compute the selling price and the resulting profit margin."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(m, {
						label: "Cost",
						prefix: i(S),
						flag: o(S),
						value: e,
						onChange: t
					}),
					(0, y.jsxs)("div", { children: [
						(0, y.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [(0, y.jsx)("span", {
								className: "text-sm font-medium",
								children: "Markup"
							}), (0, y.jsxs)("span", {
								className: "text-[11px] text-muted-foreground tabular-nums",
								children: [n, "%"]
							})]
						}),
						(0, y.jsx)("div", {
							className: "grid grid-cols-4 gap-1.5 mb-2",
							children: b.map((e) => (0, y.jsxs)("button", {
								onClick: () => x(String(e)),
								className: "palm-btn-ghost palm-pressable text-xs py-1.5 " + (s(n) === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: [e, "%"]
							}, e))
						}),
						(0, y.jsx)(m, {
							label: "",
							value: n,
							onChange: x,
							suffix: "%"
						})
					] }),
					(0, y.jsx)(h, {
						value: S,
						onChange: C
					})
				]
			}),
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(p, {
					label: "Selling Price",
					value: c(T, S),
					sub: `Cost ${c(s(e), S)} + ${a(s(n), 2)}% markup`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Cost",
							value: c(s(e), S)
						}),
						(0, y.jsx)(d, {
							label: "Markup Applied",
							value: `${a(s(n), 2)}%`
						}),
						(0, y.jsx)(d, {
							label: "Profit",
							value: c(D, S),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Resulting Margin",
							value: `${a(E, 2)}%`,
							sub: "Profit ÷ selling price",
							highlight: !0
						})
					]
				})]
			})
		]
	});
}
export { x as MarkupCalc };
