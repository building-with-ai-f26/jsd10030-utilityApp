import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { o as t } from "./accuracy-BXEOpoX5.js";
import { t as n } from "./catalog-session-KmgwHF7U.js";
import { n as r, t as i } from "./jsx-runtime-B-RiJ6RL.js";
import { o as a } from "./extra-BQd2TLMK.js";
import { a as o, o as s } from "./calc-DApcuf_b.js";
import { a as c, i as l, n as u, r as d, t as f } from "./primitives-zubUpOUD.js";
import { t as p } from "./reset-button-k2Mt5cmZ.js";
import { j as m } from "./catalog-DuOJtshF.js";
var h = m("heart-pulse", [["path", {
	d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
	key: "c3ymky"
}], ["path", {
	d: "M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27",
	key: "1uw2ng"
}]]), g = e(r(), 1), _ = i(), v = "calc-bmi-metric";
function y() {
	let [e, r] = g.useState(() => {
		if (typeof window > "u") return "metric";
		try {
			return n.getItem(v) === "false" ? "imperial" : "metric";
		} catch {
			return "metric";
		}
	});
	g.useEffect(() => {
		try {
			n.setItem(v, String(e === "metric"));
		} catch {}
	}, [e]);
	let [i, m] = g.useState("70"), [y, b] = g.useState("170"), x = t(y), S = x ? void 0 : "Enter a height greater than zero.", C = () => {
		r("metric"), m("70"), b("170");
	}, w = e === "metric", { value: T, category: E } = x ? a(s(i), s(y), w) : {
		value: 0,
		category: ""
	}, D = w ? "kg" : "lb", O = w ? "cm" : "in";
	return (0, _.jsxs)(u, {
		className: "palm-page-enter p-5",
		children: [
			(0, _.jsx)(c, {
				kicker: "Personal",
				children: (0, _.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, _.jsx)(h, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"BMI",
						(0, _.jsx)(p, {
							onClick: C,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, _.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Body Mass Index from weight and height, with the standard WHO weight category."
			}),
			(0, _.jsxs)("label", {
				className: "block mb-3",
				children: [(0, _.jsx)("div", {
					className: "text-sm font-medium mb-1.5",
					children: "Units"
				}), (0, _.jsx)("div", {
					className: "grid grid-cols-2 gap-1",
					children: ["metric", "imperial"].map((t) => (0, _.jsx)("button", {
						onClick: () => {
							r(t), t === "metric" ? (m("70"), b("170")) : (m("154"), b("67"));
						},
						className: "palm-btn-ghost palm-pressable text-sm py-1.5 " + (e === t ? "ring-2 ring-[var(--palm-accent)]" : ""),
						children: t === "metric" ? "Metric (kg / cm)" : "Imperial (lb / in)"
					}, t))
				})]
			}),
			(0, _.jsxs)("div", {
				className: "space-y-3",
				children: [(0, _.jsx)(f, {
					label: "Weight",
					suffix: D,
					value: i,
					onChange: m
				}), (0, _.jsx)(f, {
					label: "Height",
					suffix: O,
					value: y,
					onChange: b,
					error: S
				})]
			}),
			x && (0, _.jsxs)("div", {
				className: "mt-5",
				children: [(0, _.jsx)(d, {
					label: "Body Mass Index",
					value: o(T, 1),
					sub: E
				}), (0, _.jsxs)("div", {
					className: "px-1",
					children: [
						(0, _.jsx)(l, {
							label: "Category",
							value: E,
							highlight: !0
						}),
						(0, _.jsx)(l, {
							label: "Underweight",
							sub: "BMI < 18.5",
							value: "< 18.5"
						}),
						(0, _.jsx)(l, {
							label: "Normal",
							sub: "18.5 – 24.9",
							value: "18.5 – 24.9"
						}),
						(0, _.jsx)(l, {
							label: "Overweight",
							sub: "25.0 – 29.9",
							value: "25.0 – 29.9"
						}),
						(0, _.jsx)(l, {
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
export { y as BmiCalc };
