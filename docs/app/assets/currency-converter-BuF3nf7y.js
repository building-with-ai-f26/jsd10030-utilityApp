import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { n as r, r as i, t as a } from "./conversion-BU5vyhv7.js";
import { a as o, n as s } from "./primitives-zubUpOUD.js";
// catalog/components/calculators/currency-converter.tsx
var c = e(t(), 1), l = n();
function u(e, t) {
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: t
	}).format(e / 100);
}
function d() {
	let [e, t] = c.useState("100"), [n, d] = c.useState("USD"), [f, p] = c.useState("EUR"), [m, h] = c.useState("reference"), [g, _] = c.useState(""), [v, y] = c.useState(""), [b, x] = c.useState(!1), [S, C] = c.useState(!1), w = c.useMemo(() => i(), []);
	c.useEffect(() => () => w.reset(), [w]);
	function T() {
		w.reset(), x(!1), y(""), C(!1);
	}
	async function E(t) {
		t.preventDefault(), x(!1);
		let i = e.trim();
		if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(i)) {
			y("Enter an amount with up to nine digits and two decimal places.");
			return;
		}
		let [a, o = ""] = i.split("."), s = Number(a) * 100 + Number(o.padEnd(2, "0"));
		if (n === f) x(!0), y(u(s, n) + " = " + u(s, f));
		else if (m === "manual") {
			let e = g.trim(), t = /^\d+(?:\.\d+)?$/.test(e) ? Number(e) : NaN;
			try {
				let e = r(s, t);
				x(!0), y(u(s, n) + " = " + u(e, f) + " · Manual rate entered by you: 1 " + n + " = " + t + " " + f + ". Not a provider quote; no rate date supplied.");
			} catch {
				y("Enter a positive, finite manual exchange rate.");
			}
		} else {
			C(!0), y("Looking up the reference rate…");
			try {
				let e = await w.load({
					totalCents: s,
					base: n,
					target: f
				}, () => {
					y("The rate service is taking longer than usual. Retrying…");
				});
				if (!e) return;
				x(!0), y(u(s, n) + " = " + u(e.convertedCents, f) + " · 1 " + n + " = " + e.rate + " " + f + " · Rate dated " + e.rateDate), C(!1);
			} catch (e) {
				C(!1), y(e instanceof Error ? e.message : "Could not load the rate. Try again.");
			}
		}
	}
	return (0, l.jsxs)(s, {
		className: "p-5",
		children: [(0, l.jsx)(o, {
			kicker: "Convert",
			children: "Currency converter"
		}), (0, l.jsxs)("form", {
			className: "exchange",
			onSubmit: E,
			children: [
				(0, l.jsxs)("label", { children: ["Amount", (0, l.jsx)("input", {
					inputMode: "decimal",
					value: e,
					onChange: (e) => {
						T(), t(e.target.value);
					}
				})] }),
				(0, l.jsxs)("div", {
					className: "exchange-pair",
					children: [(0, l.jsxs)("label", { children: ["From", (0, l.jsx)("select", {
						value: n,
						onChange: (e) => {
							T(), d(e.target.value);
						},
						children: [
							"USD",
							"GBP",
							"EUR"
						].map((e) => (0, l.jsx)("option", { children: e }, e))
					})] }), (0, l.jsxs)("label", { children: ["To", (0, l.jsx)("select", {
						value: f,
						onChange: (e) => {
							T(), p(e.target.value);
						},
						children: a.map((e) => (0, l.jsx)("option", { children: e }, e))
					})] })]
				}),
				(0, l.jsxs)("label", { children: ["Rate source", (0, l.jsxs)("select", {
					"aria-label": "Rate source",
					value: m,
					onChange: (e) => {
						T(), h(e.target.value);
					},
					children: [(0, l.jsx)("option", {
						value: "reference",
						children: "Published reference rate"
					}), (0, l.jsx)("option", {
						value: "manual",
						children: "Enter rate manually"
					})]
				})] }),
				m === "manual" && (0, l.jsxs)("label", { children: [
					"Manual rate · 1 ",
					n,
					" equals how many ",
					f,
					"?",
					(0, l.jsx)("input", {
						"aria-label": "Manual rate",
						inputMode: "decimal",
						value: g,
						onChange: (e) => {
							T(), _(e.target.value);
						}
					})
				] }),
				(0, l.jsx)("button", {
					className: "primary-action",
					disabled: S,
					children: "Convert amount"
				}),
				(0, l.jsx)("output", {
					"data-result-label": "Conversion",
					"data-result-value": b ? v : void 0,
					"aria-live": "polite",
					children: v
				}),
				(0, l.jsx)("p", { children: "Estimates use Frankfurter reference rates. Your bank or card may use a different rate." })
			]
		})]
	});
}
export { d as CurrencyConverter };
