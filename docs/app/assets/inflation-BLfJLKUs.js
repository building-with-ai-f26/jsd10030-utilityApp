import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { b as i } from "./extra-BQd2TLMK.js";
import { a, g as o, h as s, m as c, o as l } from "./calc-DApcuf_b.js";
import { t as u } from "./preferred-currency-B3-nUSZc.js";
import { a as d, i as f, n as p, r as m, t as h } from "./primitives-zubUpOUD.js";
import { t as g } from "./currency-select-DJD2MjQR.js";
import { t as _ } from "./reset-button-k2Mt5cmZ.js";
import { t as v } from "./arrow-down-up-DL9tNYT0.js";
// catalog/components/calculators/inflation.tsx
var y = e(n(), 1), b = r(), x = "calc-inflation-dir", S = ["forward", "backward"];
function C() {
	let [e, n] = y.useState(() => {
		if (typeof window > "u") return "forward";
		try {
			let e = t.getItem(x);
			return e && S.includes(e) ? e : "forward";
		} catch {
			return "forward";
		}
	});
	y.useEffect(() => {
		try {
			t.setItem(x, e);
		} catch {}
	}, [e]);
	let [r, C] = y.useState("10000"), [w, T] = y.useState("3"), [E, D] = y.useState("10"), [O, k] = y.useState(() => u("USD")), A = () => {
		n("forward"), C("10000"), T("3"), D("10"), k(u("USD"));
	}, { futureValue: j, realValue: M, purchasingPowerLost: N } = i(l(r), l(w), l(E)), P = e === "forward", F = P ? j : M, I = P ? "Future Value" : "Real Value (Today)";
	return (0, b.jsxs)(p, {
		className: "palm-page-enter p-5",
		children: [
			(0, b.jsx)(d, {
				kicker: "Finance",
				children: (0, b.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, b.jsx)(v, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Inflation",
						(0, b.jsx)(_, {
							onClick: A,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, b.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "See what an amount becomes in the future at a given inflation rate, or what a future amount is worth today."
			}),
			(0, b.jsxs)("div", {
				className: "grid grid-cols-2 gap-1.5 mb-4",
				children: [(0, b.jsxs)("button", {
					onClick: () => n("forward"),
					className: "palm-btn-ghost palm-pressable text-sm py-2 px-3 " + (P ? "ring-2 ring-[var(--palm-accent)]" : ""),
					children: ["Forward", (0, b.jsx)("div", {
						className: "text-[11px] text-muted-foreground",
						children: "Today → Future"
					})]
				}), (0, b.jsxs)("button", {
					onClick: () => n("backward"),
					className: "palm-btn-ghost palm-pressable text-sm py-2 px-3 " + (P ? "" : "ring-2 ring-[var(--palm-accent)]"),
					children: ["Backward", (0, b.jsx)("div", {
						className: "text-[11px] text-muted-foreground",
						children: "Future → Today"
					})]
				})]
			}),
			(0, b.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, b.jsx)(h, {
						label: P ? "Amount Today" : "Future Amount",
						prefix: s(O),
						flag: c(O),
						value: r,
						onChange: C
					}),
					(0, b.jsx)(h, {
						label: "Inflation Rate",
						suffix: "% p.a.",
						value: w,
						onChange: T
					}),
					(0, b.jsx)(h, {
						label: "Time",
						suffix: "years",
						value: E,
						onChange: D
					}),
					(0, b.jsx)(g, {
						value: O,
						onChange: k
					})
				]
			}),
			(0, b.jsxs)("div", {
				className: "mt-5",
				children: [(0, b.jsx)(m, {
					label: I,
					value: o(F, O),
					sub: `${o(l(r), O)} ${P ? "grows to" : "is worth"} in ${E} years at ${w}% inflation`
				}), (0, b.jsxs)("div", {
					className: "px-1",
					children: [
						(0, b.jsx)(f, {
							label: P ? "Amount Today" : "Future Amount",
							value: o(l(r), O)
						}),
						(0, b.jsx)(f, {
							label: P ? "Future Value" : "Real Value",
							value: o(F, O),
							highlight: !0
						}),
						(0, b.jsx)(f, {
							label: "Purchasing Power Lost",
							value: o(Math.abs(N), O),
							sub: "Erosion from inflation"
						}),
						(0, b.jsx)(f, {
							label: "Inflation Multiple",
							value: `${a((1 + l(w) / 100) ** l(E), 3)}×`
						})
					]
				})]
			})
		]
	});
}
export { C as InflationCalc };
