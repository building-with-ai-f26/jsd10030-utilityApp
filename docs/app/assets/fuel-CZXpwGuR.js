import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { a as i, g as a, h as o, m as s } from "./calc-DApcuf_b.js";
import { t as c } from "./preferred-currency-B3-nUSZc.js";
import { a as l, i as u, n as d, r as f, t as p } from "./primitives-zubUpOUD.js";
import { t as m } from "./currency-select-DJD2MjQR.js";
import { t as h } from "./reset-button-k2Mt5cmZ.js";
import { v as g } from "./catalog-DuOJtshF.js";
// catalog/lib/fuel.js
function _(e, t, n, r) {
	if (![
		e,
		t,
		n
	].every(Number.isFinite) || e < 0 || t <= 0 || n < 0 || ![
		"lp100km",
		"kmpl",
		"mpg"
	].includes(r)) return null;
	let i = r === "lp100km" ? e * t / 100 : e / t, a = i * n;
	return Number.isFinite(i) && Number.isFinite(a) ? {
		fuelUsed: i,
		cost: a
	} : null;
}
// catalog/components/calculators/fuel.tsx
var v = e(n(), 1), y = r(), b = [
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
		label: "MPG (US)",
		distanceSuffix: "mi",
		efficiencySuffix: "mpg (US)",
		priceSuffix: "/US gal"
	}
], x = {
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
}, S = "calc-fuel-mode", C = [
	"lp100km",
	"kmpl",
	"mpg"
];
function w() {
	let [e, n] = v.useState(() => {
		if (typeof window > "u") return "lp100km";
		try {
			let e = t.getItem(S);
			return e && C.includes(e) ? e : "lp100km";
		} catch {
			return "lp100km";
		}
	});
	v.useEffect(() => {
		try {
			t.setItem(S, e);
		} catch {}
	}, [e]);
	let [r, w] = v.useState(x[e].distance), [T, E] = v.useState(x[e].efficiency), [D, O] = v.useState(x[e].price), [k, A] = v.useState(() => c("USD")), j = () => {
		n("lp100km"), w(x.lp100km.distance), E(x.lp100km.efficiency), O(x.lp100km.price), A(c("USD"));
	}, M = (e) => {
		n(e), w(x[e].distance), E(x[e].efficiency), O(x[e].price);
	}, N = b.find((t) => t.id === e), P = _(Number(r.trim() || NaN), Number(T.trim() || NaN), Number(D.trim() || NaN), e), F = e === "mpg" ? "US gallons" : "litres", I = (e) => {
		try {
			return new Intl.NumberFormat(void 0, {
				style: "currency",
				currency: k,
				minimumFractionDigits: 2,
				maximumFractionDigits: 2
			}).format(e);
		} catch {
			return a(e, k);
		}
	};
	return (0, y.jsxs)(d, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(l, {
				kicker: "Personal",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(g, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Fuel Cost",
						(0, y.jsx)(h, {
							onClick: j,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Estimate the cost of a road trip from distance, fuel efficiency and pump price — three modes supported."
			}),
			(0, y.jsxs)("div", {
				role: "group",
				"aria-label": "Efficiency Mode",
				className: "block mb-3",
				children: [(0, y.jsx)("div", {
					className: "text-sm font-medium mb-1.5",
					children: "Efficiency Mode"
				}), (0, y.jsx)("div", {
					className: "grid grid-cols-3 gap-1",
					children: b.map((t) => (0, y.jsx)("button", {
						"aria-pressed": e === t.id,
						onClick: () => M(t.id),
						className: "palm-btn-ghost palm-pressable text-[11px] py-1.5 " + (e === t.id ? "ring-2 ring-[var(--palm-accent)]" : ""),
						children: t.label
					}, t.id))
				})]
			}),
			(0, y.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, y.jsx)(p, {
						label: "Distance",
						suffix: N.distanceSuffix,
						value: r,
						onChange: w
					}),
					(0, y.jsx)(p, {
						label: "Fuel Efficiency",
						suffix: N.efficiencySuffix,
						value: T,
						onChange: E
					}),
					(0, y.jsx)(p, {
						label: "Fuel Price",
						prefix: o(k),
						flag: s(k),
						suffix: N.priceSuffix,
						value: D,
						onChange: O
					}),
					(0, y.jsx)(m, {
						value: k,
						onChange: A
					})
				]
			}),
			P ? (0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsx)(f, {
					label: "Trip Fuel Cost",
					value: I(P.cost),
					sub: `${i(P.fuelUsed, 2)} ${F} × ${I(Number(D))} per ${e === "mpg" ? "US gallon" : "litre"}`
				}), (0, y.jsxs)("div", {
					className: "px-1",
					children: [
						(0, y.jsx)(u, {
							label: "Distance",
							value: `${i(Number(r), 2)} ${N.distanceSuffix}`
						}),
						(0, y.jsx)(u, {
							label: "Efficiency",
							value: `${i(Number(T), 2)} ${N.efficiencySuffix}`
						}),
						(0, y.jsx)(u, {
							label: "Fuel Used",
							value: `${i(P.fuelUsed, 2)} ${F}`
						}),
						(0, y.jsx)(u, {
							label: "Total Cost",
							value: I(P.cost),
							highlight: !0
						})
					]
				})]
			}) : (0, y.jsx)("p", {
				role: "status",
				className: "mt-5",
				children: "Enter a positive fuel efficiency and nonnegative distance and fuel price."
			})
		]
	});
}
export { w as FuelCalc };
