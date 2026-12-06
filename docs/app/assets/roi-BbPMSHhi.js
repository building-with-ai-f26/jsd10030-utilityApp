import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { N as r } from "./extra-BQd2TLMK.js";
import { a as i, g as a, h as o, m as s, o as c } from "./calc-DApcuf_b.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-zubUpOUD.js";
import { t as h } from "./currency-select-DJD2MjQR.js";
import { t as g } from "./reset-button-k2Mt5cmZ.js";
import { r as _ } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/roi.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("10000"), [n, b] = v.useState("18500"), [x, S] = v.useState("5"), [C, w] = v.useState(() => l("USD")), T = () => {
		t("10000"), b("18500"), S("5"), w(l("USD"));
	}, { totalRoi: E, cagr: D, gain: O } = r(c(e), c(n), c(x));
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
						prefix: o(C),
						flag: s(C),
						value: e,
						onChange: t
					}),
					(0, y.jsx)(m, {
						label: "Final Value",
						prefix: o(C),
						flag: s(C),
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
					value: `${i(E, 2)}%`,
					sub: `Gain of ${a(O, C)} over ${x} years`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Initial Investment",
							value: a(c(e), C)
						}),
						(0, y.jsx)(d, {
							label: "Final Value",
							value: a(c(n), C)
						}),
						(0, y.jsx)(d, {
							label: "Absolute Gain",
							value: a(O, C),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Total ROI",
							value: `${i(E, 2)}%`,
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Annualized (CAGR)",
							value: `${i(D, 2)}%`,
							sub: "Geometric mean return / year"
						}),
						(0, y.jsx)(d, {
							label: "Growth Multiple",
							value: `${i(c(n) / Math.max(c(e), 1), 2)}×`
						})
					]
				})]
			})
		]
	});
}
export { b as RoiCalc };
