import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-DGTr9x7_.js";
import { M as i, b as a } from "./extra-J_5CuJn_.js";
import { _ as o, a as s, g as c, o as l, v as u } from "./calc-DSVK-0NG.js";
import { t as d } from "./preferred-currency-BU8HbZPm.js";
import { a as f, i as p, n as m, r as h, t as g } from "./primitives-DI4pWGX-.js";
import { t as _ } from "./currency-select-Bn2qFe7S.js";
import { t as v } from "./reset-button-CpJ9VLeL.js";
import { j as y } from "./catalog-DT7u2GeG.js";
var b = y("arrow-left-right", [
	["path", {
		d: "M8 3 4 7l4 4",
		key: "9rb6wj"
	}],
	["path", {
		d: "M4 7h16",
		key: "6tx8e3"
	}],
	["path", {
		d: "m16 21 4-4-4-4",
		key: "siv7j2"
	}],
	["path", {
		d: "M20 17H4",
		key: "h6l3hr"
	}]
]), x = e(n(), 1), S = r(), C = "calc-pvfv-dir", w = ["pv2fv", "fv2pv"];
function T() {
	let [e, n] = x.useState(() => {
		if (typeof window > "u") return "pv2fv";
		try {
			let e = t.getItem(C);
			return e && w.includes(e) ? e : "pv2fv";
		} catch {
			return "pv2fv";
		}
	});
	x.useEffect(() => {
		try {
			t.setItem(C, e);
		} catch {}
	}, [e]);
	let [r, y] = x.useState("10000"), [T, E] = x.useState("6"), [D, O] = x.useState("10"), [k, A] = x.useState(() => d("USD")), j = () => {
		n("pv2fv"), y("10000"), E("6"), O("10"), A(d("USD"));
	}, M = e === "pv2fv", N = M ? a(l(r), l(T), l(D)) : i(l(r), l(T), l(D)), P = M ? "Future Value" : "Present Value", F = (1 + l(T) / 100) ** l(D);
	return (0, S.jsxs)(m, {
		className: "palm-page-enter p-5",
		children: [
			(0, S.jsx)(f, {
				kicker: "Finance",
				children: (0, S.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, S.jsx)(b, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"PV ↔ FV",
						(0, S.jsx)(v, {
							onClick: j,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, S.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Discount or compound a single cash flow. PV→FV grows money forward; FV→PV discounts it back to today."
			}),
			(0, S.jsxs)("div", {
				className: "grid grid-cols-2 gap-1.5 mb-4",
				children: [(0, S.jsxs)("button", {
					onClick: () => n("pv2fv"),
					className: "palm-btn-ghost palm-pressable text-sm py-2 px-3 " + (M ? "ring-2 ring-[var(--palm-accent)]" : ""),
					children: ["PV → FV", (0, S.jsx)("div", {
						className: "text-[11px] text-muted-foreground",
						children: "Grow forward"
					})]
				}), (0, S.jsxs)("button", {
					onClick: () => n("fv2pv"),
					className: "palm-btn-ghost palm-pressable text-sm py-2 px-3 " + (M ? "" : "ring-2 ring-[var(--palm-accent)]"),
					children: ["FV → PV", (0, S.jsx)("div", {
						className: "text-[11px] text-muted-foreground",
						children: "Discount back"
					})]
				})]
			}),
			(0, S.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, S.jsx)(g, {
						label: M ? "Present Value" : "Future Value",
						prefix: o(k),
						flag: c(k),
						value: r,
						onChange: y
					}),
					(0, S.jsx)(g, {
						label: "Rate per Period",
						suffix: "%",
						value: T,
						onChange: E
					}),
					(0, S.jsx)(g, {
						label: "Periods",
						suffix: "n",
						value: D,
						onChange: O
					}),
					(0, S.jsx)(_, {
						value: k,
						onChange: A
					})
				]
			}),
			(0, S.jsxs)("div", {
				className: "mt-5",
				children: [(0, S.jsx)(h, {
					label: P,
					value: u(N, k),
					sub: `${u(l(r), k)} ${M ? "compounded" : "discounted"} at ${T}% for ${D} periods`
				}), (0, S.jsxs)("div", {
					className: "px-1",
					children: [
						(0, S.jsx)(p, {
							label: M ? "Present Value" : "Future Value",
							value: u(l(r), k)
						}),
						(0, S.jsx)(p, {
							label: M ? "Future Value" : "Present Value",
							value: u(N, k),
							highlight: !0
						}),
						(0, S.jsx)(p, {
							label: "Growth / Discount Factor",
							value: `${s(F, 4)}×`,
							sub: `(1 + r)^n at ${T}%`
						}),
						(0, S.jsx)(p, {
							label: "Difference",
							value: u(N - l(r), k),
							sub: M ? "Interest earned" : "Discount amount"
						})
					]
				})]
			})
		]
	});
}
export { T as PresentFutureValueCalc };
