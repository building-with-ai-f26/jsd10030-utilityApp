import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { t as r } from "./date-difference-D1fYA0SO.js";
import { a as i } from "./calc-DSVK-0NG.js";
import { a, i as o, n as s, r as c, t as l } from "./primitives-DI4pWGX-.js";
import { t as u } from "./reset-button-CpJ9VLeL.js";
import { E as d } from "./catalog-DT7u2GeG.js";
// catalog/components/calculators/date-diff.tsx
var f = e(t(), 1), p = n();
function m(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${e.getFullYear()}-${t}-${n}`;
}
function h(e) {
	let t = new Date(), n = t.getMonth();
	return t.setFullYear(t.getFullYear() + e), t.getMonth() !== n && t.setDate(0), m(t);
}
function g(e, t) {
	return `${e} ${t}${e === 1 ? "" : "s"}`;
}
function _() {
	let [e, t] = f.useState(() => m(new Date())), [n, _] = f.useState(h(1)), v = () => {
		t(m(new Date())), _(h(1));
	}, y = new Date(e), b = new Date(n), x = isNaN(y.getTime()) || isNaN(b.getTime()), S = x ? null : r(y, b);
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
							onClick: v,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, p.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Months and years count full calendar periods. If the starting day is missing from the ending month, its last day counts."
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
					onChange: _
				})]
			}),
			x && (0, p.jsx)("div", {
				className: "mt-4 text-xs text-[var(--palm-accent-bright)]",
				children: "Please enter two valid calendar dates."
			}),
			(0, p.jsxs)("div", {
				className: "mt-5",
				children: [(0, p.jsx)(c, {
					label: "Days Between",
					value: S ? i(S.days, 0) : "—",
					sub: S ? [
						g(S.weeks, "week"),
						g(S.months, "month"),
						g(S.years, "year")
					].join(" · ") : "Invalid input"
				}), (0, p.jsxs)("div", {
					className: "px-1",
					children: [
						(0, p.jsx)(o, {
							label: "Days",
							value: S ? i(S.days, 0) : "—",
							highlight: !0
						}),
						(0, p.jsx)(o, {
							label: "Weeks",
							value: S ? i(S.weeks, 0) : "—"
						}),
						(0, p.jsx)(o, {
							label: "Months",
							value: S ? i(S.months, 0) : "—"
						}),
						(0, p.jsx)(o, {
							label: "Years",
							value: S ? i(S.years, 0) : "—"
						})
					]
				})]
			})
		]
	});
}
export { _ as DateDiffCalc };
