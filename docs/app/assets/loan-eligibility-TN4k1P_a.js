import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { g as r, h as i, m as a } from "./calc-DApcuf_b.js";
import { t as o } from "./preferred-currency-B3-nUSZc.js";
import { a as s, i as c, n as l, r as u, t as d } from "./primitives-zubUpOUD.js";
import { t as f } from "./currency-select-DJD2MjQR.js";
import { t as p } from "./reset-button-k2Mt5cmZ.js";
import { j as m } from "./catalog-DuOJtshF.js";
var h = m("badge-check", [["path", {
	d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
	key: "3c2336"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
// catalog/lib/loan-eligibility.js
function g(e, t, n, r, i = .5) {
	if (![
		e,
		t,
		n,
		i
	].every((e) => Number.isFinite(e) && e >= 0) || i > 1 || !Number.isSafeInteger(r) || r < 1) return null;
	let a = e * i, o = Math.max(0, a - t), s = n / 1200, c = o * r;
	if (!Number.isFinite(c)) return null;
	let l = s === 0 ? r : -Math.expm1(-r * Math.log1p(s)) / s, u = o * Math.min(l, r);
	return {
		availableMonthly: Math.max(0, e - t),
		paymentCap: a,
		maxEmi: o,
		maxPrincipal: u,
		totalPayment: c,
		totalInterest: c - u
	};
}
// catalog/components/calculators/loan-eligibility.tsx
var _ = e(t(), 1), v = n();
function y() {
	let [e, t] = _.useState("8000"), [n, m] = _.useState("1500"), [y, b] = _.useState("9"), [x, S] = _.useState("20"), [C, w] = _.useState("50"), [T, E] = _.useState(() => o("USD")), D = () => {
		t("8000"), m("1500"), b("9"), S("20"), w("50"), E(o("USD"));
	}, O = Math.round(Number.parseFloat(x) * 12), k = Number.parseFloat(n), A = g(Number.parseFloat(e), k, Number.parseFloat(y), O, Number.parseFloat(C) / 100);
	return (0, v.jsxs)(l, {
		className: "palm-page-enter p-5",
		children: [
			(0, v.jsx)(s, {
				kicker: "Borrowing",
				children: (0, v.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, v.jsx)(h, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Loan Eligibility",
						(0, v.jsx)(p, {
							onClick: D,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, v.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Choose how much of your net monthly income can go toward fixed payments. Existing obligations use part of that cap. The rest is available for a new loan payment."
			}),
			(0, v.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, v.jsx)(d, {
						label: "Monthly Net Income",
						prefix: i(T),
						flag: a(T),
						value: e,
						onChange: t
					}),
					(0, v.jsx)(d, {
						label: "Monthly Obligations",
						prefix: i(T),
						flag: a(T),
						value: n,
						onChange: m,
						hint: "Existing fixed payments"
					}),
					(0, v.jsx)(d, {
						label: "Interest Rate",
						suffix: "% p.a.",
						value: y,
						onChange: b
					}),
					(0, v.jsx)(d, {
						label: "Tenure",
						suffix: "years",
						value: x,
						onChange: S
					}),
					(0, v.jsx)(d, {
						label: "Payment Cap (FOIR)",
						suffix: "%",
						value: C,
						onChange: w,
						hint: "Share of net income"
					}),
					(0, v.jsx)(f, {
						value: T,
						onChange: E
					})
				]
			}),
			A ? (0, v.jsxs)("div", {
				className: "mt-5",
				children: [(0, v.jsx)(u, {
					label: "Estimated Maximum Loan",
					value: r(A.maxPrincipal, T),
					sub: `At ${y}% for ${O} ${O === 1 ? "month" : "months"}`
				}), (0, v.jsxs)("div", {
					className: "px-1",
					children: [
						(0, v.jsx)(c, {
							label: "Total Monthly Payment Cap",
							value: r(A.paymentCap, T)
						}),
						(0, v.jsx)(c, {
							label: "Existing Monthly Obligations",
							value: r(k, T)
						}),
						(0, v.jsx)(c, {
							label: "Max New Monthly Payment",
							value: r(A.maxEmi, T),
							highlight: !0
						}),
						(0, v.jsx)(c, {
							label: "Total Repaid on New Loan",
							value: r(A.totalPayment, T)
						}),
						(0, v.jsx)(c, {
							label: "Total Interest",
							value: r(A.totalInterest, T)
						})
					]
				})]
			}) : (0, v.jsx)("p", {
				role: "status",
				className: "mt-5 text-sm",
				children: "Enter nonnegative amounts and interest, a positive loan term, and a payment cap from 0% to 100%."
			})
		]
	});
}
export { y as LoanEligibilityCalc };
