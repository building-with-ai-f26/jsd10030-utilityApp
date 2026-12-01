import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { q as r } from "./extra-J_5CuJn_.js";
import { a as i, o as a } from "./calc-DSVK-0NG.js";
import { a as o, i as s, n as c, r as l, t as u } from "./primitives-Cu4slWPr.js";
import { t as d } from "./reset-button-CoFf9SFk.js";
import { t as f } from "./clock-p5pCsnmY.js";
// catalog/components/calculators/work-hours.tsx
var p = e(t(), 1), m = n();
function h() {
	let [e, t] = p.useState("09:00"), [n, h] = p.useState("17:30"), [g, _] = p.useState("30"), v = () => {
		t("09:00"), h("17:30"), _("30");
	}, y = r(e, n, a(g)), b = Math.round(y.minutes), x = Math.floor(b / 60), S = String(b % 60).padStart(2, "0");
	return (0, m.jsxs)(c, {
		className: "palm-page-enter p-5",
		children: [
			(0, m.jsx)(o, {
				kicker: "Personal",
				children: (0, m.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, m.jsx)(f, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Work Hours",
						(0, m.jsx)(d, {
							onClick: v,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, m.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Hours worked from clock-in / clock-out times, minus an optional break. Overnight shifts are handled automatically."
			}),
			(0, m.jsxs)("div", {
				className: "space-y-3",
				children: [(0, m.jsxs)("div", {
					className: "grid grid-cols-2 gap-3",
					children: [(0, m.jsx)(u, {
						label: "Clock In",
						type: "text",
						inputMode: "numeric",
						value: e,
						onChange: t,
						suffix: "HH:MM"
					}), (0, m.jsx)(u, {
						label: "Clock Out",
						type: "text",
						inputMode: "numeric",
						value: n,
						onChange: h,
						suffix: "HH:MM"
					})]
				}), (0, m.jsx)(u, {
					label: "Break",
					suffix: "minutes",
					value: g,
					onChange: _
				})]
			}),
			(0, m.jsxs)("div", {
				className: "mt-5",
				children: [(0, m.jsx)(l, {
					label: "Hours Worked",
					value: `${x}:${S}`,
					sub: y.formatted
				}), (0, m.jsxs)("div", {
					className: "px-1",
					children: [
						(0, m.jsx)(s, {
							label: "Decimal Hours",
							value: i(y.hours, 2),
							highlight: !0
						}),
						(0, m.jsx)(s, {
							label: "Total Minutes",
							value: i(y.minutes, 0)
						}),
						(0, m.jsx)(s, {
							label: "Formatted",
							value: y.formatted
						}),
						(0, m.jsx)(s, {
							label: "Break",
							value: `${i(a(g), 0)} min`
						})
					]
				})]
			})
		]
	});
}
export { h as WorkHoursCalc };
