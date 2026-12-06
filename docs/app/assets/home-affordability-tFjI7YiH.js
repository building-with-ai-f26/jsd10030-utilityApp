import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { _ as r } from "./extra-BQd2TLMK.js";
import { a as i, g as a, h as o, m as s, o as c } from "./calc-DApcuf_b.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-zubUpOUD.js";
import { t as h } from "./currency-select-DJD2MjQR.js";
import { t as g } from "./reset-button-k2Mt5cmZ.js";
import { j as _ } from "./catalog-DuOJtshF.js";
var v = _("building", [
	["rect", {
		width: "16",
		height: "20",
		x: "4",
		y: "2",
		rx: "2",
		ry: "2",
		key: "76otgf"
	}],
	["path", {
		d: "M9 22v-4h6v4",
		key: "r93iot"
	}],
	["path", {
		d: "M8 6h.01",
		key: "1dz90k"
	}],
	["path", {
		d: "M16 6h.01",
		key: "1x0f13"
	}],
	["path", {
		d: "M12 6h.01",
		key: "1vi96p"
	}],
	["path", {
		d: "M12 10h.01",
		key: "1nrarc"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M16 10h.01",
		key: "1m94wz"
	}],
	["path", {
		d: "M16 14h.01",
		key: "1gbofw"
	}],
	["path", {
		d: "M8 10h.01",
		key: "19clt8"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}]
]), y = e(t(), 1), b = n();
function x() {
	let [e, t] = y.useState("90000"), [n, _] = y.useState("500"), [x, S] = y.useState("60000"), [C, w] = y.useState("6.5"), [T, E] = y.useState("30"), [D, O] = y.useState(() => l("USD")), k = () => {
		t("90000"), _("500"), S("60000"), w("6.5"), E("30"), O(l("USD"));
	}, { monthlyIncome: A, maxHousingPmt: j, maxTotalDebtPmt: M, maxMortgagePmt: N, maxLoan: P, maxHomePrice: F, within28: I, within36: L } = r(c(e), c(n), c(x), c(C), c(T));
	return (0, b.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, b.jsx)(u, {
				kicker: "Finance",
				children: (0, b.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, b.jsx)(v, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Home Affordability",
						(0, b.jsx)(g, {
							onClick: k,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, b.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Uses the 28/36 rule — housing payment ≤ 28% of gross income and total debts ≤ 36% of gross income."
			}),
			(0, b.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, b.jsx)(m, {
						label: "Annual Income",
						prefix: o(D),
						flag: s(D),
						value: e,
						onChange: t
					}),
					(0, b.jsx)(m, {
						label: "Monthly Debts",
						prefix: o(D),
						flag: s(D),
						value: n,
						onChange: _
					}),
					(0, b.jsx)(m, {
						label: "Down Payment",
						prefix: o(D),
						flag: s(D),
						value: x,
						onChange: S
					}),
					(0, b.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [(0, b.jsx)(m, {
							label: "Rate",
							suffix: "% p.a.",
							value: C,
							onChange: w
						}), (0, b.jsx)(m, {
							label: "Term",
							suffix: "years",
							value: T,
							onChange: E
						})]
					}),
					(0, b.jsx)(h, {
						value: D,
						onChange: O
					})
				]
			}),
			(0, b.jsxs)("div", {
				className: "mt-5",
				children: [(0, b.jsx)(p, {
					label: "Max Home Price",
					value: a(F, D),
					sub: `${a(N, D)}/mo max payment at ${C}% for ${T} yrs`
				}), (0, b.jsxs)("div", {
					className: "px-1",
					children: [
						(0, b.jsx)(d, {
							label: "Monthly Income",
							value: a(A, D)
						}),
						(0, b.jsx)(d, {
							label: "Max Housing (28%)",
							value: a(j, D),
							sub: I ? "Within rule" : "Exceeds 28%"
						}),
						(0, b.jsx)(d, {
							label: "Max Total Debt (36%)",
							value: a(M, D),
							sub: L ? "Within rule" : "Exceeds 36%"
						}),
						(0, b.jsx)(d, {
							label: "Max Mortgage Payment",
							value: a(N, D),
							highlight: !0
						}),
						(0, b.jsx)(d, {
							label: "Max Loan",
							value: a(P, D)
						}),
						(0, b.jsx)(d, {
							label: "Down Payment",
							value: a(c(x), D)
						}),
						(0, b.jsx)(d, {
							label: "Max Home Price",
							value: a(F, D),
							highlight: !0
						}),
						(0, b.jsx)(d, {
							label: "Max Loan-to-Income",
							value: `${i(P / Math.max(c(e), 1) * 100, 1)}%`
						})
					]
				})]
			})
		]
	});
}
export { x as HomeAffordabilityCalc };
