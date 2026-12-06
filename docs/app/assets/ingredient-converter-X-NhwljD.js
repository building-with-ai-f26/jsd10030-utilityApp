import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { a as r, o as i } from "./calc-DApcuf_b.js";
import "./preferred-currency-B3-nUSZc.js";
import { a, i as o, n as s, r as c, t as l } from "./primitives-zubUpOUD.js";
import { t as u } from "./reset-button-k2Mt5cmZ.js";
import { j as d } from "./catalog-DuOJtshF.js";
var f = d("chef-hat", [["path", {
	d: "M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",
	key: "1qvrer"
}], ["path", {
	d: "M6 17h12",
	key: "1jwigz"
}]]), p = e(t(), 1), m = n(), h = [
	{
		name: "All-purpose flour",
		gramsPerCup: 120
	},
	{
		name: "Whole wheat flour",
		gramsPerCup: 120
	},
	{
		name: "Bread flour",
		gramsPerCup: 120
	},
	{
		name: "Cake flour",
		gramsPerCup: 114
	},
	{
		name: "Granulated sugar",
		gramsPerCup: 200
	},
	{
		name: "Brown sugar (packed)",
		gramsPerCup: 220
	},
	{
		name: "Powdered sugar",
		gramsPerCup: 120
	},
	{
		name: "Butter",
		gramsPerCup: 227
	},
	{
		name: "Milk",
		gramsPerCup: 240
	},
	{
		name: "Water",
		gramsPerCup: 240
	},
	{
		name: "Oil (vegetable)",
		gramsPerCup: 218
	},
	{
		name: "Olive oil",
		gramsPerCup: 216
	},
	{
		name: "Honey",
		gramsPerCup: 340
	},
	{
		name: "Maple syrup",
		gramsPerCup: 320
	},
	{
		name: "Cocoa powder",
		gramsPerCup: 85
	},
	{
		name: "Baking powder",
		gramsPerCup: 220
	},
	{
		name: "Baking soda",
		gramsPerCup: 220
	},
	{
		name: "Salt (table)",
		gramsPerCup: 273
	},
	{
		name: "Rice (raw)",
		gramsPerCup: 185
	},
	{
		name: "Rolled oats",
		gramsPerCup: 90
	},
	{
		name: "Cornstarch",
		gramsPerCup: 120
	},
	{
		name: "Chocolate chips",
		gramsPerCup: 170
	},
	{
		name: "Heavy cream",
		gramsPerCup: 240
	},
	{
		name: "Sour cream",
		gramsPerCup: 230
	},
	{
		name: "Yogurt",
		gramsPerCup: 245
	},
	{
		name: "Cream cheese",
		gramsPerCup: 225
	}
], g = [
	{
		key: "cup",
		label: "Cup",
		symbol: "cup"
	},
	{
		key: "tbsp",
		label: "Tablespoon",
		symbol: "tbsp"
	},
	{
		key: "tsp",
		label: "Teaspoon",
		symbol: "tsp"
	},
	{
		key: "g",
		label: "Gram",
		symbol: "g"
	}
], _ = {
	cup: 1,
	tbsp: 1 / 16,
	tsp: 1 / 48,
	g: 0
};
function v(e, t, n, r) {
	if (n === r) return e;
	let i;
	return i = n === "g" ? e : e * _[n] * t.gramsPerCup, r === "g" ? i : i / (_[r] * t.gramsPerCup);
}
function y() {
	let [e, t] = p.useState(h[0].name), [n, d] = p.useState("1"), [_, y] = p.useState("cup"), [b, x] = p.useState("g"), S = () => {
		t(h[0].name), d("1"), y("cup"), x("g");
	}, C = h.find((t) => t.name === e) ?? h[0], w = v(i(n), C, _, b), T = g.find((e) => e.key === _)?.symbol ?? "", E = g.find((e) => e.key === b)?.symbol ?? "";
	return (0, m.jsxs)(s, {
		className: "palm-page-enter p-5",
		children: [
			(0, m.jsx)(a, {
				kicker: "Convert",
				children: (0, m.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, m.jsx)(f, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Ingredient Converter",
						(0, m.jsx)(u, {
							onClick: S,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, m.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Convert common baking ingredients between cups, tablespoons, teaspoons, and grams. Values use level-measured density."
			}),
			(0, m.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, m.jsxs)("label", {
						className: "block",
						children: [(0, m.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Ingredient"
						}), (0, m.jsx)("select", {
							value: e,
							onChange: (e) => t(e.target.value),
							className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
							children: h.map((e) => (0, m.jsxs)("option", {
								value: e.name,
								children: [
									e.name,
									" (",
									r(e.gramsPerCup, 0),
									" g/cup)"
								]
							}, e.name))
						})]
					}),
					(0, m.jsx)(l, {
						label: `Value (${T})`,
						value: n,
						onChange: d,
						suffix: T
					}),
					(0, m.jsxs)("div", {
						className: "flex items-end gap-2",
						children: [
							(0, m.jsxs)("label", {
								className: "block flex-1",
								children: [(0, m.jsx)("div", {
									className: "text-sm font-medium mb-1.5",
									children: "From Unit"
								}), (0, m.jsx)("select", {
									value: _,
									onChange: (e) => y(e.target.value),
									className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
									children: g.map((e) => (0, m.jsxs)("option", {
										value: e.key,
										children: [
											e.label,
											" (",
											e.symbol,
											")"
										]
									}, e.key))
								})]
							}),
							(0, m.jsx)("button", {
								onClick: () => {
									y(b), x(_);
								},
								"aria-label": "Swap units",
								title: "Swap",
								className: "palm-btn-ghost palm-pressable h-11 w-11 flex items-center justify-center shrink-0 mb-0.5",
								children: "⇄"
							}),
							(0, m.jsxs)("label", {
								className: "block flex-1",
								children: [(0, m.jsx)("div", {
									className: "text-sm font-medium mb-1.5",
									children: "To Unit"
								}), (0, m.jsx)("select", {
									value: b,
									onChange: (e) => x(e.target.value),
									className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
									children: g.map((e) => (0, m.jsxs)("option", {
										value: e.key,
										children: [
											e.label,
											" (",
											e.symbol,
											")"
										]
									}, e.key))
								})]
							})
						]
					})
				]
			}),
			(0, m.jsxs)("div", {
				className: "mt-5",
				children: [(0, m.jsx)(c, {
					label: "Converted Value",
					value: `${r(w, 2)} ${E}`,
					sub: `${r(i(n), 4)} ${T} of ${C.name}`
				}), (0, m.jsxs)("div", {
					className: "px-1",
					children: [
						(0, m.jsx)(o, {
							label: "Ingredient",
							value: C.name
						}),
						(0, m.jsx)(o, {
							label: "Density",
							value: `${r(C.gramsPerCup, 0)} g/cup`
						}),
						(0, m.jsx)(o, {
							label: "From",
							value: `${r(i(n), 4)} ${T}`
						}),
						(0, m.jsx)(o, {
							label: "To",
							value: `${r(w, 2)} ${E}`,
							highlight: !0
						}),
						(0, m.jsx)(o, {
							label: "In Grams",
							value: `${r(v(i(n), C, _, "g"), 2)} g`,
							sub: "Reference mass"
						})
					]
				})]
			})
		]
	});
}
export { y as IngredientConverterCalc };
