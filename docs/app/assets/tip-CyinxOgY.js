import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { g as r, h as i, m as a, o } from "./calc-DApcuf_b.js";
import { t as s } from "./preferred-currency-B3-nUSZc.js";
import { a as c, i as l, n as u, r as d, t as f } from "./primitives-zubUpOUD.js";
import { a as p } from "./accuracy-BXEOpoX5.js";
import { t as m } from "./currency-select-DJD2MjQR.js";
import { t as h } from "./reset-button-k2Mt5cmZ.js";
import { n as g } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/tip.tsx
var _ = e(t(), 1), v = n(), y = [
	10,
	12,
	15,
	18,
	20,
	25
];
function b() {
	let [e, t] = _.useState(""), [n, b] = _.useState(""), x = n || "15", [S, C] = _.useState(""), w = S || "2", [T, E] = _.useState(() => s("USD")), D = () => {
		t(""), b(""), C(""), E(s("USD"));
	}, O = p(e, x, w);
	return (0, v.jsxs)(u, {
		className: "palm-page-enter p-5 tipping-fields",
		children: [
			(0, v.jsx)(c, {
				kicker: "Dining",
				children: (0, v.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, v.jsx)(g, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Tip Calculator",
						(0, v.jsx)(h, {
							onClick: D,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, v.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Split the bill and tip fairly across any number of diners."
			}),
			(0, v.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, v.jsx)(f, {
						label: "Bill Amount",
						prefix: i(T),
						flag: a(T),
						value: e,
						placeholder: "0.00",
						onChange: t
					}),
					(0, v.jsxs)("div", { children: [
						(0, v.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [(0, v.jsx)("span", {
								className: "text-sm font-medium",
								children: "Tip Percentage"
							}), (0, v.jsxs)("span", {
								className: "text-[11px] text-muted-foreground tabular-nums",
								children: [x, "%"]
							})]
						}),
						(0, v.jsx)("div", {
							className: "grid grid-cols-6 gap-1.5 mb-2",
							children: y.map((e) => (0, v.jsxs)("button", {
								onClick: () => b(String(e)),
								className: "palm-btn-ghost palm-pressable text-xs py-1.5 " + (o(x) === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: [e, "%"]
							}, e))
						}),
						(0, v.jsx)(f, {
							label: "Custom tip",
							placeholder: "15",
							value: n,
							onChange: b,
							suffix: "%"
						})
					] }),
					(0, v.jsx)(f, {
						label: "Number of People",
						suffix: "pax",
						value: S,
						placeholder: "2",
						onChange: C
					}),
					(0, v.jsx)(m, {
						value: T,
						onChange: E
					})
				]
			}),
			O ? (0, v.jsxs)("div", {
				className: "mt-5",
				children: [
					(0, v.jsx)(d, {
						label: "Per Person",
						value: O.shares.every((e) => e === O.shares[0]) ? r(O.shares[0], T) : `${r(Math.min(...O.shares), T)} – ${r(Math.max(...O.shares), T)}`,
						sub: "Exact-cent payments below add up to the grand total; first diners receive remainder cents."
					}),
					(0, v.jsx)(l, {
						label: "Bill Subtotal",
						value: r(Number(e), T)
					}),
					(0, v.jsx)(l, {
						label: "Tip Amount",
						value: r(O.tipAmt, T)
					}),
					(0, v.jsx)(l, {
						label: "Grand Total",
						value: r(O.total, T)
					}),
					O.shares.map((e, t) => (0, v.jsx)(l, {
						label: `Diner ${t + 1}`,
						value: new Intl.NumberFormat(void 0, {
							style: "currency",
							currency: T
						}).format(e)
					}, t))
				]
			}) : (0, v.jsx)("p", {
				role: "status",
				className: "mt-5",
				children: "Enter a valid bill, tip from 0–100% and a positive whole number of people (up to 1,000)."
			})
		]
	});
}
export { b as TipCalc };
