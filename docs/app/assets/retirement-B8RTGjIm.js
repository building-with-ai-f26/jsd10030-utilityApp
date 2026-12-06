import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { M as r } from "./extra-BQd2TLMK.js";
import { a as i, g as a, h as o, m as s, o as c } from "./calc-DApcuf_b.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-zubUpOUD.js";
import { t as h } from "./currency-select-DJD2MjQR.js";
import { n as g, t as _ } from "./reset-button-k2Mt5cmZ.js";
import { t as v } from "./export-buttons-zUcgrQGL.js";
import { p as y } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/retirement.tsx
var b = e(t(), 1), x = n();
function S() {
	let [e, t] = b.useState("30"), [n, S] = b.useState("65"), [C, w] = b.useState("50000"), [T, E] = b.useState("500"), [D, O] = b.useState("7"), [k, A] = b.useState("4"), [j, M] = b.useState(() => l("USD")), N = () => {
		t("30"), S("65"), w("50000"), E("500"), O("7"), A("4"), M(l("USD"));
	}, { years: P, corpus: F, fvSavings: I, fvAnnuity: L, annualWithdrawal: R, monthlyWithdrawal: z, yearsOfWithdrawal: B } = r(c(e), c(n), c(C), c(T), c(D), c(k)), V = b.useMemo(() => {
		let e = c(D) / 100, t = e / 12, n = c(C), r = [];
		for (let i = 1; i <= P; i++) {
			let o = n, s = o * (1 + e) + (t === 0 ? c(T) * 12 : c(T) * (((1 + t) ** 12 - 1) / t)), l = s - o - c(T) * 12;
			r.push({
				period: i,
				periodLabel: `Y${i}`,
				principal: a(c(T) * 12, j, 0),
				interest: a(l, j, 0),
				balance: a(s, j, 0)
			}), n = s;
		}
		return r;
	}, [
		C,
		T,
		D,
		P,
		j
	]), H = {
		title: "Retirement Calculator",
		kicker: "Finance",
		description: "Project your nest egg from current savings plus monthly contributions, then apply the 4% withdrawal rule.",
		inputs: [
			{
				label: "Current Age",
				value: `${e} yrs`
			},
			{
				label: "Retire Age",
				value: `${n} yrs`
			},
			{
				label: "Current Savings",
				value: `${o(j)}${c(C).toLocaleString()}`
			},
			{
				label: "Monthly Contribution",
				value: `${o(j)}${c(T).toLocaleString()}`
			},
			{
				label: "Annual Return",
				value: `${D}% p.a.`
			},
			{
				label: "Withdrawal Rate",
				value: `${k}%`
			},
			{
				label: "Currency",
				value: j
			}
		],
		resultLabel: "Retirement Nest Egg",
		resultValue: a(F, j),
		resultSub: `${P} years of growth · ${a(z, j)}/mo income`,
		breakdown: [
			{
				label: "FV of Current Savings",
				value: a(I, j),
				sub: `From ${a(c(C), j)} today`
			},
			{
				label: "FV of Contributions",
				value: a(L, j),
				sub: `${a(c(T), j)}/mo for ${P} yrs`
			},
			{
				label: "Annual Withdrawal",
				value: a(R, j),
				highlight: !0
			},
			{
				label: "Monthly Withdrawal",
				value: a(z, j)
			},
			{
				label: "Years of Payout",
				value: isFinite(B) ? `${i(B, 1)} yrs` : "∞",
				sub: "Corpus ÷ annual withdrawal"
			}
		],
		schedule: V,
		scheduleTitle: "YEARLY GROWTH PROJECTION",
		currencySymbol: o(j),
		filename: `retirement-${e}-to-${n}`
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
						"Retirement",
						(0, x.jsx)(_, {
							onClick: N,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, x.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Project your nest egg from current savings plus monthly contributions, then apply the 4% withdrawal rule."
			}),
			(0, x.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, x.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, x.jsx)(m, {
							label: "Current Age",
							suffix: "yrs",
							value: e,
							onChange: t
						}), (0, x.jsx)(m, {
							label: "Retire Age",
							suffix: "yrs",
							value: n,
							onChange: S
						})]
					}),
					(0, x.jsx)(m, {
						label: "Current Savings",
						prefix: o(j),
						flag: s(j),
						value: C,
						onChange: w
					}),
					(0, x.jsx)(m, {
						label: "Monthly Contribution",
						prefix: o(j),
						flag: s(j),
						value: T,
						onChange: E
					}),
					(0, x.jsx)(m, {
						label: "Annual Return",
						suffix: "% p.a.",
						value: D,
						onChange: O
					}),
					(0, x.jsx)(m, {
						label: "Withdrawal Rate",
						suffix: "%",
						value: k,
						onChange: A
					}),
					(0, x.jsx)(h, {
						value: j,
						onChange: (e) => {
							g("select"), M(e);
						}
					})
				]
			}),
			(0, x.jsxs)("div", {
				className: "mt-5",
				children: [(0, x.jsx)(p, {
					label: "Nest Egg",
					value: a(F, j),
					sub: `${P} years of growth · ${a(z, j)}/mo income`
				}), (0, x.jsxs)("div", {
					className: "px-1",
					children: [
						(0, x.jsx)(d, {
							label: "FV of Current Savings",
							value: a(I, j),
							sub: `From ${a(c(C), j)} today`
						}),
						(0, x.jsx)(d, {
							label: "FV of Contributions",
							value: a(L, j),
							sub: `${a(c(T), j)}/mo for ${P} yrs`
						}),
						(0, x.jsx)(d, {
							label: "Annual Withdrawal",
							value: a(R, j),
							highlight: !0
						}),
						(0, x.jsx)(d, {
							label: "Monthly Withdrawal",
							value: a(z, j)
						}),
						(0, x.jsx)(d, {
							label: "Years of Payout",
							value: isFinite(B) ? `${i(B, 1)} yrs` : "∞",
							sub: "Corpus ÷ annual withdrawal"
						})
					]
				})]
			}),
			(0, x.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, x.jsx)(v, {
					pdf: H,
					csv: {
						title: "Retirement Calculator",
						inputs: H.inputs,
						breakdown: H.breakdown,
						schedule: H.schedule,
						filename: H.filename
					}
				})
			})
		]
	});
}
export { S as RetirementCalc };
