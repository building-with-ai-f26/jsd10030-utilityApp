import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { n as r, t as i } from "./payoff-B_pVHLtS.js";
import { a, g as o, o as s } from "./calc-DApcuf_b.js";
import { a as c, i as l, n as u, r as d, t as f } from "./primitives-zubUpOUD.js";
import { t as p } from "./reset-button-k2Mt5cmZ.js";
import { t as m } from "./export-buttons-zUcgrQGL.js";
import { C as h, j as g, t as _ } from "./catalog-DuOJtshF.js";
var v = g("info", [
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
]), y = g("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]), b = e(t(), 1), x = n();
function S(e) {
	if (e === null) return `Not paid off within ${i / 12} years`;
	let t = Math.floor(e / 12), n = Math.round(e % 12);
	return t === 0 ? `${n} mo` : n === 0 ? `${t} yr` : `${t} yr ${n} mo`;
}
var C = [{
	balance: "5000",
	apr: "19",
	minPayment: "150"
}, {
	balance: "3000",
	apr: "24",
	minPayment: "90"
}];
function w() {
	let [e, t] = b.useState(C), [n, g] = b.useState("200"), [w, T] = b.useState(!1);
	function E() {
		e.length >= 10 || t([...e, {
			balance: "1000",
			apr: "18",
			minPayment: "30"
		}]);
	}
	function D(n) {
		e.length <= 1 || t(e.filter((e, t) => t !== n));
	}
	function O(n, r, i) {
		t(e.map((e, t) => t === n ? {
			...e,
			[r]: i
		} : e));
	}
	function k() {
		t(C), g("200"), T(!1);
	}
	let A = e.map((e, t) => ({
		name: `Card ${t + 1}`,
		balance: s(e.balance),
		apr: s(e.apr),
		minPayment: s(e.minPayment)
	})), { avalanche: j, snowball: M, recommended: N } = r(A, s(n)), P = M.totalInterest !== null && j.totalInterest !== null ? M.totalInterest - j.totalInterest : null, F = (e) => e === null ? "Unavailable" : o(e, "USD"), I = N === "avalanche" ? "Avalanche" : N === "snowball" ? "Snowball" : "Unavailable", L = N ? `${I} is recommended · ${S(N === "avalanche" ? j.monthsToPayoff : M.monthsToPayoff)} to debt-free` : `At least one strategy has debt remaining after ${i / 12} years. Increase the monthly payment to compare payoff totals.`, R = {
		title: "Credit Card Payoff",
		kicker: "Finance",
		description: "Compare avalanche (highest APR first) and snowball (lowest balance first) strategies.",
		inputs: A.map((e, t) => ({
			label: `Card ${t + 1} Balance`,
			value: o(e.balance, "USD")
		})).concat(A.map((e, t) => ({
			label: `Card ${t + 1} APR`,
			value: `${e.apr}%`
		}))).concat([{
			label: "Extra Payment",
			value: o(s(n), "USD")
		}]),
		resultLabel: "Avalanche Savings",
		resultValue: F(P),
		resultSub: L,
		breakdown: [
			{
				label: "Total Debt",
				value: o(A.reduce((e, t) => e + t.balance, 0), "USD")
			},
			{
				label: "Cards",
				value: `${e.length} card${e.length === 1 ? "" : "s"}`
			},
			{
				label: "Avalanche Months",
				value: S(j.monthsToPayoff)
			},
			{
				label: "Avalanche Interest",
				value: F(j.totalInterest)
			},
			{
				label: "Avalanche Total Paid",
				value: F(j.totalPaid)
			},
			{
				label: "Snowball Months",
				value: S(M.monthsToPayoff)
			},
			{
				label: "Snowball Interest",
				value: F(M.totalInterest)
			},
			{
				label: "Avalanche Interest Saved",
				value: F(P),
				highlight: !0,
				sub: P !== null && M.totalInterest !== null && M.totalInterest > 0 ? `${a(P / M.totalInterest * 100, 1)}% less than snowball` : void 0
			},
			{
				label: "Recommended Strategy",
				value: I,
				highlight: !0
			}
		],
		schedule: [],
		scheduleTitle: "",
		currencySymbol: "$",
		filename: `cc-payoff-${e.length}cards`
	};
	return (0, x.jsxs)(u, {
		className: "palm-page-enter p-5",
		children: [
			(0, x.jsx)(c, {
				kicker: "Finance",
				children: (0, x.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, x.jsx)(h, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Credit Card Payoff",
						(0, x.jsx)("button", {
							onClick: () => T((e) => !e),
							"aria-label": "Avalanche vs snowball explanation",
							title: "Avalanche vs snowball",
							className: "palm-btn-ghost palm-pressable h-7 w-7 flex items-center justify-center text-muted-foreground hover:text-foreground",
							children: (0, x.jsx)(v, { className: "w-4 h-4" })
						}),
						(0, x.jsx)(p, {
							onClick: k,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, x.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Compare avalanche (highest APR first) and snowball (lowest balance first) strategies. Add or remove cards as needed."
			}),
			w && (0, x.jsxs)("div", {
				className: "mb-4 rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground space-y-1.5",
				children: [
					(0, x.jsxs)("div", { children: [(0, x.jsx)("span", {
						className: "font-semibold text-foreground",
						children: "Avalanche:"
					}), " pay extra on the card with the highest APR — mathematically the lowest total interest."] }),
					(0, x.jsxs)("div", { children: [(0, x.jsx)("span", {
						className: "font-semibold text-foreground",
						children: "Snowball:"
					}), " pay extra on the card with the smallest balance — fast wins that build momentum."] }),
					(0, x.jsxs)("div", { children: [(0, x.jsx)("span", {
						className: "font-semibold text-foreground",
						children: "Recommendation:"
					}), " avalanche usually saves the most money; snowball may keep you motivated."] })
				]
			}),
			(0, x.jsxs)("div", {
				className: "space-y-3",
				children: [
					e.map((t, n) => (0, x.jsxs)("div", {
						className: "rounded-lg border border-border/60 p-3 relative",
						children: [(0, x.jsxs)("div", {
							className: "flex items-center justify-between mb-2",
							children: [(0, x.jsxs)("div", {
								className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
								children: ["Card ", n + 1]
							}), e.length > 1 && (0, x.jsx)("button", {
								onClick: () => D(n),
								"aria-label": `Remove card ${n + 1}`,
								className: "text-muted-foreground hover:text-destructive p-1 -mr-1",
								children: (0, x.jsx)(_, { className: "w-3.5 h-3.5" })
							})]
						}), (0, x.jsxs)("div", {
							className: "space-y-2",
							children: [(0, x.jsx)(f, {
								label: "Balance",
								prefix: "$",
								value: t.balance,
								onChange: (e) => O(n, "balance", e)
							}), (0, x.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [(0, x.jsx)(f, {
									label: "APR",
									suffix: "%",
									value: t.apr,
									onChange: (e) => O(n, "apr", e)
								}), (0, x.jsx)(f, {
									label: "Min Payment",
									prefix: "$",
									value: t.minPayment,
									onChange: (e) => O(n, "minPayment", e)
								})]
							})]
						})]
					}, n)),
					e.length < 10 && (0, x.jsxs)("button", {
						onClick: E,
						className: "palm-btn-ghost palm-pressable w-full text-sm py-2.5 flex items-center justify-center gap-2",
						children: [
							(0, x.jsx)(y, { className: "w-4 h-4" }),
							"Add Card (",
							e.length,
							"/10)"
						]
					}),
					(0, x.jsx)(f, {
						label: "Extra Monthly Payment",
						prefix: "$",
						value: n,
						onChange: g
					})
				]
			}),
			(0, x.jsxs)("div", {
				className: "mt-5",
				children: [(0, x.jsx)(d, {
					label: R.resultLabel,
					value: R.resultValue,
					sub: R.resultSub
				}), (0, x.jsx)("div", {
					className: "px-1",
					children: R.breakdown.map((e) => (0, x.jsx)(l, { ...e }, e.label))
				})]
			}),
			(0, x.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, x.jsx)(m, {
					pdf: R,
					csv: {
						title: "Credit Card Payoff",
						inputs: R.inputs,
						breakdown: R.breakdown,
						schedule: [],
						filename: R.filename
					}
				})
			})
		]
	});
}
export { w as CreditCardPayoffCalc };
