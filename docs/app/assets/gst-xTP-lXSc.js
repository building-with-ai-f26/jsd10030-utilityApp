import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-DGTr9x7_.js";
import { _ as i, g as a, i as o, o as s, t as c, v as l } from "./calc-DSVK-0NG.js";
import { t as u } from "./preferred-currency-BU8HbZPm.js";
import { a as d, i as f, n as p, r as m, t as h } from "./primitives-DI4pWGX-.js";
import { t as g } from "./currency-select-Bn2qFe7S.js";
import { t as _ } from "./reset-button-CpJ9VLeL.js";
import { j as v } from "./catalog-DT7u2GeG.js";
var y = v("receipt", [
	["path", {
		d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",
		key: "q3az6g"
	}],
	["path", {
		d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",
		key: "1h4pet"
	}],
	["path", {
		d: "M12 17.5v-11",
		key: "1jc1ny"
	}]
]), b = e(n(), 1), x = r(), S = [
	0,
	3,
	5,
	8,
	12,
	18,
	25,
	28
], C = "calc-gst-mode", w = ["add", "extract"];
function T() {
	let [e, n] = b.useState("1000"), [r, v] = b.useState("18"), [T, D] = b.useState(() => {
		if (typeof window > "u") return "add";
		try {
			let e = t.getItem(C);
			return e && w.includes(e) ? e : "add";
		} catch {
			return "add";
		}
	});
	b.useEffect(() => {
		try {
			t.setItem(C, T);
		} catch {}
	}, [T]);
	let [O, k] = b.useState(() => u("USD")), A = () => {
		n("1000"), v("18"), D("add"), k(u("USD"));
	}, j, M, N;
	if (T === "add") {
		let t = c(s(e), s(r));
		j = s(e), M = t.tax, N = t.total;
	} else {
		let t = o(s(e), s(r));
		j = t.amount, M = t.tax, N = s(e);
	}
	return (0, x.jsxs)(p, {
		className: "palm-page-enter p-5",
		children: [
			(0, x.jsx)(d, {
				kicker: "Tax",
				children: (0, x.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, x.jsx)(y, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"GST / VAT Calculator",
						(0, x.jsx)(_, {
							onClick: A,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, x.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Add tax to a base amount, or extract tax from a tax-inclusive total."
			}),
			(0, x.jsxs)("div", {
				className: "grid grid-cols-2 gap-1.5 mb-4",
				children: [(0, x.jsx)("button", {
					onClick: () => D("add"),
					className: "palm-btn-ghost palm-pressable text-sm py-2 px-3 " + (T === "add" ? "ring-2 ring-[var(--palm-accent)]" : ""),
					children: "Add Tax"
				}), (0, x.jsx)("button", {
					onClick: () => D("extract"),
					className: "palm-btn-ghost palm-pressable text-sm py-2 px-3 " + (T === "extract" ? "ring-2 ring-[var(--palm-accent)]" : ""),
					children: "Extract Tax"
				})]
			}),
			(0, x.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, x.jsx)(h, {
						label: T === "add" ? "Net Amount" : "Gross Amount",
						prefix: i(O),
						flag: a(O),
						value: e,
						onChange: n,
						hint: T === "add" ? "Before tax" : "Tax-inclusive"
					}),
					(0, x.jsxs)("div", { children: [
						(0, x.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [(0, x.jsx)("span", {
								className: "text-sm font-medium",
								children: "Tax Rate"
							}), (0, x.jsxs)("span", {
								className: "text-[11px] text-muted-foreground tabular-nums",
								children: [r, "%"]
							})]
						}),
						(0, x.jsx)("div", {
							className: "grid grid-cols-4 gap-1.5 mb-2",
							children: S.map((e) => (0, x.jsxs)("button", {
								onClick: () => v(String(e)),
								className: "palm-btn-ghost palm-pressable text-xs py-1.5 " + (s(r) === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: [e, "%"]
							}, e))
						}),
						(0, x.jsx)(h, {
							label: "",
							value: r,
							onChange: v,
							suffix: "%"
						})
					] }),
					(0, x.jsx)(g, {
						value: O,
						onChange: k
					})
				]
			}),
			(0, x.jsxs)("div", {
				className: "mt-5",
				children: [(0, x.jsx)(m, {
					label: T === "add" ? "Gross Total" : "Net Amount",
					value: l(T === "add" ? N : j, O),
					sub: `${T === "add" ? "Including" : "Excluding"} ${r}% tax`
				}), (0, x.jsxs)("div", {
					className: "px-1",
					children: [
						(0, x.jsx)(f, {
							label: "Base Amount",
							value: l(j, O)
						}),
						(0, x.jsx)(f, {
							label: "Tax Amount",
							value: l(M, O),
							highlight: !0
						}),
						(0, x.jsx)(f, {
							label: "Gross Total",
							value: l(N, O)
						}),
						(0, x.jsx)(f, {
							label: "Effective Rate",
							value: `${E(s(r), 2)}%`
						})
					]
				})]
			})
		]
	});
}
function E(e, t = 2) {
	return isFinite(e) ? new Intl.NumberFormat(void 0, { maximumFractionDigits: t }).format(e) : "0";
}
export { T as GstCalc };
