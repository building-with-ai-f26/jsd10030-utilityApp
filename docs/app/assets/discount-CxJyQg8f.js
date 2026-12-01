import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { _ as r, a as i, o as a } from "./calc-DSVK-0NG.js";
import "./preferred-currency-B3-nUSZc.js";
import { a as o, i as s, n as c, r as l, t as u } from "./primitives-Cu4slWPr.js";
import { t as d } from "./reset-button-CoFf9SFk.js";
import { o as f } from "./catalog-DNQ9JyP7.js";
// catalog/components/calculators/discount.tsx
var p = e(t(), 1), m = n(), h = [
	5,
	10,
	15,
	20,
	25,
	30,
	40,
	50
];
function g() {
	let [e, t] = p.useState("200"), [n, g] = p.useState("25"), [_, v] = p.useState("0"), [y, b] = p.useState("1"), x = () => {
		t("200"), g("25"), v("0"), b("1");
	}, S = a(e) * Math.max(1, a(y)), C = S * (1 - a(n) / 100), w = C * (1 - a(_) / 100), T = S - w, E = S > 0 ? T / S * 100 : 0, D = w / Math.max(1, a(y));
	return (0, m.jsxs)(c, {
		className: "palm-page-enter p-5",
		children: [
			(0, m.jsx)(o, {
				kicker: "Shopping",
				children: (0, m.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, m.jsx)(f, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Discount Calculator",
						(0, m.jsx)(d, {
							onClick: x,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, m.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Stack two discounts, factor in quantity, and find the effective saving — useful for sale-day shopping."
			}),
			(0, m.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, m.jsx)(u, {
						label: "List Price",
						prefix: r("USD"),
						value: e,
						onChange: t,
						suffix: "each"
					}),
					(0, m.jsx)(u, {
						label: "Quantity",
						value: y,
						onChange: b,
						suffix: "×"
					}),
					(0, m.jsxs)("div", { children: [
						(0, m.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [(0, m.jsx)("span", {
								className: "text-sm font-medium",
								children: "Primary Discount"
							}), (0, m.jsxs)("span", {
								className: "text-[11px] text-muted-foreground tabular-nums",
								children: [n, "%"]
							})]
						}),
						(0, m.jsx)("div", {
							className: "grid grid-cols-4 gap-1.5 mb-2",
							children: h.slice(0, 8).map((e) => (0, m.jsxs)("button", {
								onClick: () => g(String(e)),
								className: "palm-btn-ghost palm-pressable text-xs py-1.5 " + (a(n) === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: [e, "%"]
							}, e))
						}),
						(0, m.jsx)(u, {
							label: "",
							value: n,
							onChange: g,
							suffix: "%"
						})
					] }),
					(0, m.jsx)(u, {
						label: "Extra / Coupon Discount",
						suffix: "%",
						value: _,
						onChange: v,
						hint: "Stacked on top"
					})
				]
			}),
			(0, m.jsxs)("div", {
				className: "mt-5",
				children: [(0, m.jsx)(l, {
					label: "You Pay",
					value: `$${i(w, 2)}`,
					sub: `Effective ${i(E, 1)}% off · ${y} unit(s)`
				}), (0, m.jsxs)("div", {
					className: "px-1",
					children: [
						(0, m.jsx)(s, {
							label: "List Total",
							value: `$${i(S, 2)}`
						}),
						(0, m.jsx)(s, {
							label: "After First Discount",
							value: `$${i(C, 2)}`
						}),
						(0, m.jsx)(s, {
							label: "You Saved",
							value: `$${i(T, 2)}`,
							highlight: !0
						}),
						(0, m.jsx)(s, {
							label: "Per Unit Price",
							value: `$${i(D, 2)}`
						}),
						(0, m.jsx)(s, {
							label: "Effective Discount",
							value: `${i(E, 2)}%`
						})
					]
				})]
			})
		]
	});
}
export { g as DiscountCalc };
