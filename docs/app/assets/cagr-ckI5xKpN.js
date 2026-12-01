import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { s as r } from "./extra-J_5CuJn_.js";
import { _ as i, a, g as o, o as s, v as c } from "./calc-DSVK-0NG.js";
import { t as l } from "./preferred-currency-BU8HbZPm.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-DI4pWGX-.js";
import { t as h } from "./currency-select-Bn2qFe7S.js";
import { t as g } from "./reset-button-CpJ9VLeL.js";
import { r as _ } from "./catalog-DT7u2GeG.js";
// catalog/components/calculators/cagr.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("10000"), [n, b] = v.useState("25000"), [x, S] = v.useState("6"), [C, w] = v.useState(() => l("USD")), T = () => {
		t("10000"), b("25000"), S("6"), w(l("USD"));
	}, E = r(s(e), s(n), s(x)), D = s(n) - s(e), O = s(e) > 0 ? D / s(e) * 100 : 0, k = s(e) > 0 ? s(n) / s(e) : 0;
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
						prefix: i(C),
						flag: o(C),
						value: e,
						onChange: t
					}),
					(0, y.jsx)(m, {
						label: "Ending Value",
						prefix: i(C),
						flag: o(C),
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
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(p, {
					label: "CAGR",
					value: `${a(E, 2)}%`,
					sub: `${c(s(e), C)} → ${c(s(n), C)} over ${x} years`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Starting Value",
							value: c(s(e), C)
						}),
						(0, y.jsx)(d, {
							label: "Ending Value",
							value: c(s(n), C)
						}),
						(0, y.jsx)(d, {
							label: "Absolute Gain",
							value: c(D, C)
						}),
						(0, y.jsx)(d, {
							label: "Total ROI",
							value: `${a(O, 2)}%`
						}),
						(0, y.jsx)(d, {
							label: "CAGR",
							value: `${a(E, 2)}%`,
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Growth Multiple",
							value: `${a(k, 2)}×`
						})
					]
				})]
			})
		]
	});
}
export { b as CagrCalc };
