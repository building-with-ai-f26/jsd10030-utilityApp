import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { a as r, s as i } from "./calc-CKJc2HP8.js";
import "./preferred-currency-B3-nUSZc.js";
import { a, i as o, n as s, r as c, t as l } from "./primitives-DSvfKVO0.js";
import { t as u } from "./reset-button-B03I8PpX.js";
import { D as d } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/baking-time.tsx
var f = e(t(), 1), p = n(), m = [
	{
		id: "round",
		label: "Round",
		fields: ["d"]
	},
	{
		id: "square",
		label: "Square",
		fields: ["side"]
	},
	{
		id: "rectangular",
		label: "Rectangular",
		fields: ["length", "width"]
	},
	{
		id: "loaf",
		label: "Loaf",
		fields: ["length", "width"]
	}
], h = {
	d: "Diameter",
	side: "Side",
	length: "Length",
	width: "Width"
};
function g(e, t, n) {
	if (e === "round") {
		let e = t / 2;
		return Math.PI * e * e;
	}
	return e === "square" ? t * t : t * n;
}
function _() {
	let [e, t] = f.useState("round"), [n, _] = f.useState("8"), [v, y] = f.useState("8"), [b, x] = f.useState("round"), [S, C] = f.useState("9"), [w, T] = f.useState("9"), [E, D] = f.useState("35"), [O, k] = f.useState("350"), [A, j] = f.useState("350"), M = () => {
		t("round"), _("8"), y("8"), x("round"), C("9"), T("9"), D("35"), k("350"), j("350");
	}, N = g(e, i(n), i(v)), P = g(b, i(S), i(w)), F = N > 0 ? Math.sqrt(P / N) : 0, I = i(A) > 0 ? (i(O) / i(A)) ** 2 : 0, L = i(E) * F * I, R = Math.max(0, L), z = Math.floor(R / 60), B = Math.round(R - z * 60), V = z > 0 ? `${z}h ${B}m` : `${r(R, 1)} min`, H = m.find((t) => t.id === e), U = m.find((e) => e.id === b);
	return (0, p.jsxs)(s, {
		className: "palm-page-enter p-5",
		children: [
			(0, p.jsx)(a, {
				kicker: "Convert",
				children: (0, p.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, p.jsx)(d, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Baking Time Adjuster",
						(0, p.jsx)(u, {
							onClick: M,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, p.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Scale a recipe to a new pan size and oven temperature. Time scales by √(A₂/A₁) × (T₁/T₂)²."
			}),
			(0, p.jsx)("div", {
				className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2",
				children: "Original Pan"
			}),
			(0, p.jsxs)("div", {
				className: "space-y-3 mb-4",
				children: [(0, p.jsxs)("label", {
					className: "block",
					children: [(0, p.jsx)("div", {
						className: "text-sm font-medium mb-1.5",
						children: "Pan Type"
					}), (0, p.jsx)("div", {
						className: "grid grid-cols-4 gap-1",
						children: m.map((n) => (0, p.jsx)("button", {
							onClick: () => t(n.id),
							className: "palm-btn-ghost palm-pressable text-[11px] py-1.5 " + (e === n.id ? "ring-2 ring-[var(--palm-accent)]" : ""),
							children: n.label
						}, n.id))
					})]
				}), H.fields.length === 1 ? (0, p.jsx)(l, {
					label: h[H.fields[0]],
					suffix: "in",
					value: n,
					onChange: _
				}) : (0, p.jsxs)("div", {
					className: "flex gap-2 items-end",
					children: [(0, p.jsx)("div", {
						className: "flex-1",
						children: (0, p.jsx)(l, {
							label: h[H.fields[0]],
							suffix: "in",
							value: n,
							onChange: _
						})
					}), (0, p.jsx)("div", {
						className: "flex-1",
						children: (0, p.jsx)(l, {
							label: h[H.fields[1]],
							suffix: "in",
							value: v,
							onChange: y
						})
					})]
				})]
			}),
			(0, p.jsx)("div", {
				className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2",
				children: "New Pan"
			}),
			(0, p.jsxs)("div", {
				className: "space-y-3 mb-4",
				children: [(0, p.jsxs)("label", {
					className: "block",
					children: [(0, p.jsx)("div", {
						className: "text-sm font-medium mb-1.5",
						children: "Pan Type"
					}), (0, p.jsx)("div", {
						className: "grid grid-cols-4 gap-1",
						children: m.map((e) => (0, p.jsx)("button", {
							onClick: () => x(e.id),
							className: "palm-btn-ghost palm-pressable text-[11px] py-1.5 " + (b === e.id ? "ring-2 ring-[var(--palm-accent)]" : ""),
							children: e.label
						}, e.id))
					})]
				}), U.fields.length === 1 ? (0, p.jsx)(l, {
					label: h[U.fields[0]],
					suffix: "in",
					value: S,
					onChange: C
				}) : (0, p.jsxs)("div", {
					className: "flex gap-2 items-end",
					children: [(0, p.jsx)("div", {
						className: "flex-1",
						children: (0, p.jsx)(l, {
							label: h[U.fields[0]],
							suffix: "in",
							value: S,
							onChange: C
						})
					}), (0, p.jsx)("div", {
						className: "flex-1",
						children: (0, p.jsx)(l, {
							label: h[U.fields[1]],
							suffix: "in",
							value: w,
							onChange: T
						})
					})]
				})]
			}),
			(0, p.jsxs)("div", {
				className: "space-y-3",
				children: [(0, p.jsx)(l, {
					label: "Original Baking Time",
					suffix: "min",
					value: E,
					onChange: D
				}), (0, p.jsxs)("div", {
					className: "flex gap-2 items-end",
					children: [(0, p.jsx)("div", {
						className: "flex-1",
						children: (0, p.jsx)(l, {
							label: "Original Temp",
							suffix: "°F",
							value: O,
							onChange: k
						})
					}), (0, p.jsx)("div", {
						className: "flex-1",
						children: (0, p.jsx)(l, {
							label: "New Temp",
							suffix: "°F",
							value: A,
							onChange: j
						})
					})]
				})]
			}),
			(0, p.jsxs)("div", {
				className: "mt-5",
				children: [(0, p.jsx)(c, {
					label: "Adjusted Baking Time",
					value: V,
					sub: `Pan ${r(F, 3)} × Temp ${r(I, 3)} × ${r(i(E), 0)} min`
				}), (0, p.jsxs)("div", {
					className: "px-1",
					children: [
						(0, p.jsx)(o, {
							label: "Original Area",
							value: `${r(N, 2)} in²`,
							sub: H.label
						}),
						(0, p.jsx)(o, {
							label: "New Area",
							value: `${r(P, 2)} in²`,
							sub: U.label
						}),
						(0, p.jsx)(o, {
							label: "Pan Factor",
							value: `${r(F, 3)}×`,
							sub: "√(A₂/A₁)",
							highlight: !0
						}),
						(0, p.jsx)(o, {
							label: "Temp Factor",
							value: `${r(I, 3)}×`,
							sub: "(T₁/T₂)²",
							highlight: !0
						}),
						(0, p.jsx)(o, {
							label: "Adjusted Time",
							value: `${r(R, 1)} min`,
							sub: V,
							highlight: !0
						}),
						(0, p.jsx)(o, {
							label: "Change vs Original",
							value: `${r((R - i(E)) / Math.max(1, i(E)) * 100, 1)}%`
						})
					]
				})]
			})
		]
	});
}
export { _ as BakingTimeCalc };
