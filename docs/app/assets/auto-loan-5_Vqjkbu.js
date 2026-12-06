import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { a as r } from "./extra-BQd2TLMK.js";
import { a as i, g as a, h as o, m as s, o as c, r as l } from "./calc-DApcuf_b.js";
import { t as u } from "./preferred-currency-B3-nUSZc.js";
import { a as d, i as f, n as p, r as m, t as h } from "./primitives-zubUpOUD.js";
import { t as g } from "./currency-select-DJD2MjQR.js";
import { n as _, t as v } from "./reset-button-k2Mt5cmZ.js";
import { t as y } from "./export-buttons-zUcgrQGL.js";
import { j as b } from "./catalog-DuOJtshF.js";
var x = b("car", [
	["path", {
		d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
		key: "5owen"
	}],
	["circle", {
		cx: "7",
		cy: "17",
		r: "2",
		key: "u2ysq9"
	}],
	["path", {
		d: "M9 17h6",
		key: "r8uit2"
	}],
	["circle", {
		cx: "17",
		cy: "17",
		r: "2",
		key: "axvx0g"
	}]
]), S = e(t(), 1), C = n(), w = [
	24,
	36,
	48,
	60,
	72,
	84
];
function T() {
	let [e, t] = S.useState("35000"), [n, b] = S.useState("5000"), [T, E] = S.useState("8000"), [D, O] = S.useState("6"), [k, A] = S.useState("60"), [j, M] = S.useState(() => u("USD")), N = () => {
		t("35000"), b("5000"), E("8000"), O("6"), A("60"), M(u("USD"));
	}, { principal: P, monthly: F, totalPaid: I, totalInterest: L } = r(c(e), c(n), c(T), c(D), c(k)), { schedule: R } = l(P, c(D), Math.max(1, Math.round(c(k)))), z = {
		title: "Auto Loan Calculator",
		kicker: "Finance",
		description: "Car loan monthly payment — subtracts down payment and trade-in from the sticker price.",
		inputs: [
			{
				label: "Vehicle Price",
				value: `${o(j)}${c(e).toLocaleString()}`
			},
			{
				label: "Down Payment",
				value: `${o(j)}${c(n).toLocaleString()}`
			},
			{
				label: "Trade-In",
				value: `${o(j)}${c(T).toLocaleString()}`
			},
			{
				label: "Interest Rate",
				value: `${D}% p.a.`
			},
			{
				label: "Term",
				value: `${k} months`
			},
			{
				label: "Currency",
				value: j
			}
		],
		resultLabel: "Monthly Payment",
		resultValue: a(F, j),
		resultSub: `${i(c(k), 0)} months at ${D}% p.a.`,
		breakdown: [
			{
				label: "Loan Principal",
				value: a(P, j)
			},
			{
				label: "Total Interest",
				value: a(L, j),
				highlight: !0
			},
			{
				label: "Total Paid",
				value: a(I, j)
			},
			{
				label: "Cost per $1000",
				value: a(F / Math.max(P, 1) * 1e3, j)
			}
		],
		schedule: R.map((e) => ({
			period: e.month,
			periodLabel: `M${e.month}`,
			principal: a(e.principal, j, 0),
			interest: a(e.interest, j, 0),
			balance: a(e.balance, j, 0)
		})),
		scheduleTitle: "AMORTIZATION SCHEDULE (MONTHLY)",
		currencySymbol: o(j),
		filename: `auto-loan-${k}mo-${D}pct`
	};
	return (0, C.jsxs)(p, {
		className: "palm-page-enter p-5",
		children: [
			(0, C.jsx)(d, {
				kicker: "Finance",
				children: (0, C.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, C.jsx)(x, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Auto Loan",
						(0, C.jsx)(v, {
							onClick: N,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, C.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Car loan monthly payment — subtracts down payment and trade-in from the sticker price."
			}),
			(0, C.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, C.jsx)(h, {
						label: "Vehicle Price",
						prefix: o(j),
						flag: s(j),
						value: e,
						onChange: t
					}),
					(0, C.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, C.jsx)(h, {
							label: "Down Payment",
							prefix: o(j),
							flag: s(j),
							value: n,
							onChange: b
						}), (0, C.jsx)(h, {
							label: "Trade-In",
							prefix: o(j),
							flag: s(j),
							value: T,
							onChange: E
						})]
					}),
					(0, C.jsx)(h, {
						label: "Interest Rate",
						suffix: "% p.a.",
						value: D,
						onChange: O
					}),
					(0, C.jsxs)("label", {
						className: "block",
						children: [(0, C.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Term (months)"
						}), (0, C.jsx)("div", {
							className: "grid grid-cols-6 gap-1",
							children: w.map((e) => (0, C.jsx)("button", {
								onClick: () => {
									_("select"), A(String(e));
								},
								className: "palm-btn-ghost palm-pressable text-xs py-1.5 px-1 text-center " + (c(k) === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: e
							}, e))
						})]
					}),
					(0, C.jsx)(h, {
						label: "Custom Term",
						suffix: "months",
						value: k,
						onChange: A
					}),
					(0, C.jsx)(g, {
						value: j,
						onChange: (e) => {
							_("select"), M(e);
						}
					})
				]
			}),
			(0, C.jsxs)("div", {
				className: "mt-5",
				children: [(0, C.jsx)(m, {
					label: "Monthly Payment",
					value: a(F, j),
					sub: `${i(c(k), 0)} months at ${D}% p.a.`
				}), (0, C.jsxs)("div", {
					className: "px-1",
					children: [
						(0, C.jsx)(f, {
							label: "Loan Principal",
							value: a(P, j)
						}),
						(0, C.jsx)(f, {
							label: "Total Interest",
							value: a(L, j),
							highlight: !0
						}),
						(0, C.jsx)(f, {
							label: "Total Paid",
							value: a(I, j)
						}),
						(0, C.jsx)(f, {
							label: "Cost per $1000",
							value: a(F / Math.max(P, 1) * 1e3, j)
						})
					]
				})]
			}),
			(0, C.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, C.jsx)(y, {
					pdf: z,
					csv: {
						title: "Auto Loan Calculator",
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
export { T as AutoLoanCalc };
