import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { et as r } from "./extra-KjkawUoU.js";
import { a as i, s as a } from "./calc-CKJc2HP8.js";
import { a as o, i as s, n as c, r as l, t as u } from "./primitives-DSvfKVO0.js";
import { t as d } from "./reset-button-B03I8PpX.js";
import { t as f } from "./clock-BZFLADrg.js";
// catalog/components/calculators/work-hours.tsx
var p = e(t(), 1), m = n();
function h(e) {
	return String(e).padStart(2, "0");
}
function g() {
	let [e, t] = p.useState("09:00"), [n, g] = p.useState("17:30"), [_, v] = p.useState("30"), y = () => {
		t("09:00"), g("17:30"), v("30");
	}, b = r(e, n, a(_)), x = Math.max(0, Math.round(b.minutes * 60)), S = Math.floor(x / 60), C = x % 60;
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
							onClick: y,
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
						onChange: g,
						suffix: "HH:MM"
					})]
				}), (0, m.jsx)(u, {
					label: "Break",
					suffix: "minutes",
					value: _,
					onChange: v
				})]
			}),
			(0, m.jsxs)("div", {
				className: "mt-5",
				children: [(0, m.jsx)(l, {
					label: "Hours Worked",
					value: `${h(S)}:${h(C)}`,
					sub: b.formatted
				}), (0, m.jsxs)("div", {
					className: "px-1",
					children: [
						(0, m.jsx)(s, {
							label: "Decimal Hours",
							value: i(b.hours, 2),
							highlight: !0
						}),
						(0, m.jsx)(s, {
							label: "Total Minutes",
							value: i(b.minutes, 0)
						}),
						(0, m.jsx)(s, {
							label: "Formatted",
							value: b.formatted
						}),
						(0, m.jsx)(s, {
							label: "Break",
							value: `${i(a(_), 0)} min`
						})
					]
				})]
			})
		]
	});
}
export { g as WorkHoursCalc };
