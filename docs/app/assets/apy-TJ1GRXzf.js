import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { o as i } from "./extra-KjkawUoU.js";
import { a, s as o } from "./calc-CKJc2HP8.js";
import "./preferred-currency-B3-nUSZc.js";
import { a as s, i as c, n as l, r as u, t as d } from "./primitives-DSvfKVO0.js";
import { t as f } from "./reset-button-B03I8PpX.js";
import { j as p } from "./catalog-BXe2qTK9.js";
var m = p("zap", [["path", {
	d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
	key: "1xq2db"
}]]), h = e(n(), 1), g = r(), _ = [
	{
		label: "Yearly",
		value: "1"
	},
	{
		label: "Half",
		value: "2"
	},
	{
		label: "Quarter",
		value: "4"
	},
	{
		label: "Monthly",
		value: "12"
	},
	{
		label: "Daily",
		value: "365"
	},
	{
		label: "Continuous",
		value: "continuous"
	}
], v = "calc-apy-freq", y = _.map((e) => e.value);
function b() {
	let [e, n] = h.useState("12"), [r, p] = h.useState(() => {
		if (typeof window > "u") return "12";
		try {
			let e = t.getItem(v);
			return e && y.includes(e) ? e : "12";
		} catch {
			return "12";
		}
	});
	h.useEffect(() => {
		try {
			t.setItem(v, r);
		} catch {}
	}, [r]);
	let b = () => {
		n("12"), p("12");
	}, x = r === "continuous" ? Infinity : o(r), S = r === "continuous" ? (Math.exp(o(e) / 100) - 1) * 100 : i(o(e), x), C = S - o(e), w = _.find((e) => e.value === r)?.label ?? "";
	return (0, g.jsxs)(l, {
		className: "palm-page-enter p-5",
		children: [
			(0, g.jsx)(s, {
				kicker: "Finance",
				children: (0, g.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, g.jsx)(m, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"APY",
						(0, g.jsx)(f, {
							onClick: b,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, g.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Convert an Annual Percentage Rate (APR) to the true Annual Percentage Yield (APY) accounting for compounding."
			}),
			(0, g.jsxs)("div", {
				className: "space-y-3",
				children: [(0, g.jsx)(d, {
					label: "Annual Rate (APR)",
					suffix: "%",
					value: e,
					onChange: n
				}), (0, g.jsxs)("label", {
					className: "block",
					children: [(0, g.jsx)("div", {
						className: "text-sm font-medium mb-1.5",
						children: "Compounding Frequency"
					}), (0, g.jsx)("div", {
						className: "grid grid-cols-6 gap-1",
						children: _.map((e) => (0, g.jsx)("button", {
							onClick: () => p(e.value),
							className: "palm-btn-ghost palm-pressable text-[11px] py-1.5 px-1 text-center " + (r === e.value ? "ring-2 ring-[var(--palm-accent)]" : ""),
							children: e.label
						}, e.value))
					})]
				})]
			}),
			(0, g.jsxs)("div", {
				className: "mt-5",
				children: [(0, g.jsx)(u, {
					label: "APY",
					value: `${a(S, 3)}%`,
					sub: `${e}% APR compounded ${w.toLowerCase()}`
				}), (0, g.jsxs)("div", {
					className: "px-1",
					children: [
						(0, g.jsx)(c, {
							label: "APR (stated)",
							value: `${a(o(e), 2)}%`
						}),
						(0, g.jsx)(c, {
							label: "APY (effective)",
							value: `${a(S, 3)}%`,
							highlight: !0
						}),
						(0, g.jsx)(c, {
							label: "Compounding Bonus",
							value: `${a(C, 3)}%`,
							sub: "APY − APR"
						}),
						(0, g.jsx)(c, {
							label: "Daily Equivalent",
							value: `${a(i(o(e), 365), 3)}%`,
							sub: "If compounded daily"
						})
					]
				})]
			})
		]
	});
}
export { b as ApyCalc };
