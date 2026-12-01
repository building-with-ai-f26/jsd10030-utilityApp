import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { H as r, _ as i, g as a, h as o, v as s } from "./extra-J_5CuJn_.js";
import { a as c, o as l } from "./calc-DSVK-0NG.js";
import "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-Cu4slWPr.js";
import { t as h } from "./reset-button-CoFf9SFk.js";
import { x as g } from "./catalog-DNQ9JyP7.js";
// catalog/components/calculators/fraction.tsx
var _ = e(t(), 1), v = n(), y = [
	{
		id: "add",
		label: "Add",
		symbol: "+"
	},
	{
		id: "sub",
		label: "Subtract",
		symbol: "−"
	},
	{
		id: "mul",
		label: "Multiply",
		symbol: "×"
	},
	{
		id: "div",
		label: "Divide",
		symbol: "÷"
	}
];
function b(e) {
	return e.denominator === 0 ? NaN : e.numerator / e.denominator;
}
function x(e) {
	let t = r(e);
	return t.denominator === 0 ? "NaN" : t.denominator === 1 ? `${t.numerator}` : `${t.numerator}/${t.denominator}`;
}
function S() {
	let [e, t] = _.useState("3"), [n, S] = _.useState("4"), [C, w] = _.useState("2"), [T, E] = _.useState("3"), [D, O] = _.useState("add"), k = () => {
		t("3"), S("4"), w("2"), E("3"), O("add");
	}, A = {
		numerator: l(e),
		denominator: l(n)
	}, j = {
		numerator: l(C),
		denominator: l(T)
	}, M = D === "add" ? o(A, j) : D === "sub" ? s(A, j) : D === "mul" ? i(A, j) : a(A, j), N = r(M), P = b(N), F = A.denominator !== 0 && j.denominator !== 0 && (D !== "div" || j.numerator !== 0), I = y.find((e) => e.id === D)?.symbol ?? "+";
	return (0, v.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, v.jsx)(u, {
				kicker: "Convert",
				children: (0, v.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, v.jsx)(g, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Fraction Calculator",
						(0, v.jsx)(h, {
							onClick: k,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, v.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Add, subtract, multiply, or divide two fractions. Results are simplified to lowest terms."
			}),
			(0, v.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, v.jsxs)("div", { children: [(0, v.jsx)("div", {
						className: "text-sm font-medium mb-1.5",
						children: "Fraction A"
					}), (0, v.jsxs)("div", {
						className: "flex gap-2 items-center",
						children: [
							(0, v.jsx)(m, {
								label: "",
								value: e,
								onChange: t
							}),
							(0, v.jsx)("span", {
								className: "text-lg text-muted-foreground",
								children: "/"
							}),
							(0, v.jsx)(m, {
								label: "",
								value: n,
								onChange: S
							})
						]
					})] }),
					(0, v.jsxs)("div", { children: [(0, v.jsx)("div", {
						className: "text-sm font-medium mb-1.5",
						children: "Operation"
					}), (0, v.jsx)("div", {
						className: "grid grid-cols-4 gap-1",
						children: y.map((e) => (0, v.jsx)("button", {
							onClick: () => O(e.id),
							className: "palm-btn-ghost palm-pressable text-sm py-1.5 font-semibold " + (D === e.id ? "ring-2 ring-[var(--palm-accent)]" : ""),
							title: e.label,
							children: e.symbol
						}, e.id))
					})] }),
					(0, v.jsxs)("div", { children: [(0, v.jsx)("div", {
						className: "text-sm font-medium mb-1.5",
						children: "Fraction B"
					}), (0, v.jsxs)("div", {
						className: "flex gap-2 items-center",
						children: [
							(0, v.jsx)(m, {
								label: "",
								value: C,
								onChange: w
							}),
							(0, v.jsx)("span", {
								className: "text-lg text-muted-foreground",
								children: "/"
							}),
							(0, v.jsx)(m, {
								label: "",
								value: T,
								onChange: E
							})
						]
					})] })
				]
			}),
			(0, v.jsxs)("div", {
				className: "mt-5",
				children: [(0, v.jsx)(p, {
					label: "Result",
					value: F ? x(N) : "Undefined",
					sub: F ? `≈ ${c(P, 5)}` : "Cannot divide by zero"
				}), (0, v.jsxs)("div", {
					className: "px-1",
					children: [
						(0, v.jsx)(d, {
							label: "Fraction A",
							value: x(A),
							sub: `≈ ${c(b(A), 5)}`
						}),
						(0, v.jsx)(d, {
							label: "Operation",
							value: I
						}),
						(0, v.jsx)(d, {
							label: "Fraction B",
							value: x(j),
							sub: `≈ ${c(b(j), 5)}`
						}),
						(0, v.jsx)(d, {
							label: "Simplified Result",
							value: F ? x(N) : "Undefined",
							highlight: !0
						}),
						(0, v.jsx)(d, {
							label: "As Decimal",
							value: F ? c(P, 5) : "NaN",
							highlight: !0
						})
					]
				})]
			})
		]
	});
}
export { S as FractionCalc };
