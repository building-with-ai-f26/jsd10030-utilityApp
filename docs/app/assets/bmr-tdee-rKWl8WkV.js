import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { n as i, t as a } from "./macros-k5HorGML.js";
import { a as o, o as s } from "./calc-DSVK-0NG.js";
import { a as c, i as l, n as u, r as d, t as f } from "./primitives-Cu4slWPr.js";
import { t as p } from "./reset-button-CoFf9SFk.js";
import { y as m } from "./catalog-DNQ9JyP7.js";
// catalog/components/calculators/bmr-tdee.tsx
var h = e(n(), 1), g = r(), _ = [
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
], v = "calc-bmr-sex", y = "calc-bmr-activity", b = ["male", "female"], x = [
	"sedentary",
	"light",
	"moderate",
	"active",
	"veryActive"
];
function S() {
	let [e, n] = h.useState("30"), [r, S] = h.useState(() => {
		if (typeof window > "u") return "male";
		try {
			let e = t.getItem(v);
			return e && b.includes(e) ? e : "male";
		} catch {
			return "male";
		}
	});
	h.useEffect(() => {
		try {
			t.setItem(v, r);
		} catch {}
	}, [r]);
	let [C, w] = h.useState("75"), [T, E] = h.useState("175"), [D, O] = h.useState(() => {
		if (typeof window > "u") return "moderate";
		try {
			let e = t.getItem(y);
			return e && x.includes(e) ? e : "moderate";
		} catch {
			return "moderate";
		}
	});
	h.useEffect(() => {
		try {
			t.setItem(y, D);
		} catch {}
	}, [D]);
	let k = () => {
		n("30"), S("male"), w("75"), E("175"), O("moderate");
	}, { bmr: A, tdee: j } = i(s(e), r, s(C), s(T), D), M = Math.max(A * .9, j - 500), N = j + 500, P = j;
	return (0, g.jsxs)(u, {
		className: "palm-page-enter p-5",
		children: [
			(0, g.jsx)(c, {
				kicker: "Personal",
				children: (0, g.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, g.jsx)(m, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"BMR / TDEE",
						(0, g.jsx)(p, {
							onClick: k,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, g.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Mifflin-St Jeor BMR scaled by your activity level to find your Total Daily Energy Expenditure."
			}),
			(0, g.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, g.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, g.jsx)(f, {
							label: "Age",
							suffix: "yrs",
							value: e,
							onChange: n
						}), (0, g.jsx)(f, {
							label: "Weight",
							suffix: "kg",
							value: C,
							onChange: w
						})]
					}),
					(0, g.jsxs)("label", {
						className: "block",
						children: [(0, g.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Sex"
						}), (0, g.jsx)("div", {
							className: "grid grid-cols-2 gap-1",
							children: ["male", "female"].map((e) => (0, g.jsx)("button", {
								onClick: () => S(e),
								className: "palm-btn-ghost palm-pressable text-sm py-1.5 capitalize " + (r === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: e
							}, e))
						})]
					}),
					(0, g.jsx)(f, {
						label: "Height",
						suffix: "cm",
						value: T,
						onChange: E
					}),
					(0, g.jsxs)("label", {
						className: "block",
						children: [(0, g.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Activity Level"
						}), (0, g.jsx)("select", {
							value: D,
							onChange: (e) => O(e.target.value),
							className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
							children: _.map((e) => (0, g.jsx)("option", {
								value: e.value,
								children: e.label
							}, e.value))
						})]
					})
				]
			}),
			(0, g.jsxs)("div", {
				className: "mt-5",
				children: [(0, g.jsx)(d, {
					label: "Total Daily Energy",
					value: `${o(j, 0)} kcal`,
					sub: `BMR ${o(A, 0)} kcal × ${a[D]} activity`
				}), (0, g.jsxs)("div", {
					className: "px-1",
					children: [
						(0, g.jsx)(l, {
							label: "BMR (at rest)",
							value: `${o(A, 0)} kcal`
						}),
						(0, g.jsx)(l, {
							label: "Maintenance",
							value: `${o(P, 0)} kcal`
						}),
						(0, g.jsx)(l, {
							label: "Lose (~0.5 kg/wk)",
							value: `${o(M, 0)} kcal`,
							highlight: !0
						}),
						(0, g.jsx)(l, {
							label: "Gain (~0.5 kg/wk)",
							value: `${o(N, 0)} kcal`,
							highlight: !0
						})
					]
				})]
			})
		]
	});
}
export { S as BmrTdeeCalc };
