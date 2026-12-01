import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import "./preferred-currency-B3-nUSZc.js";
import { a as i, i as a, n as o, r as s, t as c } from "./primitives-Cu4slWPr.js";
import { t as l } from "./reset-button-CoFf9SFk.js";
import { j as u } from "./catalog-DNQ9JyP7.js";
var d = u("hash", [
	["line", {
		x1: "4",
		x2: "20",
		y1: "9",
		y2: "9",
		key: "4lhtct"
	}],
	["line", {
		x1: "4",
		x2: "20",
		y1: "15",
		y2: "15",
		key: "vyu0kd"
	}],
	["line", {
		x1: "10",
		x2: "8",
		y1: "3",
		y2: "21",
		key: "1ggp8o"
	}],
	["line", {
		x1: "16",
		x2: "14",
		y1: "3",
		y2: "21",
		key: "weycgp"
	}]
]), f = e(n(), 1), p = {
	bin: {
		digits: /^[01]+$/,
		prefix: "0b",
		radix: 2
	},
	oct: {
		digits: /^[0-7]+$/,
		prefix: "0o",
		radix: 8
	},
	dec: {
		digits: /^[0-9]+$/,
		prefix: "",
		radix: 10
	},
	hex: {
		digits: /^[0-9a-f]+$/i,
		prefix: "0x",
		radix: 16
	}
};
function m(e, t, n) {
	let r = e.trim(), i = r.replace(/^[-+]/, ""), a = p[t], o = p[n];
	if (!a || !o || !a.digits.test(i)) return null;
	let s = BigInt(a.prefix + i);
	return (r.startsWith("-") ? -s : s).toString(o.radix).toUpperCase();
}
// catalog/components/calculators/number-base.tsx
var h = r(), g = [
	{
		id: "bin",
		label: "BIN",
		radix: 2
	},
	{
		id: "oct",
		label: "OCT",
		radix: 8
	},
	{
		id: "dec",
		label: "DEC",
		radix: 10
	},
	{
		id: "hex",
		label: "HEX",
		radix: 16
	}
], _ = "calc-numbase-from", v = [
	"bin",
	"oct",
	"dec",
	"hex"
];
function y() {
	let [e, n] = f.useState("255"), [r, u] = f.useState(() => {
		if (typeof window > "u") return "dec";
		try {
			let e = t.getItem(_);
			return e && v.includes(e) ? e : "dec";
		} catch {
			return "dec";
		}
	});
	f.useEffect(() => {
		try {
			t.setItem(_, r);
		} catch {}
	}, [r]);
	let p = () => {
		n("255"), u("dec");
	}, y = m(e, r, "dec"), b = (t) => m(e, r, t), x = (t) => {
		let i = m(e, r, t);
		i !== null && (n(i), u(t));
	};
	return (0, h.jsxs)(o, {
		className: "palm-page-enter p-5",
		children: [
			(0, h.jsx)(i, {
				kicker: "Convert",
				children: (0, h.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, h.jsx)(d, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Number Base",
						(0, h.jsx)(l, {
							onClick: p,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, h.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Convert between binary, octal, decimal, and hexadecimal. Tap “Use” on any row to feed it back as the input."
			}),
			(0, h.jsxs)("div", {
				className: "space-y-3",
				children: [(0, h.jsxs)("div", { children: [(0, h.jsx)("div", {
					className: "text-sm font-medium mb-1.5",
					children: "Input Base"
				}), (0, h.jsx)("div", {
					className: "grid grid-cols-4 gap-1",
					children: g.map((e) => (0, h.jsx)("button", {
						onClick: () => u(e.id),
						className: "palm-btn-ghost palm-pressable text-xs py-1.5 font-semibold " + (r === e.id ? "ring-2 ring-[var(--palm-accent)]" : ""),
						children: e.label
					}, e.id))
				})] }), (0, h.jsx)(c, {
					label: `Value (base ${r})`,
					type: "text",
					value: e,
					onChange: n,
					inputMode: r === "hex" ? "text" : "numeric",
					placeholder: "0"
				})]
			}),
			y === null ? (0, h.jsxs)("p", {
				role: "status",
				className: "mt-5",
				children: [
					"Enter a valid ",
					r.toUpperCase(),
					" integer."
				]
			}) : (0, h.jsxs)("div", {
				className: "mt-5",
				children: [
					(0, h.jsx)(s, {
						label: "Decimal Value",
						value: y,
						sub: r.toUpperCase() + " to decimal"
					}),
					(0, h.jsx)("div", {
						className: "px-1",
						children: g.map((e) => (0, h.jsxs)("div", {
							className: "flex items-baseline justify-between gap-3 py-2 border-b border-border/40 last:border-0",
							children: [(0, h.jsxs)("div", { children: [(0, h.jsx)("div", {
								className: "text-sm font-medium text-muted-foreground",
								children: e.label
							}), (0, h.jsx)("div", {
								className: "text-base font-semibold tabular-nums text-foreground break-all",
								children: b(e.id)
							})] }), (0, h.jsx)("button", {
								onClick: () => x(e.id),
								disabled: e.id === r,
								className: "palm-btn-ghost palm-pressable text-[11px] px-2.5 py-1 disabled:opacity-40",
								title: "Use this as the new input",
								children: "Use"
							})]
						}, e.id))
					}),
					(0, h.jsxs)("div", {
						className: "px-1",
						children: [(0, h.jsx)(a, {
							label: "Base",
							value: `${r} (radix ${g.find((e) => e.id === r)?.radix})`
						}), (0, h.jsx)(a, {
							label: "Decimal Value",
							value: y,
							highlight: !0
						})]
					})
				]
			})
		]
	});
}
export { y as NumberBaseCalc };
