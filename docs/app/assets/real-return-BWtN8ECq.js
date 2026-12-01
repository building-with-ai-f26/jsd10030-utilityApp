import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { F as r } from "./extra-J_5CuJn_.js";
import { a as i, o as a } from "./calc-DSVK-0NG.js";
import "./preferred-currency-BU8HbZPm.js";
import { a as o, i as s, n as c, r as l, t as u } from "./primitives-DI4pWGX-.js";
import { t as d } from "./reset-button-CpJ9VLeL.js";
import { t as f } from "./arrow-down-up-C68N7ar3.js";
// catalog/components/calculators/real-return.tsx
var p = e(t(), 1), m = n(), h = [
	4,
	6,
	8,
	10,
	12
], g = [
	2,
	3,
	5,
	7
];
function _() {
	let [e, t] = p.useState("8"), [n, _] = p.useState("3"), v = () => {
		t("8"), _("3");
	}, { realReturn: y } = r(a(e), a(n)), b = a(e) - y;
	return (0, m.jsxs)(c, {
		className: "palm-page-enter p-5",
		children: [
			(0, m.jsx)(o, {
				kicker: "Finance",
				children: (0, m.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, m.jsx)(f, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Real Return",
						(0, m.jsx)(d, {
							onClick: v,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, m.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Fisher equation: real return = (1 + nominal) ÷ (1 + inflation) − 1. Inflation quietly eats your gains."
			}),
			(0, m.jsxs)("div", {
				className: "space-y-3",
				children: [(0, m.jsxs)("div", { children: [
					(0, m.jsxs)("div", {
						className: "flex items-center justify-between mb-1.5",
						children: [(0, m.jsx)("span", {
							className: "text-sm font-medium",
							children: "Nominal Return"
						}), (0, m.jsxs)("span", {
							className: "text-[11px] text-muted-foreground tabular-nums",
							children: [e, "%"]
						})]
					}),
					(0, m.jsx)("div", {
						className: "grid grid-cols-5 gap-1.5 mb-2",
						children: h.map((n) => (0, m.jsxs)("button", {
							onClick: () => t(String(n)),
							className: "palm-btn-ghost palm-pressable text-xs py-1.5 " + (a(e) === n ? "ring-2 ring-[var(--palm-accent)]" : ""),
							children: [n, "%"]
						}, n))
					}),
					(0, m.jsx)(u, {
						label: "",
						value: e,
						onChange: t,
						suffix: "%"
					})
				] }), (0, m.jsxs)("div", { children: [
					(0, m.jsxs)("div", {
						className: "flex items-center justify-between mb-1.5",
						children: [(0, m.jsx)("span", {
							className: "text-sm font-medium",
							children: "Inflation Rate"
						}), (0, m.jsxs)("span", {
							className: "text-[11px] text-muted-foreground tabular-nums",
							children: [n, "%"]
						})]
					}),
					(0, m.jsx)("div", {
						className: "grid grid-cols-4 gap-1.5 mb-2",
						children: g.map((e) => (0, m.jsxs)("button", {
							onClick: () => _(String(e)),
							className: "palm-btn-ghost palm-pressable text-xs py-1.5 " + (a(n) === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
							children: [e, "%"]
						}, e))
					}),
					(0, m.jsx)(u, {
						label: "",
						value: n,
						onChange: _,
						suffix: "%"
					})
				] })]
			}),
			(0, m.jsxs)("div", {
				className: "mt-5",
				children: [(0, m.jsx)(l, {
					label: "Real Return",
					value: `${i(y, 2)}%`,
					sub: `Nominal ${i(a(e), 2)}% − inflation ${i(a(n), 2)}%`
				}), (0, m.jsxs)("div", {
					className: "px-1",
					children: [
						(0, m.jsx)(s, {
							label: "Nominal Return",
							value: `${i(a(e), 2)}%`
						}),
						(0, m.jsx)(s, {
							label: "Inflation Rate",
							value: `${i(a(n), 2)}%`
						}),
						(0, m.jsx)(s, {
							label: "Real Return",
							value: `${i(y, 2)}%`,
							highlight: !0
						}),
						(0, m.jsx)(s, {
							label: "Purchasing Power Loss",
							value: `${i(b, 2)}%`,
							sub: "Nominal − real return",
							highlight: !0
						})
					]
				})]
			})
		]
	});
}
export { _ as RealReturnCalc };
