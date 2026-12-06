import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { s as r } from "./extra-BQd2TLMK.js";
import { a as i, g as a, h as o, m as s, o as c } from "./calc-DApcuf_b.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-zubUpOUD.js";
import { t as h } from "./currency-select-DJD2MjQR.js";
import { t as g } from "./reset-button-k2Mt5cmZ.js";
import { _ } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/cashback.tsx
var v = e(t(), 1), y = n(), b = [
	1,
	1.5,
	2,
	3,
	5,
	10
];
function x() {
	let [e, t] = v.useState("1000"), [n, x] = v.useState("5"), [S, C] = v.useState(() => l("USD")), w = () => {
		t("1000"), x("5"), C(l("USD"));
	}, { earned: T, netCost: E } = r(c(e), c(n));
	return (0, y.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(u, {
				kicker: "Personal",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(_, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Cashback",
						(0, y.jsx)(g, {
							onClick: w,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "How much cashback you earn on a purchase and the effective net cost after the rebate."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(m, {
						label: "Purchase Amount",
						prefix: o(S),
						flag: s(S),
						value: e,
						onChange: t
					}),
					(0, y.jsxs)("div", { children: [
						(0, y.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [(0, y.jsx)("span", {
								className: "text-sm font-medium",
								children: "Cashback Rate"
							}), (0, y.jsxs)("span", {
								className: "text-[11px] text-muted-foreground tabular-nums",
								children: [n, "%"]
							})]
						}),
						(0, y.jsx)("div", {
							className: "grid grid-cols-6 gap-1.5 mb-2",
							children: b.map((e) => (0, y.jsxs)("button", {
								onClick: () => x(String(e)),
								className: "palm-btn-ghost palm-pressable text-xs py-1.5 " + (c(n) === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: [e, "%"]
							}, e))
						}),
						(0, y.jsx)(m, {
							label: "",
							suffix: "%",
							value: n,
							onChange: x
						})
					] }),
					(0, y.jsx)(h, {
						value: S,
						onChange: C
					})
				]
			}),
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(p, {
					label: "Cashback Earned",
					value: a(T, S),
					sub: `${i(c(n), 2)}% on a ${a(c(e), S)} purchase`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(d, {
							label: "Purchase Amount",
							value: a(c(e), S)
						}),
						(0, y.jsx)(d, {
							label: "Cashback Rate",
							value: `${i(c(n), 2)}%`
						}),
						(0, y.jsx)(d, {
							label: "Cashback Earned",
							value: a(T, S),
							highlight: !0
						}),
						(0, y.jsx)(d, {
							label: "Net Cost",
							value: a(E, S)
						})
					]
				})]
			})
		]
	});
}
export { x as CashbackCalc };
