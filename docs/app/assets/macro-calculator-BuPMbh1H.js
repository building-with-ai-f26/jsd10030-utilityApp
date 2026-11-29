import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { j as i, l as a, t as o } from "./extra-KjkawUoU.js";
import { a as s, s as c } from "./calc-CKJc2HP8.js";
import { a as l, i as u, n as d, r as f, t as p } from "./primitives-DSvfKVO0.js";
import { t as m } from "./reset-button-B03I8PpX.js";
import { A as h } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/macro-calculator.tsx
var g = e(n(), 1), _ = r(), v = [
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
], y = [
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
], b = [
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
], x = .45359237, S = "calc-macro-wunit", C = "calc-macro-goal", w = "calc-macro-diet", T = "calc-macro-activity", E = ["kg", "lb"], D = [
	"lose",
	"maintain",
	"gain"
], O = [
	"balanced",
	"lowCarb",
	"keto",
	"highProtein"
], k = [
	"sedentary",
	"light",
	"moderate",
	"active",
	"veryActive"
];
function A() {
	let [e, n] = g.useState(() => {
		if (typeof window > "u") return "kg";
		try {
			let e = t.getItem(S);
			return e && E.includes(e) ? e : "kg";
		} catch {
			return "kg";
		}
	});
	g.useEffect(() => {
		try {
			t.setItem(S, e);
		} catch {}
	}, [e]);
	let [r, A] = g.useState("75"), [j, M] = g.useState("175"), [N, P] = g.useState("30"), [F, I] = g.useState("male"), [L, R] = g.useState(() => {
		if (typeof window > "u") return "moderate";
		try {
			let e = t.getItem(T);
			return e && k.includes(e) ? e : "moderate";
		} catch {
			return "moderate";
		}
	});
	g.useEffect(() => {
		try {
			t.setItem(T, L);
		} catch {}
	}, [L]);
	let [z, B] = g.useState(() => {
		if (typeof window > "u") return "lose";
		try {
			let e = t.getItem(C);
			return e && D.includes(e) ? e : "lose";
		} catch {
			return "lose";
		}
	});
	g.useEffect(() => {
		try {
			t.setItem(C, z);
		} catch {}
	}, [z]);
	let [V, H] = g.useState(() => {
		if (typeof window > "u") return "balanced";
		try {
			let e = t.getItem(w);
			return e && O.includes(e) ? e : "balanced";
		} catch {
			return "balanced";
		}
	});
	g.useEffect(() => {
		try {
			t.setItem(w, V);
		} catch {}
	}, [V]);
	let [U, W] = g.useState("0.5"), G = () => {
		n("kg"), A("75"), M("175"), P("30"), I("male"), R("moderate"), B("lose"), H("balanced"), W("0.5");
	}, K = e === "kg" ? c(r) : c(r) * x, q = z !== "maintain", J = q ? c(U) : 0, Y = i(K, c(j), c(N), F, L, z, V, J), { bmr: X, tdee: ee } = a(c(N), F, K, c(j), L), Z = F === "female" ? 1200 : 1500, Q = Y.targetCalories <= Z + .01, $ = (t) => {
		t !== e && (A(s(t === "kg" ? c(r) * x : c(r) / x, 1)), n(t));
	};
	return (0, _.jsxs)(d, {
		className: "palm-page-enter p-5",
		children: [
			(0, _.jsx)(l, {
				kicker: "Personal",
				children: (0, _.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, _.jsx)(h, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Macro Calculator",
						(0, _.jsx)(m, {
							onClick: G,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, _.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Daily calorie and macro targets (protein / carbs / fat) from your TDEE, goal and chosen diet split."
			}),
			(0, _.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, _.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, _.jsx)("div", { children: (0, _.jsxs)("label", {
							className: "block",
							children: [(0, _.jsx)("div", {
								className: "text-sm font-medium mb-1.5",
								children: "Weight"
							}), (0, _.jsxs)("div", {
								className: "relative",
								children: [(0, _.jsx)("input", {
									type: "number",
									inputMode: "decimal",
									value: r,
									onChange: (e) => A(e.target.value),
									className: "palm-input w-full h-11 px-3 py-2 text-base font-medium tabular-nums pr-10"
								}), (0, _.jsx)("span", {
									className: "absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-medium",
									children: e
								})]
							})]
						}) }), (0, _.jsxs)("div", { children: [(0, _.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Unit"
						}), (0, _.jsx)("div", {
							className: "grid grid-cols-2 gap-1",
							children: ["kg", "lb"].map((t) => (0, _.jsx)("button", {
								onClick: () => $(t),
								className: "palm-btn-ghost palm-pressable text-sm py-1.5 " + (e === t ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: t
							}, t))
						})] })]
					}),
					(0, _.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, _.jsx)(p, {
							label: "Height",
							suffix: "cm",
							value: j,
							onChange: M
						}), (0, _.jsx)(p, {
							label: "Age",
							suffix: "yrs",
							value: N,
							onChange: P
						})]
					}),
					(0, _.jsxs)("label", {
						className: "block",
						children: [(0, _.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Sex"
						}), (0, _.jsx)("div", {
							className: "grid grid-cols-2 gap-1",
							children: ["male", "female"].map((e) => (0, _.jsx)("button", {
								onClick: () => I(e),
								className: "palm-btn-ghost palm-pressable text-sm py-1.5 capitalize " + (F === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: e
							}, e))
						})]
					}),
					(0, _.jsxs)("label", {
						className: "block",
						children: [(0, _.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Activity Level"
						}), (0, _.jsx)("select", {
							value: L,
							onChange: (e) => R(e.target.value),
							className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
							children: v.map((e) => (0, _.jsx)("option", {
								value: e.value,
								children: e.label
							}, e.value))
						})]
					}),
					(0, _.jsxs)("label", {
						className: "block",
						children: [(0, _.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Goal"
						}), (0, _.jsx)("div", {
							className: "grid grid-cols-3 gap-1",
							children: y.map((e) => (0, _.jsx)("button", {
								onClick: () => B(e.value),
								className: "palm-btn-ghost palm-pressable text-sm py-1.5 " + (z === e.value ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: e.label
							}, e.value))
						})]
					}),
					(0, _.jsxs)("label", {
						className: "block",
						children: [(0, _.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Diet"
						}), (0, _.jsx)("div", {
							className: "grid grid-cols-4 gap-1",
							children: b.map((e) => (0, _.jsx)("button", {
								onClick: () => H(e.value),
								className: "palm-btn-ghost palm-pressable text-[11px] py-1.5 " + (V === e.value ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: e.label
							}, e.value))
						})]
					}),
					q && (0, _.jsxs)("label", {
						className: "block",
						children: [
							(0, _.jsxs)("div", {
								className: "flex items-center justify-between mb-1.5",
								children: [(0, _.jsx)("span", {
									className: "text-sm font-medium",
									children: "Weekly Rate"
								}), (0, _.jsxs)("span", {
									className: "text-[11px] text-muted-foreground tabular-nums",
									children: [s(Y.weeklyRatePct, 2), "% / wk"]
								})]
							}),
							(0, _.jsx)("input", {
								type: "range",
								min: .1,
								max: 1.5,
								step: .05,
								value: Y.weeklyRatePct,
								onChange: (e) => W(e.target.value),
								className: "w-full accent-[var(--palm-accent)]"
							}),
							(0, _.jsxs)("div", {
								className: "flex justify-between text-[10px] text-muted-foreground/70 mt-1",
								children: [(0, _.jsx)("span", { children: "0.1%" }), (0, _.jsx)("span", { children: "1.5%" })]
							})
						]
					})
				]
			}),
			(0, _.jsxs)("div", {
				className: "mt-5",
				children: [
					(0, _.jsx)(f, {
						label: "Daily Macros",
						value: `${s(Y.protein, 0)}P / ${s(Y.carbs, 0)}C / ${s(Y.fat, 0)}F g`,
						sub: `${s(Y.targetCalories, 0)} kcal · ${V} split (${Y.split.protein}/${Y.split.carbs}/${Y.split.fat})`
					}),
					(0, _.jsxs)("div", {
						className: "px-1",
						children: [
							(0, _.jsx)(u, {
								label: "BMR",
								value: `${s(Y.bmr, 0)} kcal`
							}),
							(0, _.jsx)(u, {
								label: "TDEE",
								value: `${s(Y.tdee, 0)} kcal`,
								sub: `× ${o[L]} activity`
							}),
							(0, _.jsx)(u, {
								label: "Target Calories",
								value: `${s(Y.targetCalories, 0)} kcal`,
								highlight: !0
							}),
							(0, _.jsx)(u, {
								label: "Daily Calorie Change",
								value: `${Y.dailyCalorieChange >= 0 ? "+" : ""}${s(Y.dailyCalorieChange, 0)} kcal`
							}),
							(0, _.jsx)(u, {
								label: "Weekly Weight Change",
								value: `${z === "maintain" ? "0" : z === "lose" ? "−" : "+"}${s(Y.weeklyWeightChangeKg, 2)} kg/wk`,
								sub: `${s(Y.weeklyRatePct, 2)}% of body weight`
							}),
							(0, _.jsx)(u, {
								label: "Protein",
								value: `${s(Y.protein, 0)} g`,
								sub: `${Y.split.protein}% of cals`
							}),
							(0, _.jsx)(u, {
								label: "Carbs",
								value: `${s(Y.carbs, 0)} g`,
								sub: `${Y.split.carbs}% of cals`
							}),
							(0, _.jsx)(u, {
								label: "Fat",
								value: `${s(Y.fat, 0)} g`,
								sub: `${Y.split.fat}% of cals`
							})
						]
					}),
					Q && (0, _.jsxs)("div", {
						className: "text-[11px] text-[var(--palm-accent-bright)] mt-2 leading-snug border-l-2 border-[var(--palm-accent)] pl-2",
						children: [
							"⚠ Calorie target is at the safety floor (",
							Z,
							" kcal) — do not eat less than this without medical advice."
						]
					})
				]
			})
		]
	});
}
export { A as MacroCalc };
