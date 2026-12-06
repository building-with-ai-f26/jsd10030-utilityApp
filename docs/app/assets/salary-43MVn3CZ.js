import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { E as i, P as a } from "./extra-BQd2TLMK.js";
import { a as o, g as s, h as c, m as l, o as u } from "./calc-DApcuf_b.js";
import { t as d } from "./preferred-currency-B3-nUSZc.js";
import { a as f, i as p, n as m, r as h, t as g } from "./primitives-zubUpOUD.js";
import { t as _ } from "./currency-select-DJD2MjQR.js";
import { t as v } from "./reset-button-k2Mt5cmZ.js";
import { k as y } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/salary.tsx
var b = e(n(), 1), x = r(), S = {
	US: {
		label: "United States (2024 single)",
		currency: "USD",
		stateRate: 4.5,
		ss: 6.2,
		md: 1.45,
		slabs: [
			{
				upTo: 11600,
				rate: 10
			},
			{
				upTo: 47150,
				rate: 12
			},
			{
				upTo: 100525,
				rate: 22
			},
			{
				upTo: 191950,
				rate: 24
			},
			{
				upTo: 243725,
				rate: 32
			},
			{
				upTo: 609350,
				rate: 35
			},
			{
				upTo: Infinity,
				rate: 37
			}
		]
	},
	India: {
		label: "India (FY 2024-25 new regime)",
		currency: "INR",
		stateRate: 0,
		ss: 0,
		md: 0,
		slabs: [
			{
				upTo: 3e5,
				rate: 0
			},
			{
				upTo: 7e5,
				rate: 5
			},
			{
				upTo: 1e6,
				rate: 10
			},
			{
				upTo: 12e5,
				rate: 15
			},
			{
				upTo: 15e5,
				rate: 20
			},
			{
				upTo: Infinity,
				rate: 30
			}
		]
	},
	UK: {
		label: "United Kingdom (2024-25)",
		currency: "GBP",
		stateRate: 0,
		ss: 8,
		md: 0,
		slabs: [
			{
				upTo: 12570,
				rate: 0
			},
			{
				upTo: 50270,
				rate: 20
			},
			{
				upTo: 125140,
				rate: 40
			},
			{
				upTo: Infinity,
				rate: 45
			}
		]
	},
	Generic: {
		label: "Generic 3-slab progressive",
		currency: "USD",
		stateRate: 5,
		ss: 0,
		md: 0,
		slabs: [
			{
				upTo: 1e4,
				rate: 10
			},
			{
				upTo: 5e4,
				rate: 20
			},
			{
				upTo: Infinity,
				rate: 30
			}
		]
	}
}, C = [
	{
		value: "monthly",
		label: "Monthly"
	},
	{
		value: "semimonthly",
		label: "Semi-monthly"
	},
	{
		value: "biweekly",
		label: "Bi-weekly"
	},
	{
		value: "weekly",
		label: "Weekly"
	}
], w = "calc-salary-preset", T = [
	"US",
	"India",
	"UK",
	"Generic"
];
function E() {
	let [e, n] = b.useState("75000"), [r, E] = b.useState("40"), [D, O] = b.useState("52"), [k, A] = b.useState("5"), [j, M] = b.useState("2"), [N, P] = b.useState(() => {
		if (typeof window > "u") return "US";
		try {
			let e = t.getItem(w);
			return e && T.includes(e) ? e : "US";
		} catch {
			return "US";
		}
	});
	b.useEffect(() => {
		try {
			t.setItem(w, N);
		} catch {}
	}, [N]);
	let [F, I] = b.useState("biweekly"), [L, R] = b.useState(() => d("USD")), [z, B] = b.useState(!1), V = () => {
		n("75000"), E("40"), O("52"), A("5"), M("2"), P("US"), I("biweekly"), R(d("USD")), B(!1);
	}, H = S[N], U = u(e), W = U * u(k) / 100, G = U * u(j) / 100, K = i({
		grossAnnual: U,
		hoursPerWeek: u(r),
		payFrequency: F,
		preTaxDeductions: W,
		postTaxDeductions: G,
		socialSecurityRate: H.ss,
		medicareRate: H.md,
		federalSlabs: H.slabs,
		stateRate: H.stateRate
	}), q = a(U, u(r)), J = Math.max(1, u(D)), Y = U / J, X = U / (J * Math.max(1, Math.min(7, (u(r), 5)))), Z = U / (J * Math.max(1, u(r))), Q = (e) => {
		P(e), z || R(S[e].currency);
	};
	return (0, x.jsxs)(m, {
		className: "palm-page-enter p-5",
		children: [
			(0, x.jsx)(f, {
				kicker: "Personal",
				children: (0, x.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, x.jsx)(y, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Salary / Paycheck",
						(0, x.jsx)(v, {
							onClick: V,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, x.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Full paycheck calculator — gross → pre-tax → payroll → income tax → post-tax → take-home, with gross conversions."
			}),
			(0, x.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, x.jsx)(g, {
						label: "Annual Gross Salary",
						prefix: c(L),
						flag: l(L),
						value: e,
						onChange: n
					}),
					(0, x.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, x.jsx)(g, {
							label: "Hours / Week",
							value: r,
							onChange: E
						}), (0, x.jsx)(g, {
							label: "Weeks / Year",
							value: D,
							onChange: O
						})]
					}),
					(0, x.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, x.jsx)(g, {
							label: "Pre-tax Deductions",
							suffix: "%",
							value: k,
							onChange: A
						}), (0, x.jsx)(g, {
							label: "Post-tax Deductions",
							suffix: "%",
							value: j,
							onChange: M
						})]
					}),
					(0, x.jsxs)("label", {
						className: "block",
						children: [(0, x.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Tax Preset"
						}), (0, x.jsx)("select", {
							value: N,
							onChange: (e) => Q(e.target.value),
							className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
							children: Object.keys(S).map((e) => (0, x.jsx)("option", {
								value: e,
								children: S[e].label
							}, e))
						})]
					}),
					(0, x.jsxs)("label", {
						className: "block",
						children: [(0, x.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Pay Frequency"
						}), (0, x.jsx)("div", {
							className: "grid grid-cols-4 gap-1",
							children: C.map((e) => (0, x.jsx)("button", {
								onClick: () => I(e.value),
								className: "palm-btn-ghost palm-pressable text-[11px] py-1.5 " + (F === e.value ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: e.label
							}, e.value))
						})]
					}),
					(0, x.jsx)(_, {
						value: L,
						onChange: (e) => {
							B(!0), R(e);
						}
					})
				]
			}),
			(0, x.jsxs)("div", {
				className: "mt-5",
				children: [(0, x.jsx)(h, {
					label: "Take-Home Pay",
					value: s(K.netAnnual, L),
					sub: `${s(K.netPerPay, L)} per ${F} · effective ${o(K.effectiveTaxRate, 2)}%`
				}), (0, x.jsxs)("div", {
					className: "px-1",
					children: [
						(0, x.jsx)(p, {
							label: "Gross Annual",
							value: s(K.grossAnnual, L)
						}),
						(0, x.jsx)(p, {
							label: "Pre-tax Deductions",
							value: s(K.preTaxDeductions, L)
						}),
						(0, x.jsx)(p, {
							label: "Social Security",
							value: s(K.socialSecurity, L)
						}),
						(0, x.jsx)(p, {
							label: "Medicare",
							value: s(K.medicare, L)
						}),
						(0, x.jsx)(p, {
							label: "Taxable Income",
							value: s(K.taxableIncome, L)
						}),
						(0, x.jsx)(p, {
							label: "Income Tax",
							value: s(K.federalTax, L)
						}),
						(0, x.jsx)(p, {
							label: `State Tax (${o(H.stateRate, 1)}%)`,
							value: s(K.stateTax, L)
						}),
						(0, x.jsx)(p, {
							label: "Post-tax Deductions",
							value: s(K.postTaxDeductions, L)
						}),
						(0, x.jsx)(p, {
							label: "Net Annual",
							value: s(K.netAnnual, L),
							highlight: !0
						}),
						(0, x.jsx)(p, {
							label: "Net per Pay",
							value: s(K.netPerPay, L),
							highlight: !0
						}),
						(0, x.jsx)(p, {
							label: "Marginal Rate",
							value: `${o(K.marginalRate, 1)}%`
						})
					]
				})]
			}),
			(0, x.jsxs)("div", {
				className: "mt-5",
				children: [(0, x.jsx)("div", {
					className: "text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide",
					children: "Gross Conversions"
				}), (0, x.jsxs)("div", {
					className: "px-1",
					children: [
						(0, x.jsx)(p, {
							label: "Monthly",
							value: s(q.monthly, L)
						}),
						(0, x.jsx)(p, {
							label: "Semi-monthly",
							value: s(q.semimonthly, L)
						}),
						(0, x.jsx)(p, {
							label: "Bi-weekly",
							value: s(q.biweekly, L)
						}),
						(0, x.jsx)(p, {
							label: "Weekly",
							value: s(Y, L),
							sub: `${J} weeks/yr`
						}),
						(0, x.jsx)(p, {
							label: "Daily",
							value: s(X, L),
							sub: `${u(r)} hrs/wk`
						}),
						(0, x.jsx)(p, {
							label: "Hourly",
							value: s(Z, L),
							highlight: !0
						})
					]
				})]
			})
		]
	});
}
export { E as SalaryCalc };
