import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { o as t } from "./accuracy-BXEOpoX5.js";
import { t as n } from "./catalog-session-KmgwHF7U.js";
import { n as r, t as i } from "./jsx-runtime-B-RiJ6RL.js";
import { n as a, t as o } from "./macros-k5HorGML.js";
import { a as s, o as c } from "./calc-DApcuf_b.js";
import { a as l, i as u, n as d, r as f, t as p } from "./primitives-zubUpOUD.js";
import { t as m } from "./reset-button-k2Mt5cmZ.js";
import { y as h } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/bmr-tdee.tsx
var g = e(r(), 1), _ = i(), v = [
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
], y = "calc-bmr-sex", b = "calc-bmr-activity", x = ["male", "female"], S = [
	"sedentary",
	"light",
	"moderate",
	"active",
	"veryActive"
];
function C() {
	let [e, r] = g.useState("30"), [i, C] = g.useState(() => {
		if (typeof window > "u") return "male";
		try {
			let e = n.getItem(y);
			return e && x.includes(e) ? e : "male";
		} catch {
			return "male";
		}
	});
	g.useEffect(() => {
		try {
			n.setItem(y, i);
		} catch {}
	}, [i]);
	let [w, T] = g.useState("75"), [E, D] = g.useState("175"), [O, k] = g.useState(() => {
		if (typeof window > "u") return "moderate";
		try {
			let e = n.getItem(b);
			return e && S.includes(e) ? e : "moderate";
		} catch {
			return "moderate";
		}
	});
	g.useEffect(() => {
		try {
			n.setItem(b, O);
		} catch {}
	}, [O]);
	let A = t(E), j = A ? void 0 : "Enter a height greater than zero.", M = () => {
		r("30"), C("male"), T("75"), D("175"), k("moderate");
	}, { bmr: N, tdee: P } = A ? a(c(e), i, c(w), c(E), O) : {
		bmr: 0,
		tdee: 0
	}, F = Math.max(N * .9, P - 500), I = P + 500, L = P;
	return (0, _.jsxs)(d, {
		className: "palm-page-enter p-5",
		children: [
			(0, _.jsx)(l, {
				kicker: "Personal",
				children: (0, _.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, _.jsx)(h, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"BMR / TDEE",
						(0, _.jsx)(m, {
							onClick: M,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, _.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Mifflin-St Jeor BMR scaled by your activity level to find your Total Daily Energy Expenditure."
			}),
			(0, _.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, _.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, _.jsx)(p, {
							label: "Age",
							suffix: "yrs",
							value: e,
							onChange: r
						}), (0, _.jsx)(p, {
							label: "Weight",
							suffix: "kg",
							value: w,
							onChange: T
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
								onClick: () => C(e),
								className: "palm-btn-ghost palm-pressable text-sm py-1.5 capitalize " + (i === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: e
							}, e))
						})]
					}),
					(0, _.jsx)(p, {
						label: "Height",
						suffix: "cm",
						value: E,
						onChange: D,
						error: j
					}),
					(0, _.jsxs)("label", {
						className: "block",
						children: [(0, _.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Activity Level"
						}), (0, _.jsx)("select", {
							value: O,
							onChange: (e) => k(e.target.value),
							className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
							children: v.map((e) => (0, _.jsx)("option", {
								value: e.value,
								children: e.label
							}, e.value))
						})]
					})
				]
			}),
			A && (0, _.jsxs)("div", {
				className: "mt-5",
				children: [(0, _.jsx)(f, {
					label: "Total Daily Energy",
					value: `${s(P, 0)} kcal`,
					sub: `BMR ${s(N, 0)} kcal × ${o[O]} activity`
				}), (0, _.jsxs)("div", {
					className: "px-1",
					children: [
						(0, _.jsx)(u, {
							label: "BMR (at rest)",
							value: `${s(N, 0)} kcal`
						}),
						(0, _.jsx)(u, {
							label: "Maintenance",
							value: `${s(L, 0)} kcal`
						}),
						(0, _.jsx)(u, {
							label: "Lose (~0.5 kg/wk)",
							value: `${s(F, 0)} kcal`,
							highlight: !0
						}),
						(0, _.jsx)(u, {
							label: "Gain (~0.5 kg/wk)",
							value: `${s(I, 0)} kcal`,
							highlight: !0
						})
					]
				})]
			})
		]
	});
}
export { C as BmrTdeeCalc };
