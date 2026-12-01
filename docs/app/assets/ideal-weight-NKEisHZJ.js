import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { S as r } from "./extra-J_5CuJn_.js";
import { a as i, o as a } from "./calc-DSVK-0NG.js";
import { a as o, i as s, n as c, r as l, t as u } from "./primitives-DI4pWGX-.js";
import { t as d } from "./reset-button-CpJ9VLeL.js";
import { l as f } from "./catalog-DT7u2GeG.js";
// catalog/components/calculators/ideal-weight.tsx
var p = e(t(), 1), m = n();
function h() {
	let [e, t] = p.useState("175"), [n, h] = p.useState("male"), g = () => {
		t("175"), h("male");
	}, _ = r(a(e), n);
	return (0, m.jsxs)(c, {
		className: "palm-page-enter p-5",
		children: [
			(0, m.jsx)(o, {
				kicker: "Personal",
				children: (0, m.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, m.jsx)(f, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Ideal Weight",
						(0, m.jsx)(d, {
							onClick: g,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, m.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Reference body weight from the Devine, Hamwi and Robinson formulas, plus a ±2 SD healthy range."
			}),
			(0, m.jsxs)("div", {
				className: "space-y-3",
				children: [(0, m.jsx)(u, {
					label: "Height",
					suffix: "cm",
					value: e,
					onChange: t
				}), (0, m.jsxs)("label", {
					className: "block",
					children: [(0, m.jsx)("div", {
						className: "text-sm font-medium mb-1.5",
						children: "Sex"
					}), (0, m.jsx)("div", {
						className: "grid grid-cols-2 gap-1",
						children: ["male", "female"].map((e) => (0, m.jsx)("button", {
							onClick: () => h(e),
							className: "palm-btn-ghost palm-pressable text-sm py-1.5 capitalize " + (n === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
							children: e
						}, e))
					})]
				})]
			}),
			(0, m.jsxs)("div", {
				className: "mt-5",
				children: [
					(0, m.jsx)(l, {
						label: "Healthy Range (±2 SD)",
						value: `${i(_.sdRange.low, 1)} – ${i(_.sdRange.high, 1)} kg`,
						sub: `Average of 3 formulas = ${i(_.average, 1)} kg`
					}),
					(0, m.jsxs)("div", {
						className: "px-1",
						children: [
							(0, m.jsx)(s, {
								label: "Devine",
								value: `${i(_.devine, 1)} kg`
							}),
							(0, m.jsx)(s, {
								label: "Hamwi",
								value: `${i(_.hamwi, 1)} kg`
							}),
							(0, m.jsx)(s, {
								label: "Robinson",
								value: `${i(_.robinson, 1)} kg`
							}),
							(0, m.jsx)(s, {
								label: "Average",
								value: `${i(_.average, 1)} kg`
							}),
							(0, m.jsx)(s, {
								label: "Std Deviation",
								value: `${i(_.sd, 1)} kg`
							}),
							(0, m.jsx)(s, {
								label: "Low (−2 SD)",
								value: `${i(_.sdRange.low, 1)} kg`,
								highlight: !0
							}),
							(0, m.jsx)(s, {
								label: "High (+2 SD)",
								value: `${i(_.sdRange.high, 1)} kg`,
								highlight: !0
							})
						]
					}),
					(0, m.jsx)("div", {
						className: "text-[11px] text-muted-foreground/70 mt-2 leading-snug",
						children: "±2 SD covers ≈ 95 % of the healthy population — values outside this range warrant a closer look."
					})
				]
			})
		]
	});
}
export { h as IdealWeightCalc };
