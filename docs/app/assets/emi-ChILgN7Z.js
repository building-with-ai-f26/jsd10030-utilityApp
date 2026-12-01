import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { _ as r, g as i, o as a, r as o, v as s } from "./calc-DSVK-0NG.js";
import { t as c } from "./preferred-currency-BU8HbZPm.js";
import { a as l, i as u, n as d, r as f, t as p } from "./primitives-DI4pWGX-.js";
import { t as m } from "./currency-select-Bn2qFe7S.js";
import { n as h, t as g } from "./reset-button-CpJ9VLeL.js";
import { t as _ } from "./export-buttons-CZMqHvJi.js";
import { j as v } from "./catalog-DT7u2GeG.js";
import { t as y } from "./calendar-clock-J7ks6rqc.js";
var b = v("calculator", [
	["rect", {
		width: "16",
		height: "20",
		x: "4",
		y: "2",
		rx: "2",
		key: "1nb95v"
	}],
	["line", {
		x1: "8",
		x2: "16",
		y1: "6",
		y2: "6",
		key: "x4nwl0"
	}],
	["line", {
		x1: "16",
		x2: "16",
		y1: "14",
		y2: "18",
		key: "wjye3r"
	}],
	["path", {
		d: "M16 10h.01",
		key: "1m94wz"
	}],
	["path", {
		d: "M12 10h.01",
		key: "1nrarc"
	}],
	["path", {
		d: "M8 10h.01",
		key: "19clt8"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M12 18h.01",
		key: "mhygvu"
	}],
	["path", {
		d: "M8 18h.01",
		key: "lrp35t"
	}]
]), x = e(t(), 1), S = n();
function C() {
	let [e, t] = x.useState("500000"), [n, v] = x.useState("9.5"), [C, w] = x.useState("5"), [T, E] = x.useState(() => c("USD")), D = () => {
		t("500000"), v("9.5"), w("5"), E(c("USD"));
	}, O = Math.max(1, Math.round(a(C) * 12)), { emi: k, totalInterest: A, totalPayment: j, schedule: M } = o(a(e), a(n), O), N = M.filter((e, t) => t % Math.max(1, Math.floor(M.length / 8)) === 0).slice(0, 8), P = {
		title: "EMI Calculator",
		kicker: "Loan",
		description: "Equated Monthly Installment schedule for any loan — mortgage, auto, or personal.",
		inputs: [
			{
				label: "Loan Amount",
				value: `${r(T)}${a(e).toLocaleString()}`
			},
			{
				label: "Interest Rate",
				value: `${n}% p.a.`
			},
			{
				label: "Tenure",
				value: `${C} years (${O} months)`
			},
			{
				label: "Currency",
				value: T
			}
		],
		resultLabel: "Monthly EMI",
		resultValue: s(k, T),
		resultSub: `For ${C} years (${O} months) at ${n}% p.a.`,
		breakdown: [
			{
				label: "Principal",
				value: s(a(e), T)
			},
			{
				label: "Total Interest",
				value: s(A, T),
				highlight: !0
			},
			{
				label: "Total Payment",
				value: s(j, T)
			},
			{
				label: "Interest % of Payment",
				value: `${(A / Math.max(j, 1) * 100).toFixed(1)}%`
			}
		],
		schedule: M.map((e) => ({
			period: e.month,
			periodLabel: `M${e.month}`,
			principal: s(e.principal, T, 0),
			interest: s(e.interest, T, 0),
			balance: s(e.balance, T, 0)
		})),
		scheduleTitle: "AMORTIZATION SCHEDULE (MONTHLY)",
		currencySymbol: r(T),
		filename: `emi-${C}yr-${n}pct`
	};
	return (0, S.jsxs)(d, {
		className: "palm-page-enter p-5",
		children: [
			(0, S.jsx)(l, {
				kicker: "Loan",
				children: (0, S.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, S.jsx)(b, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"EMI Calculator",
						(0, S.jsx)(g, {
							onClick: D,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, S.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Equated Monthly Installment for any loan — mortgage, auto, or personal."
			}),
			(0, S.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, S.jsx)(p, {
						label: "Loan Amount",
						prefix: r(T),
						flag: i(T),
						value: e,
						onChange: t
					}),
					(0, S.jsx)(p, {
						label: "Interest Rate",
						suffix: "% p.a.",
						value: n,
						onChange: v
					}),
					(0, S.jsx)(p, {
						label: "Tenure",
						suffix: "years",
						value: C,
						onChange: w
					}),
					(0, S.jsx)(m, {
						value: T,
						onChange: (e) => {
							h("select"), E(e);
						}
					})
				]
			}),
			(0, S.jsxs)("div", {
				className: "mt-5",
				children: [(0, S.jsx)(f, {
					label: "Monthly EMI",
					value: s(k, T),
					sub: `For ${C} years (${O} months) at ${n}% p.a.`
				}), (0, S.jsxs)("div", {
					className: "px-1",
					children: [
						(0, S.jsx)(u, {
							label: "Principal",
							value: s(a(e), T)
						}),
						(0, S.jsx)(u, {
							label: "Total Interest",
							value: s(A, T),
							highlight: !0
						}),
						(0, S.jsx)(u, {
							label: "Total Payment",
							value: s(j, T)
						}),
						(0, S.jsx)(u, {
							label: "Interest % of Payment",
							value: `${(A / Math.max(j, 1) * 100).toFixed(1)}%`
						})
					]
				})]
			}),
			N.length > 0 && (0, S.jsxs)("div", {
				className: "mt-5",
				children: [(0, S.jsxs)("div", {
					className: "flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide",
					children: [
						(0, S.jsx)(y, { className: "w-3.5 h-3.5" }),
						" Amortization Sample",
						(0, S.jsxs)("span", {
							className: "ml-auto text-[10px] font-normal normal-case tracking-normal text-muted-foreground/70",
							children: [
								"Full ",
								M.length,
								"-month schedule in PDF ↓"
							]
						})
					]
				}), (0, S.jsxs)("div", {
					className: "rounded-lg border border-border overflow-hidden",
					children: [(0, S.jsxs)("div", {
						className: "grid grid-cols-4 bg-muted/50 text-[10px] font-semibold uppercase tracking-wide px-2 py-1.5",
						children: [
							(0, S.jsx)("div", { children: "Month" }),
							(0, S.jsx)("div", {
								className: "text-right",
								children: "Principal"
							}),
							(0, S.jsx)("div", {
								className: "text-right",
								children: "Interest"
							}),
							(0, S.jsx)("div", {
								className: "text-right",
								children: "Balance"
							})
						]
					}), N.map((e) => (0, S.jsxs)("div", {
						className: "grid grid-cols-4 px-2 py-1.5 text-xs tabular-nums border-t border-border/50",
						children: [
							(0, S.jsx)("div", {
								className: "font-medium",
								children: e.month
							}),
							(0, S.jsx)("div", {
								className: "text-right",
								children: s(e.principal, T, 0)
							}),
							(0, S.jsx)("div", {
								className: "text-right text-[var(--palm-accent-2)]",
								children: s(e.interest, T, 0)
							}),
							(0, S.jsx)("div", {
								className: "text-right",
								children: s(e.balance, T, 0)
							})
						]
					}, e.month))]
				})]
			}),
			(0, S.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, S.jsx)(_, {
					pdf: P,
					csv: {
						title: "EMI Calculator",
						inputs: P.inputs,
						breakdown: P.breakdown,
						schedule: P.schedule,
						filename: P.filename
					}
				})
			})
		]
	});
}
export { C as EmiCalc };
