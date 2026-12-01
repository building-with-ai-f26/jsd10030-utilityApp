import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { _ as r, a as i, g as a, n as o, o as s, v as c } from "./calc-DSVK-0NG.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-Cu4slWPr.js";
import { t as h } from "./currency-select-DdpBPU4e.js";
import { n as g, t as _ } from "./reset-button-CoFf9SFk.js";
import { t as v } from "./export-buttons-DMe-tejn.js";
import { j as y } from "./catalog-DNQ9JyP7.js";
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
	}, { amount: j, interest: M } = o(s(e), s(n), s(E), s(w)), N = x.useMemo(() => {
		let t = s(e), r = s(n) / 100, i = s(E), a = t, o = [];
		for (let e = 1; e <= Math.max(1, Math.round(s(w))); e++) {
			let n = a, s = t * (1 + r / i) ** +(i * e), l = s - n;
			o.push({
				period: e,
				periodLabel: `Y${e}`,
				principal: c(0, O, 0),
				interest: c(l, O, 0),
				balance: c(s, O, 0)
			}), a = s;
		}
		return o;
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
				value: `${r(O)}${s(e).toLocaleString()}`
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
		resultValue: c(j, O),
		resultSub: `Invested ${c(s(e), O)} for ${w} years at ${n}% compounded ${C.find((e) => e.value === E)?.label?.toLowerCase()}`,
		breakdown: [
			{
				label: "Principal Invested",
				value: c(s(e), O)
			},
			{
				label: "Total Interest Earned",
				value: c(M, O),
				highlight: !0
			},
			{
				label: "Growth Multiple",
				value: `${i(j / Math.max(s(e), 1), 2)}×`,
				sub: "Maturity ÷ Principal"
			}
		],
		schedule: N,
		scheduleTitle: "YEARLY GROWTH (BALANCE × COMPOUNDING)",
		currencySymbol: r(O),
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
						prefix: r(O),
						flag: a(O),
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
					value: c(j, O),
					sub: `Invested ${c(s(e), O)} for ${w} years at ${n}% compounded ${C.find((e) => e.value === E)?.label?.toLowerCase()}`
				}), (0, S.jsxs)("div", {
					className: "px-1",
					children: [
						(0, S.jsx)(d, {
							label: "Principal Invested",
							value: c(s(e), O)
						}),
						(0, S.jsx)(d, {
							label: "Total Interest Earned",
							value: c(M, O),
							highlight: !0
						}),
						(0, S.jsx)(d, {
							label: "Growth Multiple",
							value: `${i(j / Math.max(s(e), 1), 2)}×`,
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
