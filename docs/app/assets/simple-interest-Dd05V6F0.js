import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { _ as r, d as i, s as a, v as o, y as s } from "./calc-CKJc2HP8.js";
import { t as c } from "./preferred-currency-B3-nUSZc.js";
import { a as l, i as u, n as d, r as f, t as p } from "./primitives-DSvfKVO0.js";
import { t as m } from "./currency-select-DaEwcXVl.js";
import { n as h, t as g } from "./reset-button-B03I8PpX.js";
import { t as _ } from "./export-buttons-DGeWIen4.js";
import { T as v } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/simple-interest.tsx
var y = e(t(), 1), b = n();
function x() {
	let [e, t] = y.useState("5000"), [n, x] = y.useState("6"), [S, C] = y.useState("3"), [w, T] = y.useState(() => c("USD")), E = () => {
		t("5000"), x("6"), C("3"), T(c("USD"));
	}, { interest: D, amount: O } = i(a(e), a(n), a(S)), k = y.useMemo(() => {
		let t = a(e), r = a(n), i = Math.max(1, Math.round(a(S))), o = [];
		for (let e = 1; e <= i; e++) {
			let n = t * r / 100, i = t + n * e;
			o.push({
				period: e,
				periodLabel: `Y${e}`,
				principal: s(0, w, 0),
				interest: s(n, w, 0),
				balance: s(i, w, 0)
			});
		}
		return o;
	}, [
		e,
		n,
		S,
		w
	]), A = {
		title: "Simple Interest Calculator",
		kicker: "Interest",
		description: "Uses I = (P × R × T) / 100 — interest that does not compound.",
		inputs: [
			{
				label: "Principal",
				value: `${o(w)}${a(e).toLocaleString()}`
			},
			{
				label: "Interest Rate",
				value: `${n}% p.a.`
			},
			{
				label: "Time",
				value: `${S} years`
			},
			{
				label: "Currency",
				value: w
			}
		],
		resultLabel: "Total Amount",
		resultValue: s(O, w),
		resultSub: `Principal + simple interest at ${n}% for ${S} years`,
		breakdown: [
			{
				label: "Principal",
				value: s(a(e), w)
			},
			{
				label: "Interest Earned",
				value: s(D, w),
				highlight: !0
			},
			{
				label: "Per Year Interest",
				value: s(a(e) * a(n) / 100, w),
				sub: "Constant each year — no compounding"
			}
		],
		schedule: k,
		scheduleTitle: "YEARLY INTEREST ACCRUAL",
		currencySymbol: o(w),
		filename: `simple-interest-${S}yr-${n}pct`
	};
	return (0, b.jsxs)(d, {
		className: "palm-page-enter p-5",
		children: [
			(0, b.jsx)(l, {
				kicker: "Interest",
				children: (0, b.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, b.jsx)(v, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Simple Int.",
						(0, b.jsx)(g, {
							onClick: E,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, b.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Uses I = (P × R × T) / 100 — interest that does not compound."
			}),
			(0, b.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, b.jsx)(p, {
						label: "Principal",
						prefix: o(w),
						flag: r(w),
						value: e,
						onChange: t
					}),
					(0, b.jsx)(p, {
						label: "Interest Rate",
						suffix: "% p.a.",
						value: n,
						onChange: x
					}),
					(0, b.jsx)(p, {
						label: "Time",
						suffix: "years",
						value: S,
						onChange: C
					}),
					(0, b.jsx)(m, {
						value: w,
						onChange: (e) => {
							h("select"), T(e);
						}
					})
				]
			}),
			(0, b.jsxs)("div", {
				className: "mt-5",
				children: [(0, b.jsx)(f, {
					label: "Total Amount",
					value: s(O, w),
					sub: `Principal + simple interest at ${n}% for ${S} years`
				}), (0, b.jsxs)("div", {
					className: "px-1",
					children: [
						(0, b.jsx)(u, {
							label: "Principal",
							value: s(a(e), w)
						}),
						(0, b.jsx)(u, {
							label: "Interest Earned",
							value: s(D, w),
							highlight: !0
						}),
						(0, b.jsx)(u, {
							label: "Per Year Interest",
							value: s(a(e) * a(n) / 100, w),
							sub: "Constant each year — no compounding"
						})
					]
				})]
			}),
			(0, b.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, b.jsx)(_, {
					pdf: A,
					csv: {
						title: "Simple Interest Calculator",
						inputs: A.inputs,
						breakdown: A.breakdown,
						schedule: A.schedule,
						filename: A.filename
					}
				})
			})
		]
	});
}
export { x as SimpleInterestCalc };
