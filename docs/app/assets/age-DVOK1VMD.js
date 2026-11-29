import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { a as r } from "./extra-KjkawUoU.js";
import { a as i } from "./calc-CKJc2HP8.js";
import { a, i as o, n as s, r as c, t as l } from "./primitives-DSvfKVO0.js";
import { t as u } from "./reset-button-B03I8PpX.js";
import { D as d } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/age.tsx
var f = e(t(), 1), p = n();
function m() {
	let e = new Date(), t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${e.getFullYear()}-${t}-${n}`;
}
function h() {
	let [e, t] = f.useState("1995-06-15"), [n, h] = f.useState(m()), g = () => {
		t("1995-06-15"), h(m());
	}, _ = new Date(e), v = new Date(n), y = isNaN(_.getTime()) || isNaN(v.getTime()) || v.getTime() < _.getTime(), b = 0, x = 0, S = 0, C = 0, w = null, T = 0;
	if (!y) {
		let e = r(_, v);
		b = e.years, x = e.months, S = e.days, C = e.totalDays;
		let t = new Date(v.getFullYear(), _.getMonth(), _.getDate());
		t.getTime() < v.getTime() && t.setFullYear(t.getFullYear() + 1), w = t, T = Math.ceil((t.getTime() - v.getTime()) / 864e5);
	}
	return (0, p.jsxs)(s, {
		className: "palm-page-enter p-5",
		children: [
			(0, p.jsx)(a, {
				kicker: "Personal",
				children: (0, p.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, p.jsx)(d, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Age",
						(0, p.jsx)(u, {
							onClick: g,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, p.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Exact age in years, months and days between two dates — plus a countdown to your next birthday."
			}),
			(0, p.jsxs)("div", {
				className: "space-y-3",
				children: [(0, p.jsx)(l, {
					label: "Date of Birth",
					type: "date",
					value: e,
					onChange: t
				}), (0, p.jsx)(l, {
					label: "Age at Date",
					type: "date",
					value: n,
					onChange: h
				})]
			}),
			y && (0, p.jsx)("div", {
				className: "mt-4 text-xs text-[var(--palm-accent-bright)]",
				children: "Please enter valid dates — the target date must be on or after the date of birth."
			}),
			(0, p.jsxs)("div", {
				className: "mt-5",
				children: [(0, p.jsx)(c, {
					label: "Exact Age",
					value: y ? "—" : `${b}y ${x}m ${S}d`,
					sub: y ? "Invalid input" : `${i(C, 0)} total days lived`
				}), (0, p.jsxs)("div", {
					className: "px-1",
					children: [
						(0, p.jsx)(o, {
							label: "Years",
							value: y ? "—" : String(b)
						}),
						(0, p.jsx)(o, {
							label: "Months",
							value: y ? "—" : String(x)
						}),
						(0, p.jsx)(o, {
							label: "Days",
							value: y ? "—" : String(S)
						}),
						(0, p.jsx)(o, {
							label: "Total Days",
							value: y ? "—" : i(C, 0)
						}),
						(0, p.jsx)(o, {
							label: "Next Birthday",
							value: y || !w ? "—" : w.toLocaleDateString(void 0, {
								month: "short",
								day: "numeric"
							}),
							sub: y ? "" : `${T} days away`,
							highlight: !0
						})
					]
				})]
			})
		]
	});
}
export { h as AgeCalc };
