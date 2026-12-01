import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { _ as r, a as i, g as a, v as o } from "./calc-DSVK-0NG.js";
import { t as s } from "./preferred-currency-B3-nUSZc.js";
import { a as c, i as l, n as u, r as d, t as f } from "./primitives-Cu4slWPr.js";
import { t as p } from "./currency-select-DdpBPU4e.js";
import { t as m } from "./reset-button-CoFf9SFk.js";
import { l as h } from "./catalog-DNQ9JyP7.js";
// catalog/lib/break-even.js
function g(e) {
	if (typeof e != "number" && typeof e != "string") return null;
	let t = String(e).trim();
	if (t.length > 1024 || !Number.isFinite(Number(t))) return null;
	let n = /^\+?(\d*\.?\d+|\d+\.)(?:e([+-]?\d+))?$/i.exec(t);
	if (!n) return null;
	let [r, i = ""] = n[1].split("."), a = BigInt(r + i);
	return a === 0n ? {
		coefficient: a,
		exponent: 0
	} : Number(t) === 0 ? null : {
		coefficient: a,
		exponent: Number(n[2] || 0) - i.length
	};
}
function _(e, t, n) {
	let r = [
		e,
		t,
		n
	].map(g);
	if (r.some((e) => e === null)) return null;
	let i = Math.min(...r.map((e) => e.exponent)), [a, o, s] = r.map((e) => e.coefficient * 10n ** BigInt(e.exponent - i)), c = o - s, l = Number(`${c}e${i}`);
	if (a === 0n) return {
		units: 0,
		contribution: l,
		revenueAtBreakEven: 0
	};
	if (c <= 0n) return {
		units: null,
		contribution: l,
		revenueAtBreakEven: null
	};
	let u = (a + c - 1n) / c, d = Number(u), f = Number(`${u * o}e${i}`);
	return !Number.isSafeInteger(d) || !Number.isFinite(f) ? null : {
		units: d,
		contribution: l,
		revenueAtBreakEven: f
	};
}
// catalog/components/calculators/break-even.tsx
var v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("10000"), [n, g] = v.useState("25"), [b, x] = v.useState("10"), [S, C] = v.useState(() => s("USD")), w = () => {
		t("10000"), g("25"), x("10"), C(s("USD"));
	}, T = _(e, n, b);
	return (0, y.jsxs)(u, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(c, {
				kicker: "Business",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(h, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Break-even Units",
						(0, y.jsx)(m, {
							onClick: w,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Find the first whole number of units whose sales cover your fixed and variable costs."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(f, {
						label: "Fixed Costs",
						prefix: r(S),
						flag: a(S),
						value: e,
						onChange: t,
						hint: "Rent, salaries, etc."
					}),
					(0, y.jsx)(f, {
						label: "Price per Unit",
						prefix: r(S),
						flag: a(S),
						value: n,
						onChange: g
					}),
					(0, y.jsx)(f, {
						label: "Variable Cost per Unit",
						prefix: r(S),
						flag: a(S),
						value: b,
						onChange: x
					}),
					(0, y.jsx)(p, {
						value: S,
						onChange: C
					})
				]
			}),
			T ? (0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(d, {
					label: "Break-even Units",
					value: T.units === null ? "—" : i(T.units, 0),
					sub: T.revenueAtBreakEven === null ? "Sales cannot cover fixed costs at this price." : `Revenue at this volume ${o(T.revenueAtBreakEven, S)}`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(l, {
							label: "Fixed Costs",
							value: o(Number(e), S)
						}),
						(0, y.jsx)(l, {
							label: "Price per Unit",
							value: o(Number(n), S)
						}),
						(0, y.jsx)(l, {
							label: "Variable Cost / Unit",
							value: o(Number(b), S)
						}),
						(0, y.jsx)(l, {
							label: "Contribution / Unit",
							value: o(T.contribution, S),
							sub: "Price − variable cost",
							highlight: !0
						}),
						T.revenueAtBreakEven !== null && (0, y.jsx)(l, {
							label: "Revenue at Break-even",
							value: o(T.revenueAtBreakEven, S)
						})
					]
				})]
			}) : (0, y.jsx)("p", {
				role: "status",
				className: "mt-5 text-sm",
				children: "Enter a nonnegative amount in each field. Very large amounts or unit counts may exceed the calculator’s range."
			})
		]
	});
}
export { b as BreakEvenCalc };
