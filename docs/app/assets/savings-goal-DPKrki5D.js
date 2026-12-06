import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { g as r, h as i, m as a } from "./calc-DApcuf_b.js";
import { t as o } from "./preferred-currency-B3-nUSZc.js";
import { a as s, i as c, n as l, r as u, t as d } from "./primitives-zubUpOUD.js";
import { t as f } from "./currency-select-DJD2MjQR.js";
import { t as p } from "./reset-button-k2Mt5cmZ.js";
import { t as m } from "./export-buttons-zUcgrQGL.js";
import { j as h } from "./catalog-DuOJtshF.js";
var g = h("target", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "6",
		key: "1vlfrh"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "2",
		key: "1c9p78"
	}]
]);
// catalog/lib/savings-goal.js
function _(e, t, n, r) {
	if (![
		e,
		t,
		n
	].every(Number.isFinite) || e < 0 || t < 0 || n < 0 || !Number.isSafeInteger(r) || r < 1 || r > 12e3) return null;
	let i = n / 1200, a = Math.exp(r * Math.log1p(i)), o = i === 0 ? r : Math.expm1(r * Math.log1p(i)) / i, s = t * a, c = Math.max(0, e - s) / o;
	if (![s, c].every(Number.isFinite)) return null;
	let l = t, u = [];
	for (let e = 1; e <= r; e++) {
		let t = l * i;
		if (l += t + c, !Number.isFinite(l)) return null;
		u.push({
			month: e,
			contribution: c,
			interest: t,
			balance: l
		});
	}
	let d = c * r;
	return {
		pmt: c,
		fvOfPresent: s,
		totalContributions: d,
		projectedTotal: l,
		interestEarned: l - t - d,
		goalMet: t >= e,
		schedule: u
	};
}
// catalog/components/calculators/savings-goal.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("100000"), [n, h] = v.useState("10000"), [b, x] = v.useState("7"), [S, C] = v.useState("5"), [w, T] = v.useState(() => o("USD")), E = () => {
		t("100000"), h("10000"), x("7"), C("5"), T(o("USD"));
	}, D = (e) => e.trim() === "" ? NaN : Number(e), O = D(S) * 12, k = Math.abs(O - Math.round(O)) < 1e-8 ? Math.round(O) : NaN, A = _(D(e), D(n), D(b), k), j = A?.schedule.map((e) => ({
		period: e.month,
		periodLabel: `M${e.month}`,
		principal: r(e.contribution, w, 2),
		interest: r(e.interest, w, 2),
		balance: r(e.balance, w, 2)
	})) ?? [], M = [
		{
			label: "Target Amount",
			value: `${i(w)}${e}`
		},
		{
			label: "Already Saved",
			value: `${i(w)}${n}`
		},
		{
			label: "Expected Return",
			value: `${b}% p.a.`
		},
		{
			label: "Time Horizon",
			value: `${k} months`
		},
		{
			label: "Currency",
			value: w
		}
	], N = A ? [
		{
			label: "Present Savings",
			value: r(D(n), w)
		},
		{
			label: "Growth of Savings",
			value: r(A.fvOfPresent, w)
		},
		{
			label: "Total Contributions",
			value: r(A.totalContributions, w)
		},
		{
			label: "Interest Earned",
			value: r(A.interestEarned, w)
		},
		{
			label: "Projected Total",
			value: r(A.projectedTotal, w)
		}
	] : [], P = Math.max(1, D(e), D(n), A?.projectedTotal ?? 0), F = A ? [{
		month: 0,
		balance: D(n)
	}, ...A.schedule].map((e) => `${20 + 280 * e.month / k},${110 - 90 * e.balance / P}`).join(" ") : "";
	return (0, y.jsxs)(l, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(s, {
				kicker: "Planning",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(g, { className: "w-5 h-5" }),
						"Savings Goal",
						(0, y.jsx)(p, {
							onClick: E,
							className: "ml-auto"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground mb-4",
				children: "Estimate month-end contributions to a savings goal with monthly compounding. Enter a time horizon in whole months; 0.5 years is six months."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(d, {
						label: "Target Amount",
						prefix: i(w),
						flag: a(w),
						value: e,
						onChange: t
					}),
					(0, y.jsx)(d, {
						label: "Already Saved",
						prefix: i(w),
						flag: a(w),
						value: n,
						onChange: h
					}),
					(0, y.jsx)(d, {
						label: "Expected Return",
						suffix: "% p.a.",
						value: b,
						onChange: x
					}),
					(0, y.jsx)(d, {
						label: "Time Horizon",
						suffix: "years",
						value: S,
						onChange: C
					}),
					(0, y.jsx)(f, {
						value: w,
						onChange: T
					})
				]
			}),
			A ? (0, y.jsxs)(y.Fragment, { children: [
				A.goalMet && (0, y.jsx)("p", {
					role: "status",
					className: "mt-4",
					children: "Goal already met. No additional monthly saving is required."
				}),
				(0, y.jsxs)("div", {
					className: "mt-5",
					children: [(0, y.jsx)(u, {
						label: "Monthly Saving Needed",
						value: r(A.pmt, w),
						sub: `${k} months · contributions at each month end`
					}), N.map((e) => (0, y.jsx)(c, {
						label: e.label,
						value: e.value
					}, e.label))]
				}),
				(0, y.jsxs)("figure", {
					className: "mt-4",
					"aria-label": "Monthly savings projection",
					children: [(0, y.jsxs)("svg", {
						viewBox: "0 0 320 140",
						role: "img",
						"aria-label": `Savings projection ending at month ${k}: ${r(A.projectedTotal, w)}`,
						"data-final-month": k,
						"data-final-balance": A.projectedTotal.toFixed(2),
						children: [
							(0, y.jsx)("polyline", {
								points: F,
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2"
							}),
							(0, y.jsx)("text", {
								x: "20",
								y: "132",
								fontSize: "10",
								children: "M0"
							}),
							(0, y.jsxs)("text", {
								x: "300",
								y: "132",
								fontSize: "10",
								textAnchor: "end",
								children: ["M", k]
							})
						]
					}), (0, y.jsxs)("figcaption", { children: [
						"Month ",
						k,
						": ",
						r(A.projectedTotal, w),
						". The chart and exports use the same monthly projection."
					] })]
				}),
				(0, y.jsx)(m, {
					pdf: {
						title: "Savings Goal Calculator",
						inputs: M,
						resultLabel: "Monthly Saving Needed",
						resultValue: r(A.pmt, w),
						breakdown: N,
						schedule: j,
						scheduleTitle: "MONTHLY GROWTH PROJECTION",
						filename: "savings-goal",
						currencySymbol: i(w)
					},
					csv: {
						title: "Savings Goal Calculator",
						inputs: M,
						breakdown: N,
						schedule: j,
						filename: "savings-goal"
					}
				})
			] }) : (0, y.jsx)("p", {
				role: "status",
				className: "mt-4",
				children: "Enter nonnegative amounts and interest, and a positive horizon in whole months (up to 1,000 years)."
			})
		]
	});
}
export { b as SavingsGoalCalc };
