import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { r } from "./accuracy-BXEOpoX5.js";
import { a as i, g as a, h as o, m as s, o as c } from "./calc-DApcuf_b.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-zubUpOUD.js";
import { t as h } from "./currency-select-DJD2MjQR.js";
import { t as g } from "./reset-button-k2Mt5cmZ.js";
import { w as _ } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/profit-margin.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("200"), [n, b] = v.useState("120"), [x, S] = v.useState(() => l("USD")), C = () => {
		t("200"), b("120"), S(l("USD"));
	}, { margin: w, markup: T } = r(c(e), c(n)), E = c(e) - c(n);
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
						prefix: o(x),
						flag: s(x),
						value: e,
						onChange: t
					}),
					(0, y.jsx)(m, {
						label: "Cost",
						prefix: o(x),
						flag: s(x),
						value: n,
						onChange: b
					}),
					(0, y.jsx)(h, {
						value: x,
						onChange: S
					})
				]
			}),
			w === null && (0, y.jsx)("p", {
				role: "status",
				children: "Margin percentage is undefined when revenue is zero. The monetary profit or loss is still shown."
			}),
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(p, {
					label: "Profit Margin",
					value: w === null ? "Undefined" : `${i(w, 2)}%`,
					sub: `Profit ${a(E, x)} on revenue ${a(c(e), x)}`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Revenue",
							value: a(c(e), x)
						}),
						(0, y.jsx)(d, {
							label: "Cost",
							value: a(c(n), x)
						}),
						(0, y.jsx)(d, {
							label: "Profit",
							value: a(E, x),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Margin",
							value: w === null ? "Undefined" : `${i(w, 2)}%`,
							sub: "Profit ÷ revenue",
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Markup",
							value: T === null ? "Undefined" : `${i(T, 2)}%`,
							sub: "Profit ÷ cost"
						})
					]
				})]
			})
		]
	});
}
export { b as ProfitMarginCalc };
