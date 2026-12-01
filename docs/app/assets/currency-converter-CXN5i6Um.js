import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { n as r, t as i } from "./conversion-BQf9dJj8.js";
import { a, n as o } from "./primitives-Cu4slWPr.js";
// catalog/components/calculators/currency-converter.tsx
var s = e(t(), 1), c = n();
function l(e, t) {
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: t
	}).format(e / 100);
}
function u() {
	let [e, t] = s.useState("100"), [n, u] = s.useState("USD"), [d, f] = s.useState("EUR"), [p, m] = s.useState(""), [h, g] = s.useState(!1), [_, v] = s.useState(!1), y = s.useMemo(() => r(), []);
	s.useEffect(() => () => y.reset(), [y]);
	function b() {
		y.reset(), g(!1), m(""), v(!1);
	}
	async function x(t) {
		t.preventDefault(), g(!1);
		let r = e.trim();
		if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(r)) {
			m("Enter an amount with up to nine digits and two decimal places.");
			return;
		}
		let [i, a = ""] = r.split("."), o = Number(i) * 100 + Number(a.padEnd(2, "0"));
		if (n === d) g(!0), m(l(o, n) + " = " + l(o, d));
		else {
			v(!0), m("Looking up the reference rate…");
			try {
				let e = await y.load({
					totalCents: o,
					base: n,
					target: d
				});
				if (!e) return;
				g(!0), m(l(o, n) + " = " + l(e.convertedCents, d) + " · 1 " + n + " = " + e.rate + " " + d + " · Rate dated " + e.rateDate), v(!1);
			} catch (e) {
				v(!1), m(e instanceof Error ? e.message : "Could not load the rate. Try again.");
			}
		}
	}
	return (0, c.jsxs)(o, {
		className: "p-5",
		children: [(0, c.jsx)(a, {
			kicker: "Convert",
			children: "Currency converter"
		}), (0, c.jsxs)("form", {
			className: "exchange",
			onSubmit: x,
			children: [
				(0, c.jsxs)("label", { children: ["Amount", (0, c.jsx)("input", {
					inputMode: "decimal",
					value: e,
					onChange: (e) => {
						b(), t(e.target.value);
					}
				})] }),
				(0, c.jsxs)("div", {
					className: "exchange-pair",
					children: [(0, c.jsxs)("label", { children: ["From", (0, c.jsx)("select", {
						value: n,
						onChange: (e) => {
							b(), u(e.target.value);
						},
						children: [
							"USD",
							"GBP",
							"EUR"
						].map((e) => (0, c.jsx)("option", { children: e }, e))
					})] }), (0, c.jsxs)("label", { children: ["To", (0, c.jsx)("select", {
						value: d,
						onChange: (e) => {
							b(), f(e.target.value);
						},
						children: i.map((e) => (0, c.jsx)("option", { children: e }, e))
					})] })]
				}),
				(0, c.jsx)("button", {
					className: "primary-action",
					disabled: _,
					children: "Convert amount"
				}),
				(0, c.jsx)("output", {
					"data-result-label": "Conversion",
					"data-result-value": h ? p : void 0,
					"aria-live": "polite",
					children: p
				}),
				(0, c.jsx)("p", { children: "Estimates use Frankfurter reference rates. Your bank or card may use a different rate." })
			]
		})]
	});
}
export { u as CurrencyConverter };
