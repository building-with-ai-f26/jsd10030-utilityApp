import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { R as r, t as i, x as a } from "./extra-BQd2TLMK.js";
import { a as o } from "./calc-DApcuf_b.js";
import "./preferred-currency-B3-nUSZc.js";
import { a as s, i as c, n as l, r as u } from "./primitives-zubUpOUD.js";
import { t as d } from "./reset-button-k2Mt5cmZ.js";
import { f } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/jet-lag.tsx
var p = e(t(), 1), m = n(), h = "Custom timezones", g = Array.from(new Set(i.map((e) => e.tz))).sort();
function _(e) {
	let t = i.find((t) => t.tz === e);
	return t ? `${t.city}, ${t.country} (${e})` : e;
}
function v() {
	let [e, t] = p.useState("America/New_York"), [n, i] = p.useState("Asia/Tokyo"), v = () => {
		t("America/New_York"), i("Asia/Tokyo");
	}, y = a(e, n), b = y.direction === "east" ? "Eastbound · arrive later in the day" : y.direction === "west" ? "Westbound · arrive earlier in the day" : "No change", x = [];
	if (y.absHours > 0) {
		let e = y.direction === "east" ? "earlier" : "later";
		for (let t = 1; t <= y.recoveryDays; t++) {
			let n = Math.min(t * 1, Math.ceil(y.absHours));
			x.push({
				day: t,
				tip: `Shift sleep/wake ~${n}h ${e} than usual.`
			});
		}
	}
	let S = r(e), C = r(n);
	return (0, m.jsxs)(l, {
		className: "palm-page-enter p-5",
		children: [
			(0, m.jsx)(s, {
				kicker: "Travel",
				children: (0, m.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, m.jsx)(f, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Jet Lag Calculator",
						(0, m.jsx)(d, {
							onClick: v,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, m.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Estimate the timezone gap, recovery time, and a day-by-day sleep-adjustment plan."
			}),
			(0, m.jsxs)("div", {
				className: "space-y-3",
				children: [(0, m.jsxs)("label", {
					className: "block",
					children: [(0, m.jsx)("div", {
						className: "text-sm font-medium mb-1.5",
						children: "From Timezone"
					}), (0, m.jsx)("select", {
						value: e,
						onChange: (e) => t(e.target.value),
						className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
						children: (0, m.jsx)("optgroup", {
							label: h,
							children: g.map((e) => (0, m.jsx)("option", {
								value: e,
								children: _(e)
							}, e))
						})
					})]
				}), (0, m.jsxs)("label", {
					className: "block",
					children: [(0, m.jsx)("div", {
						className: "text-sm font-medium mb-1.5",
						children: "To Timezone"
					}), (0, m.jsx)("select", {
						value: n,
						onChange: (e) => i(e.target.value),
						className: "palm-input w-full h-11 px-3 py-2 text-base font-medium",
						children: (0, m.jsx)("optgroup", {
							label: h,
							children: g.map((e) => (0, m.jsx)("option", {
								value: e,
								children: _(e)
							}, e))
						})
					})]
				})]
			}),
			(0, m.jsxs)("div", {
				className: "mt-5",
				children: [(0, m.jsx)(u, {
					label: "Jet Lag",
					value: `${y.diffHours >= 0 ? "+" : ""}${o(y.diffHours, 1)}h`,
					sub: b
				}), (0, m.jsxs)("div", {
					className: "px-1",
					children: [
						(0, m.jsx)(c, {
							label: "From Offset",
							value: `UTC${S >= 0 ? "+" : ""}${o(S / 60, 1)}h`
						}),
						(0, m.jsx)(c, {
							label: "To Offset",
							value: `UTC${C >= 0 ? "+" : ""}${o(C / 60, 1)}h`
						}),
						(0, m.jsx)(c, {
							label: "Timezone Gap",
							value: `${o(y.absHours, 1)}h`,
							sub: b,
							highlight: !0
						}),
						(0, m.jsx)(c, {
							label: "Recovery Days",
							value: `${y.recoveryDays} day${y.recoveryDays === 1 ? "" : "s"}`,
							highlight: !0
						})
					]
				})]
			}),
			x.length > 0 && (0, m.jsxs)("div", {
				className: "mt-4",
				children: [
					(0, m.jsx)("div", {
						className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2",
						children: "Adjustment Schedule"
					}),
					(0, m.jsx)("div", {
						className: "space-y-1.5",
						children: x.map((e) => (0, m.jsxs)("div", {
							className: "palm-btn-ghost px-3 py-2 flex items-center gap-3 text-sm",
							children: [(0, m.jsxs)("span", {
								className: "text-[11px] font-semibold text-muted-foreground tabular-nums shrink-0",
								children: ["Day ", e.day]
							}), (0, m.jsx)("span", {
								className: "text-sm",
								children: e.tip
							})]
						}, e.day))
					}),
					(0, m.jsx)("p", {
						className: "text-[11px] text-muted-foreground/70 mt-2 leading-relaxed",
						children: "Tip: get morning sunlight in your destination, stay hydrated, and avoid caffeine close to the local bedtime."
					})
				]
			})
		]
	});
}
export { v as JetLagCalc };
