import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { z as r } from "./extra-KjkawUoU.js";
import { _ as i, a, s as o, v as s, y as c } from "./calc-CKJc2HP8.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-DSvfKVO0.js";
import { t as h } from "./currency-select-DaEwcXVl.js";
import { t as g } from "./reset-button-B03I8PpX.js";
import { w as _ } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/profit-margin.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("200"), [n, b] = v.useState("120"), [x, S] = v.useState(() => l("USD")), C = () => {
		t("200"), b("120"), S(l("USD"));
	}, { margin: w, markup: T } = r(o(e), o(n)), E = o(e) - o(n);
	return (0, y.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(u, {
				kicker: "Business",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(_, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Profit Margin",
						(0, y.jsx)(g, {
							onClick: C,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Compute your profit margin from revenue and cost — and the matching markup percentage on cost."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(m, {
						label: "Revenue",
						prefix: s(x),
						flag: i(x),
						value: e,
						onChange: t
					}),
					(0, y.jsx)(m, {
						label: "Cost",
						prefix: s(x),
						flag: i(x),
						value: n,
						onChange: b
					}),
					(0, y.jsx)(h, {
						value: x,
						onChange: S
					})
				]
			}),
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(p, {
					label: "Profit Margin",
					value: `${a(w, 2)}%`,
					sub: `Profit ${c(E, x)} on revenue ${c(o(e), x)}`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Revenue",
							value: c(o(e), x)
						}),
						(0, y.jsx)(d, {
							label: "Cost",
							value: c(o(n), x)
						}),
						(0, y.jsx)(d, {
							label: "Profit",
							value: c(E, x),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Margin",
							value: `${a(w, 2)}%`,
							sub: "Profit ÷ revenue",
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Markup",
							value: `${a(T, 2)}%`,
							sub: "Profit ÷ cost"
						})
					]
				})]
			})
		]
	});
}
export { b as ProfitMarginCalc };
