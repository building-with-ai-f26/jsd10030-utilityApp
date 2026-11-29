import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { _ as r, o as i, s as a, v as o, y as s } from "./calc-CKJc2HP8.js";
import { t as c } from "./preferred-currency-B3-nUSZc.js";
import { a as l, i as u, n as d, r as f, t as p } from "./primitives-DSvfKVO0.js";
import { t as m } from "./currency-select-DaEwcXVl.js";
import { t as h } from "./reset-button-B03I8PpX.js";
import { j as g } from "./catalog-BXe2qTK9.js";
var _ = g("badge-check", [["path", {
	d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
	key: "3c2336"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]), v = e(t(), 1), y = n();
function b() {
	let [e, t] = v.useState("8000"), [n, g] = v.useState("1500"), [b, x] = v.useState("9"), [S, C] = v.useState("20"), [w, T] = v.useState("50"), [E, D] = v.useState(() => c("USD")), O = () => {
		t("8000"), g("1500"), x("9"), C("20"), T("50"), D(c("USD"));
	}, k = Math.max(1, Math.round(a(S) * 12)), { availableMonthly: A, maxEmi: j, maxPrincipal: M, totalInterest: N, totalPayment: P } = i(a(e), a(n), a(b), k, a(w) / 100);
	return (0, y.jsxs)(d, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(l, {
				kicker: "Borrowing",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(_, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Loan Eligibility",
						(0, y.jsx)(h, {
							onClick: O,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Estimate the maximum loan you can borrow using the FOIR method — assumes a safe EMI-to-income ratio."
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(p, {
						label: "Monthly Income",
						prefix: o(E),
						flag: r(E),
						value: e,
						onChange: t
					}),
					(0, y.jsx)(p, {
						label: "Monthly Obligations",
						prefix: o(E),
						flag: r(E),
						value: n,
						onChange: g,
						hint: "Other EMIs / rent"
					}),
					(0, y.jsx)(p, {
						label: "Interest Rate",
						suffix: "% p.a.",
						value: b,
						onChange: x
					}),
					(0, y.jsx)(p, {
						label: "Tenure",
						suffix: "years",
						value: S,
						onChange: C
					}),
					(0, y.jsx)(p, {
						label: "FOIR Cap",
						suffix: "%",
						value: w,
						onChange: T,
						hint: "Max EMI / net income"
					}),
					(0, y.jsx)(m, {
						value: E,
						onChange: D
					})
				]
			}),
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(f, {
					label: "Maximum Loan Eligible",
					value: s(M, E),
					sub: `At ${b}% for ${S} years · FOIR ${w}%`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(u, {
							label: "Net Monthly Income",
							value: s(a(e), E)
						}),
						(0, y.jsx)(u, {
							label: "Available for EMI",
							value: s(A, E)
						}),
						(0, y.jsx)(u, {
							label: "Max EMI Affordable",
							value: s(j, E),
							highlight: !0
						}),
						(0, y.jsx)(u, {
							label: "Total Payment",
							value: s(P, E)
						}),
						(0, y.jsx)(u, {
							label: "Total Interest",
							value: s(N, E)
						})
					]
				})]
			})
		]
	});
}
export { b as LoanEligibilityCalc };
