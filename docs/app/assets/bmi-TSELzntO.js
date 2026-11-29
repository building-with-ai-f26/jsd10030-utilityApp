import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { c as i } from "./extra-KjkawUoU.js";
import { a, s as o } from "./calc-CKJc2HP8.js";
import { a as s, i as c, n as l, r as u, t as d } from "./primitives-DSvfKVO0.js";
import { t as f } from "./reset-button-B03I8PpX.js";
import { j as p } from "./catalog-BXe2qTK9.js";
var m = p("heart-pulse", [["path", {
	d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
	key: "c3ymky"
}], ["path", {
	d: "M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27",
	key: "1uw2ng"
}]]), h = e(n(), 1), g = r(), _ = "calc-bmi-metric";
function v() {
	let [e, n] = h.useState(() => {
		if (typeof window > "u") return "metric";
		try {
			return t.getItem(_) === "false" ? "imperial" : "metric";
		} catch {
			return "metric";
		}
	});
	h.useEffect(() => {
		try {
			t.setItem(_, String(e === "metric"));
		} catch {}
	}, [e]);
	let [r, p] = h.useState("70"), [v, y] = h.useState("170"), b = () => {
		n("metric"), p("70"), y("170");
	}, x = e === "metric", { value: S, category: C } = i(o(r), o(v), x), w = x ? "kg" : "lb", T = x ? "cm" : "in";
	return (0, g.jsxs)(l, {
		className: "palm-page-enter p-5",
		children: [
			(0, g.jsx)(s, {
				kicker: "Personal",
				children: (0, g.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, g.jsx)(m, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"BMI",
						(0, g.jsx)(f, {
							onClick: b,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, g.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Body Mass Index from weight and height, with the standard WHO weight category."
			}),
			(0, g.jsxs)("label", {
				className: "block mb-3",
				children: [(0, g.jsx)("div", {
					className: "text-sm font-medium mb-1.5",
					children: "Units"
				}), (0, g.jsx)("div", {
					className: "grid grid-cols-2 gap-1",
					children: ["metric", "imperial"].map((t) => (0, g.jsx)("button", {
						onClick: () => {
							n(t), t === "metric" ? (p("70"), y("170")) : (p("154"), y("67"));
						},
						className: "palm-btn-ghost palm-pressable text-sm py-1.5 " + (e === t ? "ring-2 ring-[var(--palm-accent)]" : ""),
						children: t === "metric" ? "Metric (kg / cm)" : "Imperial (lb / in)"
					}, t))
				})]
			}),
			(0, g.jsxs)("div", {
				className: "space-y-3",
				children: [(0, g.jsx)(d, {
					label: "Weight",
					suffix: w,
					value: r,
					onChange: p
				}), (0, g.jsx)(d, {
					label: "Height",
					suffix: T,
					value: v,
					onChange: y
				})]
			}),
			(0, g.jsxs)("div", {
				className: "mt-5",
				children: [(0, g.jsx)(u, {
					label: "Body Mass Index",
					value: a(S, 1),
					sub: C
				}), (0, g.jsxs)("div", {
					className: "px-1",
					children: [
						(0, g.jsx)(c, {
							label: "Category",
							value: C,
							highlight: !0
						}),
						(0, g.jsx)(c, {
							label: "Underweight",
							sub: "BMI < 18.5",
							value: "< 18.5"
						}),
						(0, g.jsx)(c, {
							label: "Normal",
							sub: "18.5 – 24.9",
							value: "18.5 – 24.9"
						}),
						(0, g.jsx)(c, {
							label: "Overweight",
							sub: "25.0 – 29.9",
							value: "25.0 – 29.9"
						}),
						(0, g.jsx)(c, {
							label: "Obese",
							sub: "BMI ≥ 30",
							value: "≥ 30"
						})
					]
				})]
			})
		]
	});
}
export { v as BmiCalc };
