import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { u as r } from "./extra-KjkawUoU.js";
import { _ as i, a, s as o, v as s, y as c } from "./calc-CKJc2HP8.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-DSvfKVO0.js";
import { t as h } from "./currency-select-DaEwcXVl.js";
import { t as g } from "./reset-button-B03I8PpX.js";
import { l as _ } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/break-even.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("10000"), [n, b] = v.useState("25"), [x, S] = v.useState("10"), [C, w] = v.useState(() => l("USD")), T = () => {
		t("10000"), b("25"), S("10"), w(l("USD"));
	}, E = r(o(e), o(n), o(x)), D = isFinite(E.units) && E.contribution > 0;
	return (0, y.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(u, {
				kicker: "Business",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(_, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Break-even Units",
						(0, y.jsx)(g, {
							onClick: T,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Find the unit sales needed to cover fixed costs. Break-even = Fixed Cost ÷ (Price − Variable Cost)."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(m, {
						label: "Fixed Costs",
						prefix: s(C),
						flag: i(C),
						value: e,
						onChange: t,
						hint: "Rent, salaries, etc."
					}),
					(0, y.jsx)(m, {
						label: "Price per Unit",
						prefix: s(C),
						flag: i(C),
						value: n,
						onChange: b
					}),
					(0, y.jsx)(m, {
						label: "Variable Cost per Unit",
						prefix: s(C),
						flag: i(C),
						value: x,
						onChange: S
					}),
					(0, y.jsx)(h, {
						value: C,
						onChange: w
					})
				]
			}),
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(p, {
					label: "Break-even Units",
					value: D ? a(E.units, 0) : "—",
					sub: D ? `Revenue at break-even ${c(E.revenueAtBreakEven, C)}` : "Price must exceed variable cost"
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Fixed Costs",
							value: c(o(e), C)
						}),
						(0, y.jsx)(d, {
							label: "Price per Unit",
							value: c(o(n), C)
						}),
						(0, y.jsx)(d, {
							label: "Variable Cost / Unit",
							value: c(o(x), C)
						}),
						(0, y.jsx)(d, {
							label: "Contribution / Unit",
							value: c(E.contribution, C),
							sub: "Price − variable cost",
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Break-even Units",
							value: D ? a(E.units, 0) : "—",
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Revenue at Break-even",
							value: c(E.revenueAtBreakEven, C)
						})
					]
				})]
			})
		]
	});
}
export { b as BreakEvenCalc };
