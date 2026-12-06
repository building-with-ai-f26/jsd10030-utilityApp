import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { D as i, g as a } from "./extra-BQd2TLMK.js";
import { a as o, g as s, h as c, m as l, o as u } from "./calc-DApcuf_b.js";
import { t as d } from "./preferred-currency-B3-nUSZc.js";
import { a as f, i as p, n as m, r as h, t as g } from "./primitives-zubUpOUD.js";
import { t as _ } from "./currency-select-DJD2MjQR.js";
import { t as v } from "./reset-button-k2Mt5cmZ.js";
import { j as y } from "./catalog-DuOJtshF.js";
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
	}, M = e === "pv2fv", N = M ? a(u(r), u(T), u(D)) : i(u(r), u(T), u(D)), P = M ? "Future Value" : "Present Value", F = (1 + u(T) / 100) ** u(D);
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
						prefix: c(k),
						flag: l(k),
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
					value: s(N, k),
					sub: `${s(u(r), k)} ${M ? "compounded" : "discounted"} at ${T}% for ${D} periods`
				}), (0, S.jsxs)("div", {
					className: "px-1",
					children: [
						(0, S.jsx)(p, {
							label: M ? "Present Value" : "Future Value",
							value: s(u(r), k)
						}),
						(0, S.jsx)(p, {
							label: M ? "Future Value" : "Present Value",
							value: s(N, k),
							highlight: !0
						}),
						(0, S.jsx)(p, {
							label: "Growth / Discount Factor",
							value: `${o(F, 4)}×`,
							sub: `(1 + r)^n at ${T}%`
						}),
						(0, S.jsx)(p, {
							label: "Difference",
							value: s(N - u(r), k),
							sub: M ? "Interest earned" : "Discount amount"
						})
					]
				})]
			})
		]
	});
}
export { T as PresentFutureValueCalc };
