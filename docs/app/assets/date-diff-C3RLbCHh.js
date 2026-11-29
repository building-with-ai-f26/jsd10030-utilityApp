import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { h as r } from "./extra-KjkawUoU.js";
import { a as i } from "./calc-CKJc2HP8.js";
import { a, i as o, n as s, r as c, t as l } from "./primitives-DSvfKVO0.js";
import { t as u } from "./reset-button-B03I8PpX.js";
import { E as d } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/date-diff.tsx
var f = e(t(), 1), p = n();
function m() {
	let e = new Date(), t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${e.getFullYear()}-${t}-${n}`;
}
function h(e) {
	let t = new Date();
	t.setFullYear(t.getFullYear() + e);
	let n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
	return `${t.getFullYear()}-${n}-${r}`;
}
function g() {
	let [e, t] = f.useState(m()), [n, g] = f.useState(h(1)), _ = () => {
		t(m()), g(h(1));
	}, v = new Date(e), y = new Date(n), b = isNaN(v.getTime()) || isNaN(y.getTime()), x = b ? null : r(v, y);
	return (0, p.jsxs)(s, {
		className: "palm-page-enter p-5",
		children: [
			(0, p.jsx)(a, {
				kicker: "Personal",
				children: (0, p.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, p.jsx)(d, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Date Difference",
						(0, p.jsx)(u, {
							onClick: _,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, p.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Count days, weeks, months and years between any two calendar dates."
			}),
			(0, p.jsxs)("div", {
				className: "space-y-3",
				children: [(0, p.jsx)(l, {
					label: "Start Date",
					type: "date",
					value: e,
					onChange: t
				}), (0, p.jsx)(l, {
					label: "End Date",
					type: "date",
					value: n,
					onChange: g
				})]
			}),
			b && (0, p.jsx)("div", {
				className: "mt-4 text-xs text-[var(--palm-accent-bright)]",
				children: "Please enter two valid calendar dates."
			}),
			(0, p.jsxs)("div", {
				className: "mt-5",
				children: [(0, p.jsx)(c, {
					label: "Days Between",
					value: x ? i(x.days, 0) : "—",
					sub: x ? `${x.weeks} weeks · ${x.months} months · ${x.years} years` : "Invalid input"
				}), (0, p.jsxs)("div", {
					className: "px-1",
					children: [
						(0, p.jsx)(o, {
							label: "Days",
							value: x ? i(x.days, 0) : "—",
							highlight: !0
						}),
						(0, p.jsx)(o, {
							label: "Weeks",
							value: x ? i(x.weeks, 0) : "—"
						}),
						(0, p.jsx)(o, {
							label: "Months",
							value: x ? i(x.months, 0) : "—"
						}),
						(0, p.jsx)(o, {
							label: "Years",
							value: x ? i(x.years, 0) : "—"
						})
					]
				})]
			})
		]
	});
}
export { g as DateDiffCalc };
