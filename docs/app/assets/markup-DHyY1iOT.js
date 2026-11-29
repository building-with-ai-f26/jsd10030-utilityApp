import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { M as r } from "./extra-KjkawUoU.js";
import { _ as i, a, s as o, v as s, y as c } from "./calc-CKJc2HP8.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-DSvfKVO0.js";
import { t as h } from "./currency-select-DaEwcXVl.js";
import { t as g } from "./reset-button-B03I8PpX.js";
import { s as _ } from "./catalog-BXe2qTK9.js";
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
	}, { sellingPrice: T, margin: E } = r(o(e), o(n)), D = T - o(e);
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
						prefix: s(S),
						flag: i(S),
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
								className: "palm-btn-ghost palm-pressable text-xs py-1.5 " + (o(n) === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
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
					sub: `Cost ${c(o(e), S)} + ${a(o(n), 2)}% markup`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Cost",
							value: c(o(e), S)
						}),
						(0, y.jsx)(d, {
							label: "Markup Applied",
							value: `${a(o(n), 2)}%`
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
