import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { J as i, L as a } from "./extra-KjkawUoU.js";
import { _ as o, a as s, s as c, v as l, y as u } from "./calc-CKJc2HP8.js";
import { t as d } from "./preferred-currency-B3-nUSZc.js";
import { a as f, i as p, n as m, r as h, t as g } from "./primitives-DSvfKVO0.js";
import { t as _ } from "./currency-select-DaEwcXVl.js";
import { t as v } from "./reset-button-B03I8PpX.js";
import { k as y } from "./catalog-BXe2qTK9.js";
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
	}, H = S[N], U = c(e), W = U * c(k) / 100, G = U * c(j) / 100, K = a({
		grossAnnual: U,
		hoursPerWeek: c(r),
		payFrequency: F,
		preTaxDeductions: W,
		postTaxDeductions: G,
		socialSecurityRate: H.ss,
		medicareRate: H.md,
		federalSlabs: H.slabs,
		stateRate: H.stateRate
	}), q = i(U, c(r)), J = Math.max(1, c(D)), Y = U / J, X = U / (J * Math.max(1, Math.min(7, (c(r), 5)))), Z = U / (J * Math.max(1, c(r))), Q = (e) => {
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
						prefix: l(L),
						flag: o(L),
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
					value: u(K.netAnnual, L),
					sub: `${u(K.netPerPay, L)} per ${F} · effective ${s(K.effectiveTaxRate, 2)}%`
				}), (0, x.jsxs)("div", {
					className: "px-1",
					children: [
						(0, x.jsx)(p, {
							label: "Gross Annual",
							value: u(K.grossAnnual, L)
						}),
						(0, x.jsx)(p, {
							label: "Pre-tax Deductions",
							value: u(K.preTaxDeductions, L)
						}),
						(0, x.jsx)(p, {
							label: "Social Security",
							value: u(K.socialSecurity, L)
						}),
						(0, x.jsx)(p, {
							label: "Medicare",
							value: u(K.medicare, L)
						}),
						(0, x.jsx)(p, {
							label: "Taxable Income",
							value: u(K.taxableIncome, L)
						}),
						(0, x.jsx)(p, {
							label: "Income Tax",
							value: u(K.federalTax, L)
						}),
						(0, x.jsx)(p, {
							label: `State Tax (${s(H.stateRate, 1)}%)`,
							value: u(K.stateTax, L)
						}),
						(0, x.jsx)(p, {
							label: "Post-tax Deductions",
							value: u(K.postTaxDeductions, L)
						}),
						(0, x.jsx)(p, {
							label: "Net Annual",
							value: u(K.netAnnual, L),
							highlight: !0
						}),
						(0, x.jsx)(p, {
							label: "Net per Pay",
							value: u(K.netPerPay, L),
							highlight: !0
						}),
						(0, x.jsx)(p, {
							label: "Marginal Rate",
							value: `${s(K.marginalRate, 1)}%`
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
							value: u(q.monthly, L)
						}),
						(0, x.jsx)(p, {
							label: "Semi-monthly",
							value: u(q.semimonthly, L)
						}),
						(0, x.jsx)(p, {
							label: "Bi-weekly",
							value: u(q.biweekly, L)
						}),
						(0, x.jsx)(p, {
							label: "Weekly",
							value: u(Y, L),
							sub: `${J} weeks/yr`
						}),
						(0, x.jsx)(p, {
							label: "Daily",
							value: u(X, L),
							sub: `${c(r)} hrs/wk`
						}),
						(0, x.jsx)(p, {
							label: "Hourly",
							value: u(Z, L),
							highlight: !0
						})
					]
				})]
			})
		]
	});
}
export { E as SalaryCalc };
