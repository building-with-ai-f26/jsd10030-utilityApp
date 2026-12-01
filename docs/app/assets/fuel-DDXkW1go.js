import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { y as i } from "./extra-J_5CuJn_.js";
import { _ as a, a as o, g as s, o as c, v as l } from "./calc-DSVK-0NG.js";
import { t as u } from "./preferred-currency-B3-nUSZc.js";
import { a as d, i as f, n as p, r as m, t as h } from "./primitives-Cu4slWPr.js";
import { t as g } from "./currency-select-DdpBPU4e.js";
import { t as _ } from "./reset-button-CoFf9SFk.js";
import { v } from "./catalog-DNQ9JyP7.js";
// catalog/components/calculators/fuel.tsx
var y = e(n(), 1), b = r(), x = [
	{
		id: "lp100km",
		label: "L / 100km",
		distanceSuffix: "km",
		efficiencySuffix: "L/100km",
		priceSuffix: "/L"
	},
	{
		id: "kmpl",
		label: "km / L",
		distanceSuffix: "km",
		efficiencySuffix: "km/L",
		priceSuffix: "/L"
	},
	{
		id: "mpg",
		label: "MPG",
		distanceSuffix: "mi",
		efficiencySuffix: "mpg",
		priceSuffix: "/gal"
	}
], S = {
	lp100km: {
		distance: "500",
		efficiency: "7.5",
		price: "1.6"
	},
	kmpl: {
		distance: "500",
		efficiency: "14",
		price: "1.6"
	},
	mpg: {
		distance: "300",
		efficiency: "30",
		price: "3.5"
	}
}, C = "calc-fuel-mode", w = [
	"lp100km",
	"kmpl",
	"mpg"
];
function T() {
	let [e, n] = y.useState(() => {
		if (typeof window > "u") return "lp100km";
		try {
			let e = t.getItem(C);
			return e && w.includes(e) ? e : "lp100km";
		} catch {
			return "lp100km";
		}
	});
	y.useEffect(() => {
		try {
			t.setItem(C, e);
		} catch {}
	}, [e]);
	let [r, T] = y.useState(S.lp100km.distance), [E, D] = y.useState(S.lp100km.efficiency), [O, k] = y.useState(S.lp100km.price), [A, j] = y.useState(() => u("USD")), M = () => {
		n("lp100km"), T(S.lp100km.distance), D(S.lp100km.efficiency), k(S.lp100km.price), j(u("USD"));
	}, N = (e) => {
		n(e), T(S[e].distance), D(S[e].efficiency), k(S[e].price);
	}, P = x.find((t) => t.id === e), { fuelUsed: F, cost: I } = i(c(r), c(E), c(O), e);
	return (0, b.jsxs)(p, {
		className: "palm-page-enter p-5",
		children: [
			(0, b.jsx)(d, {
				kicker: "Personal",
				children: (0, b.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, b.jsx)(v, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Fuel Cost",
						(0, b.jsx)(_, {
							onClick: M,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, b.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Estimate the cost of a road trip from distance, fuel efficiency and pump price — three modes supported."
			}),
			(0, b.jsxs)("label", {
				className: "block mb-3",
				children: [(0, b.jsx)("div", {
					className: "text-sm font-medium mb-1.5",
					children: "Efficiency Mode"
				}), (0, b.jsx)("div", {
					className: "grid grid-cols-3 gap-1",
					children: x.map((t) => (0, b.jsx)("button", {
						onClick: () => N(t.id),
						className: "palm-btn-ghost palm-pressable text-[11px] py-1.5 " + (e === t.id ? "ring-2 ring-[var(--palm-accent)]" : ""),
						children: t.label
					}, t.id))
				})]
			}),
			(0, b.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, b.jsx)(h, {
						label: "Distance",
						suffix: P.distanceSuffix,
						value: r,
						onChange: T
					}),
					(0, b.jsx)(h, {
						label: "Fuel Efficiency",
						suffix: P.efficiencySuffix,
						value: E,
						onChange: D
					}),
					(0, b.jsx)(h, {
						label: "Fuel Price",
						prefix: a(A),
						flag: s(A),
						suffix: P.priceSuffix,
						value: O,
						onChange: k
					}),
					(0, b.jsx)(g, {
						value: A,
						onChange: j
					})
				]
			}),
			(0, b.jsxs)("div", {
				className: "mt-5",
				children: [(0, b.jsx)(m, {
					label: "Trip Fuel Cost",
					value: l(I, A),
					sub: `${o(F, 2)} units of fuel × ${l(c(O), A)}`
				}), (0, b.jsxs)("div", {
					className: "px-1",
					children: [
						(0, b.jsx)(f, {
							label: "Distance",
							value: `${o(c(r), 0)} ${P.distanceSuffix}`
						}),
						(0, b.jsx)(f, {
							label: "Efficiency",
							value: `${o(c(E), 2)} ${P.efficiencySuffix}`
						}),
						(0, b.jsx)(f, {
							label: "Fuel Used",
							value: `${o(F, 2)}`
						}),
						(0, b.jsx)(f, {
							label: "Total Cost",
							value: l(I, A),
							highlight: !0
						})
					]
				})]
			})
		]
	});
}
export { T as FuelCalc };
