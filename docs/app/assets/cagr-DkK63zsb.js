import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { t as r } from "./accuracy-BXEOpoX5.js";
import { a as i, g as a, h as o, m as s, o as c } from "./calc-DApcuf_b.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-zubUpOUD.js";
import { t as h } from "./currency-select-DJD2MjQR.js";
import { t as g } from "./reset-button-k2Mt5cmZ.js";
import { r as _ } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/cagr.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("10000"), [n, b] = v.useState("25000"), [x, S] = v.useState("6"), [C, w] = v.useState(() => l("USD")), T = () => {
		t("10000"), b("25000"), S("6"), w(l("USD"));
	}, E = r(c(e), c(n), c(x)), D = c(n) - c(e), O = c(e) > 0 ? D / c(e) * 100 : null, k = c(e) > 0 ? c(n) / c(e) : null;
	return (0, y.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(u, {
				kicker: "Finance",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(_, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"CAGR",
						(0, y.jsx)(g, {
							onClick: T,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Compound Annual Growth Rate — the constant yearly return that grows the start value into the end value."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(m, {
						label: "Starting Value",
						prefix: o(C),
						flag: s(C),
						value: e,
						onChange: t
					}),
					(0, y.jsx)(m, {
						label: "Ending Value",
						prefix: o(C),
						flag: s(C),
						value: n,
						onChange: b
					}),
					(0, y.jsx)(m, {
						label: "Period",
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
			c(e) === 0 && (0, y.jsx)("p", {
				role: "status",
				children: "Annual growth rate, percentage ROI and growth multiple are undefined when the starting value is zero; absolute gain is still shown."
			}),
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(p, {
					label: "CAGR",
					value: E === null ? "Undefined" : `${i(E, 2)}%`,
					sub: `${a(c(e), C)} → ${a(c(n), C)} over ${x} years`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Starting Value",
							value: a(c(e), C)
						}),
						(0, y.jsx)(d, {
							label: "Ending Value",
							value: a(c(n), C)
						}),
						(0, y.jsx)(d, {
							label: "Absolute Gain",
							value: a(D, C)
						}),
						(0, y.jsx)(d, {
							label: "Total ROI",
							value: O === null ? "Undefined" : `${i(O, 2)}%`
						}),
						(0, y.jsx)(d, {
							label: "CAGR",
							value: E === null ? "Undefined" : `${i(E, 2)}%`,
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Growth Multiple",
							value: k === null ? "Undefined" : `${i(k, 2)}×`
						})
					]
				})]
			})
		]
	});
}
export { b as CagrCalc };
