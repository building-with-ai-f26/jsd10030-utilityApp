import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { n as r } from "./extra-BQd2TLMK.js";
import { a as i, g as a, h as o, m as s, o as c } from "./calc-DApcuf_b.js";
import { t as l } from "./preferred-currency-B3-nUSZc.js";
import { a as u, i as d, n as f, r as p, t as m } from "./primitives-zubUpOUD.js";
import { t as h } from "./currency-select-DJD2MjQR.js";
import { t as g } from "./reset-button-k2Mt5cmZ.js";
import { j as _ } from "./catalog-DuOJtshF.js";
var v = _("hand-coins", [
	["path", {
		d: "M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17",
		key: "geh8rc"
	}],
	["path", {
		d: "m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9",
		key: "1fto5m"
	}],
	["path", {
		d: "m2 16 6 6",
		key: "1pfhp9"
	}],
	["circle", {
		cx: "16",
		cy: "9",
		r: "2.9",
		key: "1n0dlu"
	}],
	["circle", {
		cx: "6",
		cy: "5",
		r: "3",
		key: "151irh"
	}]
]), y = e(t(), 1), b = n(), x = {
	expected: "Expected",
	common: "Common",
	optional: "Optional",
	service_included: "Service Included",
	not_expected: "Not Expected"
}, S = {
	expected: "text-amber-500",
	common: "text-emerald-600",
	optional: "text-muted-foreground",
	service_included: "text-blue-500",
	not_expected: "text-rose-500"
}, C = [
	10,
	25,
	50,
	75,
	100,
	150,
	200,
	250
];
function w() {
	let [e, t] = y.useState("US"), [n, _] = y.useState(""), [w, T] = y.useState(""), E = w || "18", [D, O] = y.useState(() => l("USD")), k = () => {
		t("US"), _(""), T(""), O(l("USD"));
	}, A = r.find((t) => t.code === e) ?? r[0], j = c(n), M = j * c(E) / 100, N = j + M;
	return (0, b.jsxs)(f, {
		className: "palm-page-enter p-5 tipping-fields",
		children: [
			(0, b.jsx)(u, {
				kicker: "Travel",
				children: (0, b.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, b.jsx)(v, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Tipping Guide",
						(0, b.jsx)(g, {
							onClick: k,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, b.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Find out what to tip in 30 popular countries, then size the tip and total for your bill."
			}),
			(0, b.jsxs)("label", {
				className: "block mb-3",
				children: [(0, b.jsx)("div", {
					className: "text-sm font-medium mb-1.5",
					children: "Country"
				}), (0, b.jsx)("select", {
					value: e,
					onChange: (e) => t(e.target.value),
					className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
					children: r.map((e) => (0, b.jsx)("option", {
						value: e.code,
						children: e.country
					}, e.code))
				})]
			}),
			(0, b.jsxs)("div", {
				className: "palm-btn-ghost px-3 py-3 mb-4",
				children: [
					(0, b.jsxs)("div", {
						className: "flex items-baseline justify-between mb-1",
						children: [(0, b.jsx)("div", {
							className: "text-sm font-semibold",
							children: A.country
						}), (0, b.jsx)("div", {
							className: "text-xs font-semibold " + (S[A.custom] ?? ""),
							children: x[A.custom]
						})]
					}),
					(0, b.jsx)("div", {
						className: "text-sm tabular-nums",
						children: A.rateRange ? `Typical tip ${i(A.rateRange[0], 0)}–${i(A.rateRange[1], 0)}%` : "No percentage tip expected"
					}),
					(0, b.jsx)("p", {
						className: "text-[11px] text-muted-foreground leading-relaxed mt-1",
						children: A.notes
					})
				]
			}),
			(0, b.jsx)("div", {
				className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2",
				children: "Bill Calculator"
			}),
			(0, b.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, b.jsx)(m, {
						label: "Bill Amount",
						prefix: o(D),
						flag: s(D),
						value: n,
						placeholder: "0.00",
						onChange: _
					}),
					(0, b.jsxs)("div", { children: [
						(0, b.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [(0, b.jsx)("span", {
								className: "text-sm font-medium",
								children: "Tip %"
							}), (0, b.jsx)("button", {
								onClick: () => {
									if (A.rateRange) {
										let e = (A.rateRange[0] + A.rateRange[1]) / 2;
										T(String(Math.round(e * 10) / 10));
									} else T("0");
								},
								className: "text-[11px] palm-btn-ghost palm-pressable px-2 py-0.5 text-[var(--palm-accent)]",
								title: "Apply this country's typical tip",
								children: "Use country rate"
							})]
						}),
						(0, b.jsx)("div", {
							className: "grid grid-cols-4 gap-1.5 mb-2",
							children: C.map((e) => (0, b.jsxs)("button", {
								onClick: () => T(String(e)),
								className: "palm-btn-ghost palm-pressable text-xs py-1.5 " + (c(E) === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: [e, "%"]
							}, e))
						}),
						(0, b.jsx)(m, {
							label: "Custom tip",
							placeholder: "18",
							value: w,
							onChange: T,
							suffix: "%"
						})
					] }),
					(0, b.jsx)(h, {
						value: D,
						onChange: O
					})
				]
			}),
			n.trim() ? (0, b.jsxs)("div", {
				className: "mt-5",
				children: [(0, b.jsx)(p, {
					label: "Total (with tip)",
					value: a(N, D),
					sub: `Tip ${a(M, D)} on ${a(j, D)}`
				}), (0, b.jsxs)("div", {
					className: "px-1",
					children: [
						(0, b.jsx)(d, {
							label: "Country",
							value: A.country
						}),
						(0, b.jsx)(d, {
							label: "Custom",
							value: x[A.custom]
						}),
						(0, b.jsx)(d, {
							label: "Expected Range",
							value: A.rateRange ? `${i(A.rateRange[0], 0)}–${i(A.rateRange[1], 0)}%` : "—"
						}),
						(0, b.jsx)(d, {
							label: "Bill",
							value: a(j, D)
						}),
						(0, b.jsx)(d, {
							label: "Tip",
							value: `${a(M, D)} (${i(c(E), 2)}%)`,
							highlight: !0
						}),
						(0, b.jsx)(d, {
							label: "Total",
							value: a(N, D),
							highlight: !0
						})
					]
				})]
			}) : (0, b.jsx)("p", {
				className: "mt-5 text-sm text-muted-foreground",
				children: "Enter a bill amount to see your result."
			})
		]
	});
}
export { w as TippingGuideCalc };
