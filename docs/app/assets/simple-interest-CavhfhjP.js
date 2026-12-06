import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { g as r, h as i, l as a, m as o, o as s } from "./calc-DApcuf_b.js";
import { t as c } from "./preferred-currency-B3-nUSZc.js";
import { a as l, i as u, n as d, r as f, t as p } from "./primitives-zubUpOUD.js";
import { t as m } from "./currency-select-DJD2MjQR.js";
import { n as h, t as g } from "./reset-button-k2Mt5cmZ.js";
import { t as _ } from "./export-buttons-zUcgrQGL.js";
import { T as v } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/simple-interest.tsx
var y = e(t(), 1), b = n();
function x() {
	let [e, t] = y.useState("5000"), [n, x] = y.useState("6"), [S, C] = y.useState("3"), [w, T] = y.useState(() => c("USD")), E = () => {
		t("5000"), x("6"), C("3"), T(c("USD"));
	}, { interest: D, amount: O } = a(s(e), s(n), s(S)), k = y.useMemo(() => {
		let t = s(e), i = s(n), a = Math.max(1, Math.round(s(S))), o = [];
		for (let e = 1; e <= a; e++) {
			let n = t * i / 100, a = t + n * e;
			o.push({
				period: e,
				periodLabel: `Y${e}`,
				principal: r(0, w, 0),
				interest: r(n, w, 0),
				balance: r(a, w, 0)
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
				value: `${i(w)}${s(e).toLocaleString()}`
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
		resultValue: r(O, w),
		resultSub: `Principal + simple interest at ${n}% for ${S} years`,
		breakdown: [
			{
				label: "Principal",
				value: r(s(e), w)
			},
			{
				label: "Interest Earned",
				value: r(D, w),
				highlight: !0
			},
			{
				label: "Per Year Interest",
				value: r(s(e) * s(n) / 100, w),
				sub: "Constant each year — no compounding"
			}
		],
		schedule: k,
		scheduleTitle: "YEARLY INTEREST ACCRUAL",
		currencySymbol: i(w),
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
						prefix: i(w),
						flag: o(w),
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
					value: r(O, w),
					sub: `Principal + simple interest at ${n}% for ${S} years`
				}), (0, b.jsxs)("div", {
					className: "px-1",
					children: [
						(0, b.jsx)(u, {
							label: "Principal",
							value: r(s(e), w)
						}),
						(0, b.jsx)(u, {
							label: "Interest Earned",
							value: r(D, w),
							highlight: !0
						}),
						(0, b.jsx)(u, {
							label: "Per Year Interest",
							value: r(s(e) * s(n) / 100, w),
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
