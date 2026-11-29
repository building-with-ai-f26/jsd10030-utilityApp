import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { q as r } from "./extra-KjkawUoU.js";
import { _ as i, a, s as o, v as s, y as c } from "./calc-CKJc2HP8.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-DSvfKVO0.js";
import { t as h } from "./currency-select-DaEwcXVl.js";
import { t as g } from "./reset-button-B03I8PpX.js";
import { r as _ } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/roi.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("10000"), [n, b] = v.useState("18500"), [x, S] = v.useState("5"), [C, w] = v.useState(() => l("USD")), T = () => {
		t("10000"), b("18500"), S("5"), w(l("USD"));
	}, { totalRoi: E, cagr: D, gain: O } = r(o(e), o(n), o(x));
	return (0, y.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(u, {
				kicker: "Finance",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(_, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"ROI",
						(0, y.jsx)(g, {
							onClick: T,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Total return on investment plus annualized growth rate (CAGR) over the holding period."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(m, {
						label: "Initial Investment",
						prefix: s(C),
						flag: i(C),
						value: e,
						onChange: t
					}),
					(0, y.jsx)(m, {
						label: "Final Value",
						prefix: s(C),
						flag: i(C),
						value: n,
						onChange: b
					}),
					(0, y.jsx)(m, {
						label: "Holding Period",
						suffix: "years",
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
					label: "Total ROI",
					value: `${a(E, 2)}%`,
					sub: `Gain of ${c(O, C)} over ${x} years`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Initial Investment",
							value: c(o(e), C)
						}),
						(0, y.jsx)(d, {
							label: "Final Value",
							value: c(o(n), C)
						}),
						(0, y.jsx)(d, {
							label: "Absolute Gain",
							value: c(O, C),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Total ROI",
							value: `${a(E, 2)}%`,
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Annualized (CAGR)",
							value: `${a(D, 2)}%`,
							sub: "Geometric mean return / year"
						}),
						(0, y.jsx)(d, {
							label: "Growth Multiple",
							value: `${a(o(n) / Math.max(o(e), 1), 2)}×`
						})
					]
				})]
			})
		]
	});
}
export { b as RoiCalc };
