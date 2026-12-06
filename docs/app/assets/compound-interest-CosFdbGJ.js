import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { a as r, g as i, h as a, m as o, n as s, o as c } from "./calc-DApcuf_b.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-zubUpOUD.js";
import { t as h } from "./currency-select-DJD2MjQR.js";
import { n as g, t as _ } from "./reset-button-k2Mt5cmZ.js";
import { t as v } from "./export-buttons-zUcgrQGL.js";
import { j as y } from "./catalog-DuOJtshF.js";
var b = y("layers", [
	["path", {
		d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
		key: "zw3jo"
	}],
	["path", {
		d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
		key: "1wduqc"
	}],
	["path", {
		d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
		key: "kqbvx6"
	}]
]), x = e(t(), 1), S = n(), C = [
	{
		label: "Yearly",
		value: "1"
	},
	{
		label: "Half-yearly",
		value: "2"
	},
	{
		label: "Quarterly",
		value: "4"
	},
	{
		label: "Monthly",
		value: "12"
	},
	{
		label: "Daily",
		value: "365"
	}
];
function w() {
	let [e, t] = x.useState("10000"), [n, y] = x.useState("8"), [w, T] = x.useState("5"), [E, D] = x.useState("12"), [O, k] = x.useState(() => l("USD")), A = () => {
		t("10000"), y("8"), T("5"), D("12"), k(l("USD"));
	}, { amount: j, interest: M } = s(c(e), c(n), c(E), c(w)), N = x.useMemo(() => {
		let t = c(e), r = c(n) / 100, a = c(E), o = t, s = [];
		for (let e = 1; e <= Math.max(1, Math.round(c(w))); e++) {
			let n = o, c = t * (1 + r / a) ** +(a * e), l = c - n;
			s.push({
				period: e,
				periodLabel: `Y${e}`,
				principal: i(0, O, 0),
				interest: i(l, O, 0),
				balance: i(c, O, 0)
			}), o = c;
		}
		return s;
	}, [
		e,
		n,
		E,
		w,
		O
	]), P = {
		title: "Compound Interest Calculator",
		kicker: "Investment",
		description: "Compute the maturity value of an investment using the formula A = P (1 + r/n)^(nt).",
		inputs: [
			{
				label: "Principal",
				value: `${a(O)}${c(e).toLocaleString()}`
			},
			{
				label: "Annual Rate",
				value: `${n}% p.a.`
			},
			{
				label: "Time",
				value: `${w} years`
			},
			{
				label: "Compounding",
				value: `${E}× / yr (${C.find((e) => e.value === E)?.label ?? E})`
			},
			{
				label: "Currency",
				value: O
			}
		],
		resultLabel: "Maturity Value",
		resultValue: i(j, O),
		resultSub: `Invested ${i(c(e), O)} for ${w} years at ${n}% compounded ${C.find((e) => e.value === E)?.label?.toLowerCase()}`,
		breakdown: [
			{
				label: "Principal Invested",
				value: i(c(e), O)
			},
			{
				label: "Total Interest Earned",
				value: i(M, O),
				highlight: !0
			},
			{
				label: "Growth Multiple",
				value: `${r(j / Math.max(c(e), 1), 2)}×`,
				sub: "Maturity ÷ Principal"
			}
		],
		schedule: N,
		scheduleTitle: "YEARLY GROWTH (BALANCE × COMPOUNDING)",
		currencySymbol: a(O),
		filename: `compound-interest-${w}yr-${n}pct`
	};
	return (0, S.jsxs)(f, {
		className: "palm-page-enter p-5",
		children: [
			(0, S.jsx)(u, {
				kicker: "Investment",
				children: (0, S.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, S.jsx)(b, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Compound Int.",
						(0, S.jsx)(_, {
							onClick: A,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, S.jsxs)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: [
					"Compute the maturity value of an investment using the formula A = P (1 + r/n)",
					(0, S.jsx)("sup", { children: "nt" }),
					"."
				]
			}),
			(0, S.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, S.jsx)(m, {
						label: "Principal",
						prefix: a(O),
						flag: o(O),
						value: e,
						onChange: t
					}),
					(0, S.jsx)(m, {
						label: "Annual Rate",
						suffix: "% p.a.",
						value: n,
						onChange: y
					}),
					(0, S.jsx)(m, {
						label: "Time",
						suffix: "years",
						value: w,
						onChange: T
					}),
					(0, S.jsxs)("label", {
						className: "block",
						children: [(0, S.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Compounding Frequency"
						}), (0, S.jsx)("div", {
							className: "grid grid-cols-5 gap-1",
							children: C.map((e) => (0, S.jsx)("button", {
								onClick: () => {
									g("select"), D(e.value);
								},
								className: "palm-btn-ghost palm-pressable text-[11px] py-1.5 px-1 text-center " + (E === e.value ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: e.label
							}, e.value))
						})]
					}),
					(0, S.jsx)(h, {
						value: O,
						onChange: (e) => {
							g("select"), k(e);
						}
					})
				]
			}),
			(0, S.jsxs)("div", {
				className: "mt-5",
				children: [(0, S.jsx)(p, {
					label: "Maturity Value",
					value: i(j, O),
					sub: `Invested ${i(c(e), O)} for ${w} years at ${n}% compounded ${C.find((e) => e.value === E)?.label?.toLowerCase()}`
				}), (0, S.jsxs)("div", {
					className: "px-1",
					children: [
						(0, S.jsx)(d, {
							label: "Principal Invested",
							value: i(c(e), O)
						}),
						(0, S.jsx)(d, {
							label: "Total Interest Earned",
							value: i(M, O),
							highlight: !0
						}),
						(0, S.jsx)(d, {
							label: "Growth Multiple",
							value: `${r(j / Math.max(c(e), 1), 2)}×`,
							sub: "Maturity ÷ Principal"
						})
					]
				})]
			}),
			(0, S.jsx)("div", {
				className: "mt-4 flex items-center justify-end",
				children: (0, S.jsx)(v, {
					pdf: P,
					csv: {
						title: "Compound Interest Calculator",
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
export { w as CompoundInterestCalc };
