import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { t as r } from "./date-difference-D1fYA0SO.js";
import { a as i } from "./calc-DSVK-0NG.js";
import { a, i as o, n as s, r as c, t as l } from "./primitives-Cu4slWPr.js";
import { t as u } from "./reset-button-CoFf9SFk.js";
import { D as d } from "./catalog-DNQ9JyP7.js";
// catalog/lib/age.js
function f(e, t) {
	let n = new Date(e.getTime());
	return n.setUTCMonth(e.getUTCMonth() + t), n.getUTCDate() !== e.getUTCDate() && n.setUTCDate(0), n;
}
function p(e, t) {
	let n = r(e, t), i = f(e, n.months), a = n.months % 12, o = (t.getTime() - i.getTime()) / 864e5, s = a === 0 && o === 0 ? i : f(e, (n.years + 1) * 12);
	return {
		years: n.years,
		months: a,
		days: o,
		totalDays: n.days,
		nextBirthday: s,
		daysToBirthday: (s.getTime() - t.getTime()) / 864e5
	};
}
// catalog/components/calculators/age.tsx
var m = e(t(), 1), h = n();
function g() {
	let e = new Date(), t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${e.getFullYear()}-${t}-${n}`;
}
function _() {
	let [e, t] = m.useState("1995-06-15"), [n, r] = m.useState(g()), f = () => {
		t("1995-06-15"), r(g());
	}, _ = new Date(e), v = new Date(n), y = isNaN(_.getTime()) || isNaN(v.getTime()) || v.getTime() < _.getTime(), b = y ? null : p(_, v);
	return (0, h.jsxs)(s, {
		className: "palm-page-enter p-5",
		children: [
			(0, h.jsx)(a, {
				kicker: "Personal",
				children: (0, h.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, h.jsx)(d, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Age",
						(0, h.jsx)(u, {
							onClick: f,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, h.jsxs)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: ["Exact age in years, months and days between two dates — plus a countdown to your next birthday.", e.endsWith("-02-29") && " For February 29 birthdays, this calculator uses February 28 in other years."]
			}),
			(0, h.jsxs)("div", {
				className: "space-y-3",
				children: [(0, h.jsx)(l, {
					label: "Date of Birth",
					type: "date",
					value: e,
					onChange: t
				}), (0, h.jsx)(l, {
					label: "Age at Date",
					type: "date",
					value: n,
					onChange: r
				})]
			}),
			y && (0, h.jsx)("div", {
				className: "mt-4 text-xs text-[var(--palm-accent-bright)]",
				children: "Please enter valid dates — the target date must be on or after the date of birth."
			}),
			(0, h.jsxs)("div", {
				className: "mt-5",
				children: [(0, h.jsx)(c, {
					label: "Exact Age",
					value: b ? `${b.years}y ${b.months}m ${b.days}d` : "—",
					sub: b ? `${i(b.totalDays, 0)} total days lived` : "Invalid input"
				}), (0, h.jsxs)("div", {
					className: "px-1",
					children: [
						(0, h.jsx)(o, {
							label: "Years",
							value: b ? String(b.years) : "—"
						}),
						(0, h.jsx)(o, {
							label: "Months",
							value: b ? String(b.months) : "—"
						}),
						(0, h.jsx)(o, {
							label: "Days",
							value: b ? String(b.days) : "—"
						}),
						(0, h.jsx)(o, {
							label: "Total Days",
							value: b ? i(b.totalDays, 0) : "—"
						}),
						(0, h.jsx)(o, {
							label: "Next Birthday",
							value: b ? b.nextBirthday.toLocaleDateString(void 0, {
								month: "short",
								day: "numeric",
								timeZone: "UTC"
							}) : "—",
							sub: b ? `${b.daysToBirthday} ${b.daysToBirthday === 1 ? "day" : "days"} away` : "",
							highlight: !0
						})
					]
				})]
			})
		]
	});
}
export { _ as AgeCalc };
