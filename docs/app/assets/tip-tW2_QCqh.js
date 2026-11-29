import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { _ as r, f as i, s as a, v as o, y as s } from "./calc-CKJc2HP8.js";
import { t as c } from "./preferred-currency-B3-nUSZc.js";
import { a as l, i as u, n as d, r as f, t as p } from "./primitives-DSvfKVO0.js";
import { t as m } from "./currency-select-DaEwcXVl.js";
import { t as h } from "./reset-button-B03I8PpX.js";
import { n as g } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/tip.tsx
var _ = e(t(), 1), v = n(), y = [
	10,
	12,
	15,
	18,
	20,
	25
];
function b() {
	let [e, t] = _.useState(""), [n, b] = _.useState(""), x = n || "15", [S, C] = _.useState(""), w = S || "2", [T, E] = _.useState(() => c("USD")), D = () => {
		t(""), b(""), C(""), E(c("USD"));
	}, { tipAmt: O, total: k, perPerson: A, tipPerPerson: j } = i(a(e), a(x), Math.max(1, a(w)));
	return (0, v.jsxs)(d, {
		className: "palm-page-enter p-5 tipping-fields",
		children: [
			(0, v.jsx)(l, {
				kicker: "Dining",
				children: (0, v.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, v.jsx)(g, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Tip Calculator",
						(0, v.jsx)(h, {
							onClick: D,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, v.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Split the bill and tip fairly across any number of diners."
			}),
			(0, v.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, v.jsx)(p, {
						label: "Bill Amount",
						prefix: o(T),
						flag: r(T),
						value: e,
						placeholder: "0.00",
						onChange: t
					}),
					(0, v.jsxs)("div", { children: [
						(0, v.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [(0, v.jsx)("span", {
								className: "text-sm font-medium",
								children: "Tip Percentage"
							}), (0, v.jsxs)("span", {
								className: "text-[11px] text-muted-foreground tabular-nums",
								children: [x, "%"]
							})]
						}),
						(0, v.jsx)("div", {
							className: "grid grid-cols-6 gap-1.5 mb-2",
							children: y.map((e) => (0, v.jsxs)("button", {
								onClick: () => b(String(e)),
								className: "palm-btn-ghost palm-pressable text-xs py-1.5 " + (a(x) === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: [e, "%"]
							}, e))
						}),
						(0, v.jsx)(p, {
							label: "Custom tip",
							placeholder: "15",
							value: n,
							onChange: b,
							suffix: "%"
						})
					] }),
					(0, v.jsx)(p, {
						label: "Number of People",
						suffix: "pax",
						value: S,
						placeholder: "2",
						onChange: C
					}),
					(0, v.jsx)(m, {
						value: T,
						onChange: E
					})
				]
			}),
			e.trim() ? (0, v.jsxs)("div", {
				className: "mt-5",
				children: [(0, v.jsx)(f, {
					label: "Per Person",
					value: s(A, T),
					sub: `Including ${s(j, T)} tip each`
				}), (0, v.jsxs)("div", {
					className: "px-1",
					children: [
						(0, v.jsx)(u, {
							label: "Bill Subtotal",
							value: s(a(e), T)
						}),
						(0, v.jsx)(u, {
							label: "Tip Amount",
							value: s(O, T),
							highlight: !0
						}),
						(0, v.jsx)(u, {
							label: "Grand Total",
							value: s(k, T)
						}),
						(0, v.jsx)(u, {
							label: "Tip Per Person",
							value: s(j, T)
						})
					]
				})]
			}) : (0, v.jsx)("p", {
				className: "mt-5 text-sm text-muted-foreground",
				children: "Enter a bill amount to see your result."
			})
		]
	});
}
export { b as TipCalc };
