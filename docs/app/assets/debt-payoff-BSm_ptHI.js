import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { g as r } from "./extra-KjkawUoU.js";
import { _ as i, a, s as o, v as s, y as c } from "./calc-CKJc2HP8.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-DSvfKVO0.js";
import { t as h } from "./currency-select-DaEwcXVl.js";
import { n as g, t as _ } from "./reset-button-B03I8PpX.js";
import { t as v } from "./export-buttons-DGeWIen4.js";
import { C as y } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/debt-payoff.tsx
var b = e(t(), 1), x = n();
function S(e) {
	if (!isFinite(e)) return "Never";
	let t = Math.floor(e / 12), n = Math.round(e % 12);
	return t === 0 ? `${n} mo` : n === 0 ? `${t} yr` : `${t} yr ${n} mo`;
}
function C(e, t, n) {
	let r = t / 12 / 100, i = e, a = 0, o = [];
	for (; i > 0 && a < 1200;) {
		let e = i * r, t = n - e;
		if (t <= 0) break;
		t > i && (t = i), i -= t, a++, o.push({
			month: a,
			principal: t,
			interest: e,
			balance: Math.max(0, i)
		});
	}
	return o;
}
function w() {
	let [e, t] = b.useState("10000"), [n, w] = b.useState("18"), [T, E] = b.useState("250"), [D, O] = b.useState("100"), [k, A] = b.useState(() => l("USD")), j = () => {
		t("10000"), w("18"), E("250"), O("100"), A(l("USD"));
	}, { monthsWithoutExtra: M, monthsWithExtra: N, monthsSaved: P, interestWithoutExtra: F, interestWithExtra: I, interestSaved: L } = r(o(e), o(n), o(T), o(D)), R = b.useMemo(() => C(o(e), o(n), o(T) + o(D)), [
		e,
		n,
		T,
		D
	]), z = {
		title: "Debt Payoff Calculator",
		kicker: "Finance",
		description: "See how much sooner you'll be debt-free by adding an extra monthly payment on top of your minimum.",
		inputs: [
			{
				label: "Balance",
				value: `${s(k)}${o(e).toLocaleString()}`
			},
			{
				label: "APR",
				value: `${n}%`
			},
			{
				label: "Current Payment",
				value: `${s(k)}${o(T).toLocaleString()}`
			},
			{
				label: "Extra Payment",
				value: `${s(k)}${o(D).toLocaleString()}`
			},
			{
				label: "Total Payment",
				value: `${s(k)}${(o(T) + o(D)).toLocaleString()} / mo`
			},
			{
				label: "Currency",
				value: k
			}
		],
		resultLabel: "Time Saved",
		resultValue: S(P),
		resultSub: isFinite(N) ? `${S(M)} → ${S(N)}` : "Current payment never pays off",
		breakdown: [
			{
				label: "Without Extra",
				value: S(M)
			},
			{
				label: "With Extra",
				value: S(N)
			},
			{
				label: "Time Saved",
				value: S(P),
				highlight: !0
			},
			{
				label: "Interest Without Extra",
				value: c(F, k)
			},
			{
				label: "Interest With Extra",
				value: c(I, k)
			},
			{
				label: "Interest Saved",
				value: c(L, k),
				highlight: !0,
				sub: `${a(L / Math.max(F, 1) * 100, 1)}% reduction`
			}
		],
		schedule: R.map((e) => ({
			period: e.month,
			periodLabel: `M${e.month}`,
			principal: c(e.principal, k, 0),
			interest: c(e.interest, k, 0),
			balance: c(e.balance, k, 0)
		})),
		scheduleTitle: "PAYOFF SCHEDULE (WITH EXTRA PAYMENT)",
		currencySymbol: s(k),
		filename: `debt-payoff-${n}pct`
	};
	return (0, x.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, x.jsx)(u, {
				kicker: "Finance",
				children: (0, x.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, x.jsx)(y, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Debt Payoff",
						(0, x.jsx)(_, {
							onClick: j,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, x.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "See how much sooner you'll be debt-free by adding an extra monthly payment on top of your minimum."
			}),
			(0, x.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, x.jsx)(m, {
						label: "Balance",
						prefix: s(k),
						flag: i(k),
						value: e,
						onChange: t
					}),
					(0, x.jsx)(m, {
						label: "APR",
						suffix: "%",
						value: n,
						onChange: w
					}),
					(0, x.jsx)(m, {
						label: "Current Payment",
						prefix: s(k),
						flag: i(k),
						value: T,
						onChange: E
					}),
					(0, x.jsx)(m, {
						label: "Extra Payment",
						prefix: s(k),
						flag: i(k),
						value: D,
						onChange: O
					}),
					(0, x.jsx)(h, {
						value: k,
						onChange: (e) => {
							g("select"), A(e);
						}
					})
				]
			}),
			(0, x.jsxs)("div", {
				className: "mt-5",
				children: [(0, x.jsx)(p, {
					label: "Time Saved",
					value: S(P),
					sub: isFinite(N) ? `${S(M)} → ${S(N)}` : "Current payment never pays off"
				}), (0, x.jsxs)("div", {
					className: "px-1",
					children: [
						(0, x.jsx)(d, {
							label: "Without Extra",
							value: S(M)
						}),
						(0, x.jsx)(d, {
							label: "With Extra",
							value: S(N)
						}),
						(0, x.jsx)(d, {
							label: "Time Saved",
							value: S(P),
							highlight: !0
						}),
						(0, x.jsx)(d, {
							label: "Interest Without Extra",
							value: c(F, k)
						}),
						(0, x.jsx)(d, {
							label: "Interest With Extra",
							value: c(I, k)
						}),
						(0, x.jsx)(d, {
							label: "Interest Saved",
							value: c(L, k),
							highlight: !0,
							sub: `${a(L / Math.max(F, 1) * 100, 1)}% reduction`
						})
					]
				})]
			}),
			(0, x.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, x.jsx)(v, {
					pdf: z,
					csv: {
						title: "Debt Payoff Calculator",
						inputs: z.inputs,
						breakdown: z.breakdown,
						schedule: z.schedule,
						filename: z.filename
					}
				})
			})
		]
	});
}
export { w as DebtPayoffCalc };
