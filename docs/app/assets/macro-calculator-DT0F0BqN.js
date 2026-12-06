import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { r as i, t as a } from "./macros-k5HorGML.js";
import { a as o } from "./calc-DApcuf_b.js";
import { a as s, i as c, n as l, r as u, t as d } from "./primitives-zubUpOUD.js";
import { t as f } from "./reset-button-k2Mt5cmZ.js";
import { A as p } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/macro-calculator.tsx
var m = e(n(), 1), h = r(), g = [
	{
		value: "sedentary",
		label: "Sedentary (little or no exercise)"
	},
	{
		value: "light",
		label: "Light (1–3 days/week)"
	},
	{
		value: "moderate",
		label: "Moderate (3–5 days/week)"
	},
	{
		value: "active",
		label: "Active (6–7 days/week)"
	},
	{
		value: "veryActive",
		label: "Very Active (physical job)"
	}
], _ = [
	{
		value: "lose",
		label: "Lose"
	},
	{
		value: "maintain",
		label: "Maintain"
	},
	{
		value: "gain",
		label: "Gain"
	}
], v = [
	{
		value: "balanced",
		label: "Balanced"
	},
	{
		value: "lowCarb",
		label: "Low-Carb"
	},
	{
		value: "keto",
		label: "Keto"
	},
	{
		value: "highProtein",
		label: "High-Protein"
	}
], y = .45359237, b = "calc-macro-wunit", x = "calc-macro-goal", S = "calc-macro-diet", C = "calc-macro-activity", w = ["kg", "lb"], T = [
	"lose",
	"maintain",
	"gain"
], E = [
	"balanced",
	"lowCarb",
	"keto",
	"highProtein"
], D = [
	"sedentary",
	"light",
	"moderate",
	"active",
	"veryActive"
];
function O() {
	let [e, n] = m.useState(() => {
		if (typeof window > "u") return "kg";
		try {
			let e = t.getItem(b);
			return e && w.includes(e) ? e : "kg";
		} catch {
			return "kg";
		}
	});
	m.useEffect(() => {
		try {
			t.setItem(b, e);
		} catch {}
	}, [e]);
	let [r, O] = m.useState({
		text: "75",
		unit: "kg"
	}), [k, A] = m.useState("175"), [j, M] = m.useState("30"), [N, P] = m.useState("male"), [F, I] = m.useState(() => {
		if (typeof window > "u") return "moderate";
		try {
			let e = t.getItem(C);
			return e && D.includes(e) ? e : "moderate";
		} catch {
			return "moderate";
		}
	});
	m.useEffect(() => {
		try {
			t.setItem(C, F);
		} catch {}
	}, [F]);
	let [L, R] = m.useState(() => {
		if (typeof window > "u") return "lose";
		try {
			let e = t.getItem(x);
			return e && T.includes(e) ? e : "lose";
		} catch {
			return "lose";
		}
	});
	m.useEffect(() => {
		try {
			t.setItem(x, L);
		} catch {}
	}, [L]);
	let [z, B] = m.useState(() => {
		if (typeof window > "u") return "balanced";
		try {
			let e = t.getItem(S);
			return e && E.includes(e) ? e : "balanced";
		} catch {
			return "balanced";
		}
	});
	m.useEffect(() => {
		try {
			t.setItem(S, z);
		} catch {}
	}, [z]);
	let [V, H] = m.useState("0.5"), U = () => {
		n("kg"), O({
			text: "75",
			unit: "kg"
		}), A("175"), M("30"), P("male"), I("moderate"), R("lose"), B("balanced"), H("0.5");
	}, W = Number.parseFloat(r.text), G = r.unit === "kg" ? W : W * y, K = e === "kg" ? G : G / y, q = r.unit === e ? r.text : Number.isFinite(K) ? String(Number(K.toFixed(4))) : "", J = L !== "maintain", Y = i(G, Number.parseFloat(k), Number.parseFloat(j), N, F, L, z, Number(V)), X = Y ? Math.round(Y.targetCalories) - Math.round(Y.tdee) : 0, Z = v.find((e) => e.value === z)?.label, Q = _.find((e) => e.value === L)?.label;
	return (0, h.jsxs)(l, {
		className: "palm-page-enter p-5",
		children: [
			(0, h.jsx)(s, {
				kicker: "Personal",
				children: (0, h.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, h.jsx)(p, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Macro Calculator",
						(0, h.jsx)(f, {
							onClick: U,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, h.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Estimate daily calories, protein, carbs and fat from your activity and goal. For adults aged 18 and over."
			}),
			(0, h.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, h.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, h.jsx)("div", { children: (0, h.jsxs)("label", {
							className: "block",
							children: [(0, h.jsx)("div", {
								className: "text-sm font-medium mb-1.5",
								children: "Weight"
							}), (0, h.jsxs)("div", {
								className: "relative",
								children: [(0, h.jsx)("input", {
									type: "number",
									inputMode: "decimal",
									value: q,
									onChange: (t) => O({
										text: t.target.value,
										unit: e
									}),
									className: "palm-input w-full h-11 px-3 py-2 text-base font-medium tabular-nums pr-10"
								}), (0, h.jsx)("span", {
									className: "absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-medium",
									children: e
								})]
							})]
						}) }), (0, h.jsxs)("div", { children: [(0, h.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Unit"
						}), (0, h.jsx)("div", {
							className: "grid grid-cols-2 gap-1",
							children: ["kg", "lb"].map((t) => (0, h.jsx)("button", {
								"aria-pressed": e === t,
								onClick: () => n(t),
								className: "palm-btn-ghost palm-pressable text-sm py-1.5 " + (e === t ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: t
							}, t))
						})] })]
					}),
					(0, h.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, h.jsx)(d, {
							label: "Height",
							suffix: "cm",
							value: k,
							onChange: A
						}), (0, h.jsx)(d, {
							label: "Age",
							suffix: "yrs",
							value: j,
							onChange: M
						})]
					}),
					(0, h.jsxs)("div", {
						role: "group",
						"aria-label": "Sex",
						children: [(0, h.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Sex"
						}), (0, h.jsx)("div", {
							className: "grid grid-cols-2 gap-1",
							children: ["male", "female"].map((e) => (0, h.jsx)("button", {
								"aria-pressed": N === e,
								onClick: () => P(e),
								className: "palm-btn-ghost palm-pressable text-sm py-1.5 capitalize " + (N === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: e
							}, e))
						})]
					}),
					(0, h.jsxs)("label", {
						className: "block",
						children: [(0, h.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Activity Level"
						}), (0, h.jsx)("select", {
							value: F,
							onChange: (e) => I(e.target.value),
							className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
							children: g.map((e) => (0, h.jsx)("option", {
								value: e.value,
								children: e.label
							}, e.value))
						})]
					}),
					(0, h.jsxs)("div", {
						role: "group",
						"aria-label": "Goal",
						children: [(0, h.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Goal"
						}), (0, h.jsx)("div", {
							className: "grid grid-cols-3 gap-1",
							children: _.map((e) => (0, h.jsx)("button", {
								"aria-pressed": L === e.value,
								onClick: () => R(e.value),
								className: "palm-btn-ghost palm-pressable text-sm py-1.5 " + (L === e.value ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: e.label
							}, e.value))
						})]
					}),
					(0, h.jsxs)("div", {
						role: "group",
						"aria-label": "Diet",
						children: [(0, h.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Diet"
						}), (0, h.jsx)("div", {
							className: "grid grid-cols-4 gap-1",
							children: v.map((e) => (0, h.jsx)("button", {
								"aria-pressed": z === e.value,
								onClick: () => B(e.value),
								className: "palm-btn-ghost palm-pressable text-[11px] py-1.5 " + (z === e.value ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: e.label
							}, e.value))
						})]
					}),
					J && (0, h.jsxs)("label", {
						className: "block",
						children: [
							(0, h.jsxs)("div", {
								className: "flex items-center justify-between mb-1.5",
								children: [(0, h.jsx)("span", {
									className: "text-sm font-medium",
									children: "Weekly Rate"
								}), (0, h.jsxs)("span", {
									className: "text-[11px] text-muted-foreground tabular-nums",
									children: [o(Number(V), 2), "% / wk"]
								})]
							}),
							(0, h.jsx)("input", {
								type: "range",
								min: .1,
								max: 1.5,
								step: .05,
								value: V,
								onChange: (e) => H(e.target.value),
								className: "w-full accent-[var(--palm-accent)]"
							}),
							(0, h.jsxs)("div", {
								className: "flex justify-between text-[10px] text-muted-foreground/70 mt-1",
								children: [(0, h.jsx)("span", { children: "0.1%" }), (0, h.jsx)("span", { children: "1.5%" })]
							})
						]
					})
				]
			}),
			Y ? (0, h.jsxs)("div", {
				className: "mt-5",
				children: [(0, h.jsx)(u, {
					label: "Daily Macros",
					value: `${o(Y.protein, 0)}P / ${o(Y.carbs, 0)}C / ${o(Y.fat, 0)}F g`,
					sub: `${o(Y.targetCalories, 0)} kcal · ${Q} · ${Z} (${Y.split.protein}/${Y.split.carbs}/${Y.split.fat})`
				}), (0, h.jsxs)("div", {
					className: "px-1",
					children: [
						(0, h.jsx)(c, {
							label: "BMR",
							value: `${o(Y.bmr, 0)} kcal`
						}),
						(0, h.jsx)(c, {
							label: "TDEE",
							value: `${o(Y.tdee, 0)} kcal`,
							sub: `Estimated maintenance · ${a[F]}× activity factor`
						}),
						(0, h.jsx)(c, {
							label: "Target Calories",
							value: `${o(Y.targetCalories, 0)} kcal`,
							highlight: !0,
							sub: Y.floorApplied ? `The calculator applied its minimum of ${o(Y.minimum, 0)} kcal.` : void 0
						}),
						(0, h.jsx)(c, {
							label: "Daily Calorie Change",
							value: `${X > 0 ? "+" : ""}${o(X, 0)} kcal`,
							sub: "Target minus estimated maintenance, in whole kcal"
						}),
						(0, h.jsx)(c, {
							label: "Requested Weekly Change",
							value: `${L === "maintain" ? "0" : (L === "lose" ? "−" : "+") + o(Y.weeklyWeightChangeKg, 2)} kg/wk`,
							sub: `${o(Y.weeklyRatePct, 2)}% of body weight`
						}),
						(0, h.jsx)(c, {
							label: "Protein",
							value: `${o(Y.protein, 0)} g`,
							sub: `${Y.split.protein}% of calories`
						}),
						(0, h.jsx)(c, {
							label: "Carbs",
							value: `${o(Y.carbs, 0)} g`,
							sub: `${Y.split.carbs}% of calories`
						}),
						(0, h.jsx)(c, {
							label: "Fat",
							value: `${o(Y.fat, 0)} g`,
							sub: `${Y.split.fat}% of calories`
						})
					]
				})]
			}) : (0, h.jsx)("p", {
				role: "status",
				className: "mt-5 text-sm",
				children: "Enter a valid weight, height and adult age to see an estimate."
			})
		]
	});
}
export { O as MacroCalc };
