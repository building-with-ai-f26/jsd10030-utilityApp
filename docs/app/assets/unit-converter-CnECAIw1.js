import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-DGTr9x7_.js";
import { l as i, r as a } from "./extra-J_5CuJn_.js";
import { a as o, o as s } from "./calc-DSVK-0NG.js";
import "./preferred-currency-BU8HbZPm.js";
import { a as c, i as l, n as u, r as d, t as f } from "./primitives-DI4pWGX-.js";
import { t as p } from "./reset-button-CpJ9VLeL.js";
import { u as m } from "./catalog-DT7u2GeG.js";
// catalog/components/calculators/unit-converter.tsx
var h = e(n(), 1), g = r(), _ = Object.keys(a), v = "calc-unit-cat", y = "calc-unit-from", b = "calc-unit-to";
function x(e) {
	return Object.keys(a[e].units)[0];
}
function S(e, t) {
	return Object.keys(a[e].units).find((e) => e !== t) ?? t;
}
function C(e, n) {
	if (typeof window > "u") return null;
	try {
		let r = t.getItem(e);
		if (!r) return null;
		let i = a[n];
		return i && r in i.units ? r : null;
	} catch {
		return null;
	}
}
function w(e, t, n) {
	return C(e, t) ?? n;
}
function T() {
	if (typeof window > "u") return null;
	try {
		let e = t.getItem(v);
		return e && _.includes(e) ? e : null;
	} catch {
		return null;
	}
}
function E() {
	let [e, n] = h.useState(() => T() ?? "Length"), [r, C] = h.useState("1"), [E, D] = h.useState(() => {
		let e = T() ?? "Length";
		return w(y, e, x(e));
	}), [O, k] = h.useState(() => {
		let e = T() ?? "Length";
		return w(b, e, S(e, x(e)));
	});
	h.useEffect(() => {
		try {
			t.setItem(v, e);
		} catch {}
	}, [e]), h.useEffect(() => {
		try {
			t.setItem(y, E);
		} catch {}
	}, [E]), h.useEffect(() => {
		try {
			t.setItem(b, O);
		} catch {}
	}, [O]);
	let A = () => {
		n("Length"), C("1"), D("m"), k("ft");
	}, j = a[e], M = Object.keys(j.units), N = (e) => {
		n(e);
		let t = x(e);
		D(t), k(S(e, t));
	}, P = i(s(r), E, O), F = j.units[E], I = j.units[O];
	return (0, g.jsxs)(u, {
		className: "palm-page-enter p-5",
		children: [
			(0, g.jsx)(c, {
				kicker: "Convert",
				children: (0, g.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, g.jsx)(m, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Unit Converter",
						(0, g.jsx)(p, {
							onClick: A,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, g.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Convert across 8 categories — length, weight, temperature, area, volume, speed, time, and data size."
			}),
			(0, g.jsxs)("label", {
				className: "block mb-3",
				children: [(0, g.jsx)("div", {
					className: "text-sm font-medium mb-1.5",
					children: "Category"
				}), (0, g.jsx)("div", {
					className: "grid grid-cols-4 gap-1",
					children: _.map((t) => (0, g.jsx)("button", {
						onClick: () => N(t),
						className: "palm-btn-ghost palm-pressable text-[11px] py-1.5 px-1 text-center " + (e === t ? "ring-2 ring-[var(--palm-accent)]" : ""),
						children: t
					}, t))
				})]
			}),
			(0, g.jsxs)("div", {
				className: "space-y-3",
				children: [(0, g.jsx)(f, {
					label: "Value",
					value: r,
					onChange: C,
					suffix: F?.symbol
				}), (0, g.jsxs)("div", {
					className: "flex items-end gap-2",
					children: [
						(0, g.jsxs)("label", {
							className: "block flex-1",
							children: [(0, g.jsx)("div", {
								className: "text-sm font-medium mb-1.5",
								children: "From"
							}), (0, g.jsx)("select", {
								value: E,
								onChange: (e) => D(e.target.value),
								className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
								children: M.map((e) => (0, g.jsxs)("option", {
									value: e,
									children: [
										j.units[e].name,
										" (",
										j.units[e].symbol,
										")"
									]
								}, e))
							})]
						}),
						(0, g.jsx)("button", {
							onClick: () => {
								D(O), k(E);
							},
							"aria-label": "Swap units",
							title: "Swap",
							className: "palm-btn-ghost palm-pressable h-11 w-11 flex items-center justify-center shrink-0 mb-0.5",
							children: "⇄"
						}),
						(0, g.jsxs)("label", {
							className: "block flex-1",
							children: [(0, g.jsx)("div", {
								className: "text-sm font-medium mb-1.5",
								children: "To"
							}), (0, g.jsx)("select", {
								value: O,
								onChange: (e) => k(e.target.value),
								className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
								children: M.map((e) => (0, g.jsxs)("option", {
									value: e,
									children: [
										j.units[e].name,
										" (",
										j.units[e].symbol,
										")"
									]
								}, e))
							})]
						})
					]
				})]
			}),
			(0, g.jsxs)("div", {
				className: "mt-5",
				children: [(0, g.jsx)(d, {
					label: "Result",
					value: `${o(P, 5)} ${I?.symbol ?? ""}`,
					sub: `${o(s(r), 4)} ${F?.symbol ?? ""} → ${I?.name ?? ""}`
				}), (0, g.jsxs)("div", {
					className: "px-1",
					children: [
						(0, g.jsx)(l, {
							label: "Category",
							value: j.name
						}),
						(0, g.jsx)(l, {
							label: "From",
							value: `${o(s(r), 4)} ${F?.symbol ?? ""}`
						}),
						(0, g.jsx)(l, {
							label: "To",
							value: `${o(P, 5)} ${I?.symbol ?? ""}`,
							highlight: !0
						}),
						(0, g.jsx)(l, {
							label: "Base Unit",
							value: `${j.base} = ${o(j.units[E]?.toBase(s(r)) ?? 0, 5)}`,
							sub: `Reference unit for ${j.name}`
						})
					]
				})]
			})
		]
	});
}
export { E as UnitConverter };
