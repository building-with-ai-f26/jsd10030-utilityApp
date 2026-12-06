import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { t as r } from "./property-roi-luS3UVf3.js";
import { a as i, g as a, h as o, m as s } from "./calc-DApcuf_b.js";
import { t as c } from "./preferred-currency-B3-nUSZc.js";
import { a as l, i as u, n as d, r as f, t as p } from "./primitives-zubUpOUD.js";
import { t as m } from "./currency-select-DJD2MjQR.js";
import { t as h } from "./reset-button-k2Mt5cmZ.js";
import { r as g } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/property-roi.tsx
var _ = e(t(), 1), v = n();
function y(e) {
	return e === null ? "N/A" : `${i(e, 2)}%`;
}
function b() {
	let [e, t] = _.useState("400000"), [n, i] = _.useState("25"), [b, x] = _.useState("6.5"), [S, C] = _.useState("30"), [w, T] = _.useState("2400"), [E, D] = _.useState("6000"), [O, k] = _.useState("3"), [A, j] = _.useState("10"), [M, N] = _.useState(() => c("USD")), P = () => {
		t("400000"), i("25"), x("6.5"), C("30"), T("2400"), D("6000"), k("3"), j("10"), N(c("USD"));
	}, F = r(Number.parseFloat(e), Number.parseFloat(n), Number.parseFloat(b), Number.parseFloat(w), Number.parseFloat(E), Number.parseFloat(O), Number.parseFloat(A), Number.parseFloat(S));
	return (0, v.jsxs)(d, {
		className: "palm-page-enter p-5",
		children: [
			(0, v.jsx)(l, {
				kicker: "Finance",
				children: (0, v.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, v.jsx)(g, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Property ROI",
						(0, v.jsx)(h, {
							onClick: P,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, v.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Estimate returns with flat rent and operating expenses. Mortgage payments cover principal and interest. The estimate excludes purchase and sale fees and income taxes."
			}),
			(0, v.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, v.jsx)(p, {
						label: "Purchase Price",
						prefix: o(M),
						flag: s(M),
						value: e,
						onChange: t
					}),
					(0, v.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, v.jsx)(p, {
							label: "Down Payment",
							suffix: "%",
							value: n,
							onChange: i
						}), Number.parseFloat(n) !== 100 && (0, v.jsxs)(v.Fragment, { children: [(0, v.jsx)(p, {
							label: "Mortgage Rate",
							suffix: "% p.a.",
							value: b,
							onChange: x
						}), (0, v.jsx)(p, {
							label: "Mortgage Term",
							suffix: "years",
							value: S,
							onChange: C
						})] })]
					}),
					(0, v.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, v.jsx)(p, {
							label: "Monthly Rent",
							prefix: o(M),
							flag: s(M),
							value: w,
							onChange: T
						}), (0, v.jsx)(p, {
							label: "Annual Expenses",
							prefix: o(M),
							flag: s(M),
							value: E,
							onChange: D
						})]
					}),
					(0, v.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, v.jsx)(p, {
							label: "Appreciation",
							suffix: "%/yr",
							value: O,
							onChange: k
						}), (0, v.jsx)(p, {
							label: "Hold Period",
							suffix: "years",
							value: A,
							onChange: j
						})]
					}),
					(0, v.jsx)(m, {
						value: M,
						onChange: N
					})
				]
			}),
			F ? (0, v.jsxs)("div", {
				className: "mt-5",
				children: [(0, v.jsx)(f, {
					label: F.totalRoi === null ? "Total Return" : "Total ROI",
					value: F.totalRoi === null ? a(F.totalReturn, M) : y(F.totalRoi),
					sub: `Held for ${A} ${Number(A) === 1 ? "year" : "years"}${F.loan > 0 ? ` · ${S}-year mortgage` : " · Cash purchase"}`
				}), (0, v.jsxs)("div", {
					className: "px-1",
					children: [
						(0, v.jsx)(u, {
							label: "Down Payment",
							value: a(F.downPayment, M)
						}),
						(0, v.jsx)(u, {
							label: "Loan Amount",
							value: a(F.loan, M)
						}),
						(0, v.jsx)(u, {
							label: "Monthly Mortgage",
							value: a(F.monthlyMortgage, M)
						}),
						(0, v.jsx)(u, {
							label: "First-Year Debt Service",
							value: a(F.annualDebtService, M)
						}),
						(0, v.jsx)(u, {
							label: "Annual Net Operating Income",
							value: a(F.noi, M)
						}),
						(0, v.jsx)(u, {
							label: "Cap Rate",
							value: y(F.capRate)
						}),
						(0, v.jsx)(u, {
							label: "First-Year Cash Flow",
							value: a(F.annualCashFlow, M)
						}),
						(0, v.jsx)(u, {
							label: "First-Year Cash-on-Cash",
							value: y(F.cashOnCash)
						}),
						(0, v.jsx)(u, {
							label: "Home Value at Sale",
							value: a(F.homeValueAtSale, M)
						}),
						(0, v.jsx)(u, {
							label: "Remaining Balance",
							value: a(F.remainingBalance, M)
						}),
						(0, v.jsx)(u, {
							label: "Net Sale Proceeds",
							value: a(F.netProceeds, M)
						}),
						(0, v.jsx)(u, {
							label: "Total Cash Flow",
							value: a(F.totalCashFlow, M)
						}),
						F.totalRoi !== null && (0, v.jsx)(u, {
							label: "Total Return",
							value: a(F.totalReturn, M)
						}),
						F.totalRoi === null && (0, v.jsx)(u, {
							label: "Total ROI",
							value: "N/A",
							sub: "No initial cash investment"
						}),
						(0, v.jsx)(u, {
							label: "Annualized ROI",
							value: y(F.annualizedRoi),
							sub: "Based on the ending value with accumulated cash flow held without reinvestment"
						})
					]
				})]
			}) : (0, v.jsx)("p", {
				role: "status",
				className: "mt-5 text-sm",
				children: "Enter a positive purchase price, 0–100% down, and positive periods in whole months (0.5 years is 6 months). Rent, expenses and mortgage rate must be zero or higher. Appreciation can be as low as −100%."
			})
		]
	});
}
export { b as PropertyRoiCalc };
