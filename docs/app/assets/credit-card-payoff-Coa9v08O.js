import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { m as r } from "./extra-KjkawUoU.js";
import { a as i, s as a, y as o } from "./calc-CKJc2HP8.js";
import { a as s, i as c, n as l, r as u, t as d } from "./primitives-DSvfKVO0.js";
import { t as f } from "./reset-button-B03I8PpX.js";
import { t as p } from "./export-buttons-DGeWIen4.js";
import { C as m, j as h, t as g } from "./catalog-BXe2qTK9.js";
var _ = h("info", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 16v-4",
		key: "1dtifu"
	}],
	["path", {
		d: "M12 8h.01",
		key: "e9boi3"
	}]
]), v = h("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]), y = e(t(), 1), b = n();
function x(e) {
	if (!isFinite(e)) return "Never";
	let t = Math.floor(e / 12), n = Math.round(e % 12);
	return t === 0 ? `${n} mo` : n === 0 ? `${t} yr` : `${t} yr ${n} mo`;
}
var S = [{
	balance: "5000",
	apr: "19",
	minPayment: "150"
}, {
	balance: "3000",
	apr: "24",
	minPayment: "90"
}];
function C() {
	let [e, t] = y.useState(S), [n, h] = y.useState("200"), [C, w] = y.useState(!1);
	function T() {
		e.length >= 10 || t([...e, {
			balance: "1000",
			apr: "18",
			minPayment: "30"
		}]);
	}
	function E(n) {
		e.length <= 1 || t(e.filter((e, t) => t !== n));
	}
	function D(n, r, i) {
		t(e.map((e, t) => t === n ? {
			...e,
			[r]: i
		} : e));
	}
	function O() {
		t(S), h("200"), w(!1);
	}
	let k = e.map((e, t) => ({
		name: `Card ${t + 1}`,
		balance: a(e.balance),
		apr: a(e.apr),
		minPayment: a(e.minPayment)
	})), { avalanche: A, snowball: j, recommended: M } = r(k, a(n)), N = j.totalInterest - A.totalInterest, P = {
		title: "Credit Card Payoff",
		kicker: "Finance",
		description: "Compare avalanche (highest APR first) and snowball (lowest balance first) strategies.",
		inputs: k.map((e, t) => ({
			label: `Card ${t + 1} Balance`,
			value: o(e.balance, "USD")
		})).concat(k.map((e, t) => ({
			label: `Card ${t + 1} APR`,
			value: `${e.apr}%`
		}))).concat([{
			label: "Extra Payment",
			value: o(a(n), "USD")
		}]),
		resultLabel: "Avalanche Savings",
		resultValue: o(N, "USD"),
		resultSub: `${M === "avalanche" ? "Avalanche" : "Snowball"} is recommended · ${x(A.monthsToPayoff)} to debt-free`,
		breakdown: [
			{
				label: "Total Debt",
				value: o(k.reduce((e, t) => e + t.balance, 0), "USD")
			},
			{
				label: "Cards",
				value: `${e.length} card${e.length === 1 ? "" : "s"}`
			},
			{
				label: "Avalanche Months",
				value: x(A.monthsToPayoff)
			},
			{
				label: "Avalanche Interest",
				value: o(A.totalInterest, "USD")
			},
			{
				label: "Avalanche Total Paid",
				value: o(A.totalPaid, "USD")
			},
			{
				label: "Snowball Months",
				value: x(j.monthsToPayoff)
			},
			{
				label: "Snowball Interest",
				value: o(j.totalInterest, "USD")
			},
			{
				label: "Avalanche Interest Saved",
				value: o(N, "USD"),
				highlight: !0,
				sub: j.totalInterest > 0 ? `${i(N / Math.max(j.totalInterest, 1) * 100, 1)}% less than snowball` : void 0
			},
			{
				label: "Recommended Strategy",
				value: M === "avalanche" ? "Avalanche" : "Snowball",
				highlight: !0
			}
		],
		schedule: [],
		scheduleTitle: "",
		currencySymbol: "$",
		filename: `cc-payoff-${e.length}cards`
	};
	return (0, b.jsxs)(l, {
		className: "palm-page-enter p-5",
		children: [
			(0, b.jsx)(s, {
				kicker: "Finance",
				children: (0, b.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, b.jsx)(m, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Credit Card Payoff",
						(0, b.jsx)("button", {
							onClick: () => w((e) => !e),
							"aria-label": "Avalanche vs snowball explanation",
							title: "Avalanche vs snowball",
							className: "palm-btn-ghost palm-pressable h-7 w-7 flex items-center justify-center text-muted-foreground hover:text-foreground",
							children: (0, b.jsx)(_, { className: "w-4 h-4" })
						}),
						(0, b.jsx)(f, {
							onClick: O,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, b.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Compare avalanche (highest APR first) and snowball (lowest balance first) strategies. Add or remove cards as needed."
			}),
			C && (0, b.jsxs)("div", {
				className: "mb-4 rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground space-y-1.5",
				children: [
					(0, b.jsxs)("div", { children: [(0, b.jsx)("span", {
						className: "font-semibold text-foreground",
						children: "Avalanche:"
					}), " pay extra on the card with the highest APR — mathematically the lowest total interest."] }),
					(0, b.jsxs)("div", { children: [(0, b.jsx)("span", {
						className: "font-semibold text-foreground",
						children: "Snowball:"
					}), " pay extra on the card with the smallest balance — fast wins that build momentum."] }),
					(0, b.jsxs)("div", { children: [(0, b.jsx)("span", {
						className: "font-semibold text-foreground",
						children: "Recommendation:"
					}), " avalanche usually saves the most money; snowball may keep you motivated."] })
				]
			}),
			(0, b.jsxs)("div", {
				className: "space-y-3",
				children: [
					e.map((t, n) => (0, b.jsxs)("div", {
						className: "rounded-lg border border-border/60 p-3 relative",
						children: [(0, b.jsxs)("div", {
							className: "flex items-center justify-between mb-2",
							children: [(0, b.jsxs)("div", {
								className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
								children: ["Card ", n + 1]
							}), e.length > 1 && (0, b.jsx)("button", {
								onClick: () => E(n),
								"aria-label": `Remove card ${n + 1}`,
								className: "text-muted-foreground hover:text-destructive p-1 -mr-1",
								children: (0, b.jsx)(g, { className: "w-3.5 h-3.5" })
							})]
						}), (0, b.jsxs)("div", {
							className: "space-y-2",
							children: [(0, b.jsx)(d, {
								label: "Balance",
								prefix: "$",
								value: t.balance,
								onChange: (e) => D(n, "balance", e)
							}), (0, b.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [(0, b.jsx)(d, {
									label: "APR",
									suffix: "%",
									value: t.apr,
									onChange: (e) => D(n, "apr", e)
								}), (0, b.jsx)(d, {
									label: "Min Payment",
									prefix: "$",
									value: t.minPayment,
									onChange: (e) => D(n, "minPayment", e)
								})]
							})]
						})]
					}, n)),
					e.length < 10 && (0, b.jsxs)("button", {
						onClick: T,
						className: "palm-btn-ghost palm-pressable w-full text-sm py-2.5 flex items-center justify-center gap-2",
						children: [
							(0, b.jsx)(v, { className: "w-4 h-4" }),
							"Add Card (",
							e.length,
							"/10)"
						]
					}),
					(0, b.jsx)(d, {
						label: "Extra Monthly Payment",
						prefix: "$",
						value: n,
						onChange: h
					})
				]
			}),
			(0, b.jsxs)("div", {
				className: "mt-5",
				children: [(0, b.jsx)(u, {
					label: "Avalanche Savings",
					value: o(N, "USD"),
					sub: `${M === "avalanche" ? "Avalanche" : "Snowball"} is recommended · ${x(A.monthsToPayoff)} to debt-free`
				}), (0, b.jsxs)("div", {
					className: "px-1",
					children: [
						(0, b.jsx)(c, {
							label: "Total Debt",
							value: o(k.reduce((e, t) => e + t.balance, 0), "USD")
						}),
						(0, b.jsx)(c, {
							label: "Cards",
							value: `${e.length} card${e.length === 1 ? "" : "s"}`
						}),
						(0, b.jsx)(c, {
							label: "Avalanche Months",
							value: x(A.monthsToPayoff)
						}),
						(0, b.jsx)(c, {
							label: "Avalanche Interest",
							value: o(A.totalInterest, "USD")
						}),
						(0, b.jsx)(c, {
							label: "Avalanche Total Paid",
							value: o(A.totalPaid, "USD")
						}),
						(0, b.jsx)(c, {
							label: "Snowball Months",
							value: x(j.monthsToPayoff)
						}),
						(0, b.jsx)(c, {
							label: "Snowball Interest",
							value: o(j.totalInterest, "USD")
						}),
						(0, b.jsx)(c, {
							label: "Avalanche Interest Saved",
							value: o(N, "USD"),
							highlight: !0,
							sub: j.totalInterest > 0 ? `${i(N / Math.max(j.totalInterest, 1) * 100, 1)}% less than snowball` : void 0
						}),
						(0, b.jsx)(c, {
							label: "Recommended Strategy",
							value: M === "avalanche" ? "Avalanche" : "Snowball",
							highlight: !0
						})
					]
				})]
			}),
			(0, b.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, b.jsx)(p, {
					pdf: P,
					csv: {
						title: "Credit Card Payoff",
						inputs: P.inputs,
						breakdown: P.breakdown,
						schedule: [],
						filename: P.filename
					}
				})
			})
		]
	});
}
export { C as CreditCardPayoffCalc };
