import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { o as t } from "./accuracy-BXEOpoX5.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { v as i } from "./extra-BQd2TLMK.js";
import { a, o } from "./calc-DApcuf_b.js";
import { a as s, i as c, n as l, r as u, t as d } from "./primitives-zubUpOUD.js";
import { t as f } from "./reset-button-k2Mt5cmZ.js";
import { l as p } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/ideal-weight.tsx
var m = e(n(), 1), h = r();
function g() {
	let [e, n] = m.useState("175"), [r, g] = m.useState("male"), _ = t(e), v = _ ? void 0 : "Enter a height greater than zero.", y = () => {
		n("175"), g("male");
	}, b = _ ? i(o(e), r) : null;
	return (0, h.jsxs)(l, {
		className: "palm-page-enter p-5",
		children: [
			(0, h.jsx)(s, {
				kicker: "Personal",
				children: (0, h.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, h.jsx)(p, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Ideal Weight",
						(0, h.jsx)(f, {
							onClick: y,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, h.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Compare reference weight estimates from the Devine, Hamwi and Robinson formulas."
			}),
			(0, h.jsxs)("div", {
				className: "space-y-3",
				children: [(0, h.jsx)(d, {
					label: "Height",
					suffix: "cm",
					value: e,
					onChange: n,
					error: v
				}), (0, h.jsxs)("label", {
					className: "block",
					children: [(0, h.jsx)("div", {
						className: "text-sm font-medium mb-1.5",
						children: "Sex"
					}), (0, h.jsx)("div", {
						className: "grid grid-cols-2 gap-1",
						children: ["male", "female"].map((e) => (0, h.jsx)("button", {
							onClick: () => g(e),
							className: "palm-btn-ghost palm-pressable text-sm py-1.5 capitalize " + (r === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
							children: e
						}, e))
					})]
				})]
			}),
			b && (0, h.jsxs)("div", {
				className: "mt-5",
				children: [(0, h.jsx)(u, {
					label: "Range of formula estimates",
					value: `${a(b.low, 1)} – ${a(b.high, 1)} kg`,
					sub: `Average of 3 formulas = ${a(b.average, 1)} kg`
				}), (0, h.jsxs)("div", {
					className: "px-1",
					children: [
						(0, h.jsx)(c, {
							label: "Devine",
							value: `${a(b.devine, 1)} kg`
						}),
						(0, h.jsx)(c, {
							label: "Hamwi",
							value: `${a(b.hamwi, 1)} kg`
						}),
						(0, h.jsx)(c, {
							label: "Robinson",
							value: `${a(b.robinson, 1)} kg`
						}),
						(0, h.jsx)(c, {
							label: "Average",
							value: `${a(b.average, 1)} kg`
						})
					]
				})]
			})
		]
	});
}
export { g as IdealWeightCalc };
