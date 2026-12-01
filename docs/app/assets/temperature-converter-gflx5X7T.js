import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { a as i, o as a } from "./calc-DSVK-0NG.js";
import "./preferred-currency-B3-nUSZc.js";
import { a as o, i as s, n as c, r as l, t as u } from "./primitives-Cu4slWPr.js";
import { t as d } from "./reset-button-CoFf9SFk.js";
import { a as f } from "./catalog-DNQ9JyP7.js";
// catalog/components/calculators/temperature-converter.tsx
var p = e(n(), 1), m = r(), h = "calc-temp-mode", g = ["general", "oven"], _ = [
	{
		gas: "¼",
		c: 110,
		f: 225,
		fan: 90
	},
	{
		gas: "½",
		c: 120,
		f: 250,
		fan: 100
	},
	{
		gas: "1",
		c: 140,
		f: 275,
		fan: 120
	},
	{
		gas: "2",
		c: 150,
		f: 300,
		fan: 130
	},
	{
		gas: "3",
		c: 165,
		f: 325,
		fan: 150
	},
	{
		gas: "4",
		c: 180,
		f: 350,
		fan: 160
	},
	{
		gas: "5",
		c: 190,
		f: 375,
		fan: 170
	},
	{
		gas: "6",
		c: 200,
		f: 400,
		fan: 180
	},
	{
		gas: "7",
		c: 220,
		f: 425,
		fan: 200
	},
	{
		gas: "8",
		c: 230,
		f: 450,
		fan: 210
	},
	{
		gas: "9",
		c: 240,
		f: 475,
		fan: 220
	}
];
function v(e) {
	return (e - 32) * 5 / 9;
}
function y(e) {
	return e * 9 / 5 + 32;
}
function b() {
	let [e, n] = p.useState(() => {
		if (typeof window > "u") return "general";
		try {
			let e = t.getItem(h);
			return e && g.includes(e) ? e : "general";
		} catch {
			return "general";
		}
	});
	p.useEffect(() => {
		try {
			t.setItem(h, e);
		} catch {}
	}, [e]);
	let [r, b] = p.useState("100"), [x, S] = p.useState("C"), C = () => {
		n("general"), b("100"), S("C");
	}, w = a(r), T = x === "C" ? w : v(w), E = x === "F" ? w : y(w), D = T + 273.15;
	return (0, m.jsxs)(c, {
		className: "palm-page-enter p-5",
		children: [
			(0, m.jsx)(o, {
				kicker: "Convert",
				children: (0, m.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, m.jsx)(f, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Temperature",
						(0, m.jsx)(d, {
							onClick: C,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, m.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Convert between °F, °C, and K — or look up the right oven setting with a Gas Mark reference table."
			}),
			(0, m.jsx)("div", {
				className: "grid grid-cols-2 gap-1.5 mb-4",
				children: ["general", "oven"].map((t) => (0, m.jsx)("button", {
					onClick: () => n(t),
					className: "palm-btn-ghost palm-pressable text-sm py-2 px-3 " + (e === t ? "ring-2 ring-[var(--palm-accent)]" : ""),
					children: t === "general" ? "General" : "Oven Guide"
				}, t))
			}),
			e === "general" && (0, m.jsxs)(m.Fragment, { children: [(0, m.jsxs)("div", {
				className: "space-y-3",
				children: [(0, m.jsxs)("div", { children: [(0, m.jsx)("div", {
					className: "text-sm font-medium mb-1.5",
					children: "Input Unit"
				}), (0, m.jsx)("div", {
					className: "grid grid-cols-2 gap-1.5",
					children: ["C", "F"].map((e) => (0, m.jsxs)("button", {
						onClick: () => S(e),
						className: "palm-btn-ghost palm-pressable text-sm py-1.5 " + (x === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
						children: ["°", e]
					}, e))
				})] }), (0, m.jsx)(u, {
					label: `Temperature (°${x})`,
					value: r,
					onChange: b,
					suffix: `°${x}`
				})]
			}), (0, m.jsxs)("div", {
				className: "mt-5",
				children: [(0, m.jsx)(l, {
					label: "Converted Temperature",
					value: x === "C" ? `${i(E, 2)} °F` : `${i(T, 2)} °C`,
					sub: `Input ${i(w, 2)} °${x}`
				}), (0, m.jsxs)("div", {
					className: "px-1",
					children: [
						(0, m.jsx)(s, {
							label: "Celsius",
							value: `${i(T, 2)} °C`,
							highlight: x !== "C"
						}),
						(0, m.jsx)(s, {
							label: "Fahrenheit",
							value: `${i(E, 2)} °F`,
							highlight: x === "C"
						}),
						(0, m.jsx)(s, {
							label: "Kelvin",
							value: `${i(D, 2)} K`
						}),
						(0, m.jsx)(s, {
							label: "Boiling Δ",
							value: `${i(T - 100, 2)} °C from 100 °C`
						}),
						(0, m.jsx)(s, {
							label: "Freezing Δ",
							value: `${i(T, 2)} °C vs 0 °C`
						})
					]
				})]
			})] }),
			e === "oven" && (0, m.jsxs)(m.Fragment, { children: [
				(0, m.jsx)("p", {
					className: "text-xs text-muted-foreground mb-3",
					children: "Common oven settings: Gas Mark (UK) ↔ °C ↔ °F ↔ Fan (convection). Fan ovens typically run ~20 °C cooler."
				}),
				(0, m.jsxs)("div", {
					className: "palm-input p-0 overflow-hidden mb-3",
					children: [(0, m.jsxs)("div", {
						className: "grid grid-cols-4 gap-px bg-border/30 text-[11px] font-semibold text-muted-foreground",
						children: [
							(0, m.jsx)("div", {
								className: "bg-background px-2 py-1.5",
								children: "Gas"
							}),
							(0, m.jsx)("div", {
								className: "bg-background px-2 py-1.5",
								children: "°C"
							}),
							(0, m.jsx)("div", {
								className: "bg-background px-2 py-1.5",
								children: "°F"
							}),
							(0, m.jsx)("div", {
								className: "bg-background px-2 py-1.5",
								children: "Fan °C"
							})
						]
					}), _.map((e) => (0, m.jsxs)("div", {
						className: "grid grid-cols-4 gap-px bg-border/30 text-sm tabular-nums",
						children: [
							(0, m.jsxs)("div", {
								className: "bg-background px-2 py-1.5 font-medium",
								children: ["Mark ", e.gas]
							}),
							(0, m.jsx)("div", {
								className: "bg-background px-2 py-1.5",
								children: e.c
							}),
							(0, m.jsx)("div", {
								className: "bg-background px-2 py-1.5",
								children: e.f
							}),
							(0, m.jsx)("div", {
								className: "bg-background px-2 py-1.5",
								children: e.fan
							})
						]
					}, e.gas))]
				}),
				(0, m.jsxs)("div", {
					className: "space-y-3",
					children: [(0, m.jsxs)("div", { children: [(0, m.jsx)("div", {
						className: "text-sm font-medium mb-1.5",
						children: "Input Unit"
					}), (0, m.jsx)("div", {
						className: "grid grid-cols-2 gap-1.5",
						children: ["C", "F"].map((e) => (0, m.jsxs)("button", {
							onClick: () => S(e),
							className: "palm-btn-ghost palm-pressable text-sm py-1.5 " + (x === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
							children: ["°", e]
						}, e))
					})] }), (0, m.jsx)(u, {
						label: `Oven Temperature (°${x})`,
						value: r,
						onChange: b,
						suffix: `°${x}`
					})]
				}),
				(0, m.jsxs)("div", {
					className: "mt-5",
					children: [(0, m.jsx)(l, {
						label: "Converted Oven Temp",
						value: x === "C" ? `${i(E, 2)} °F` : `${i(T, 2)} °C`,
						sub: `≈ ${i(T - 20, 0)} °C fan · input ${i(w, 0)} °${x}`
					}), (0, m.jsxs)("div", {
						className: "px-1",
						children: [
							(0, m.jsx)(s, {
								label: "Conventional °C",
								value: `${i(T, 0)} °C`
							}),
							(0, m.jsx)(s, {
								label: "Conventional °F",
								value: `${i(E, 0)} °F`,
								highlight: !0
							}),
							(0, m.jsx)(s, {
								label: "Fan / Convection",
								value: `${i(T - 20, 0)} °C`,
								sub: "≈ 20 °C cooler"
							})
						]
					})]
				})
			] })
		]
	});
}
export { b as TemperatureConverterCalc };
