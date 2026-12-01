import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { D as r, K as i, O as a, U as o, W as s } from "./extra-J_5CuJn_.js";
import { a as c, i as l, n as u } from "./primitives-DI4pWGX-.js";
import { n as d, t as f } from "./reset-button-CpJ9VLeL.js";
import { j as p } from "./catalog-DT7u2GeG.js";
import { t as m } from "./calendar-clock-J7ks6rqc.js";
var h = p("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]), g = p("moon", [["path", {
	d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
	key: "a7tn18"
}]]), _ = p("navigation", [["polygon", {
	points: "3 11 22 2 13 21 11 13 3 11",
	key: "1ltx0t"
}]]), v = e(t(), 1), y = n();
function b({ phaseFraction: e, size: t = 120 }) {
	let n = Math.cos(2 * Math.PI * e), r = t / 2 * Math.abs(n), i = e < .5, a = t / 2, o = a, s = a, c = e > .25 && e < .75 ? i ? 1 : -1 : i ? -1 : 1, l = +!i, u = c > 0 ? 0 : 1, d = [
		`M ${o} ${s - a}`,
		`A ${a} ${a} 0 0 ${l} ${o} ${s + a}`,
		`A ${r} ${a} 0 0 ${u} ${o} ${s - a}`,
		"Z"
	].join(" ");
	return (0, y.jsxs)("svg", {
		width: t,
		height: t,
		viewBox: `0 0 ${t} ${t}`,
		className: "block",
		style: { filter: "drop-shadow(0 0 12px rgba(42, 168, 224, 0.4))" },
		"aria-label": `Moon phase: ${Math.round(e * 100)}% illuminated`,
		role: "img",
		children: [
			(0, y.jsx)("circle", {
				cx: o,
				cy: s,
				r: a,
				fill: "#1a1f28",
				stroke: "#2aa8e0",
				strokeWidth: "1.5",
				opacity: "0.95"
			}),
			(0, y.jsx)("circle", {
				cx: o,
				cy: s,
				r: a * .7,
				fill: "#222831",
				opacity: "0.5"
			}),
			(0, y.jsx)("path", {
				d,
				fill: "url(#moonGradient)"
			}),
			(0, y.jsx)("circle", {
				cx: o + (i ? a * .3 : -a * .3),
				cy: s - a * .2,
				r: a * .08,
				fill: "#d4d4d4",
				opacity: "0.3"
			}),
			(0, y.jsx)("circle", {
				cx: o + (i ? a * .1 : -a * .1),
				cy: s + a * .25,
				r: a * .06,
				fill: "#d4d4d4",
				opacity: "0.25"
			}),
			(0, y.jsx)("circle", {
				cx: o + (i ? a * .4 : -a * .4),
				cy: s + a * .1,
				r: a * .05,
				fill: "#d4d4d4",
				opacity: "0.2"
			}),
			(0, y.jsx)("defs", { children: (0, y.jsxs)("radialGradient", {
				id: "moonGradient",
				cx: "40%",
				cy: "35%",
				r: "65%",
				children: [
					(0, y.jsx)("stop", {
						offset: "0%",
						stopColor: "#fdfaf0"
					}),
					(0, y.jsx)("stop", {
						offset: "60%",
						stopColor: "#f0ead0"
					}),
					(0, y.jsx)("stop", {
						offset: "100%",
						stopColor: "#c8be9e"
					})
				]
			}) })
		]
	});
}
function x(e) {
	return e ? e.toLocaleTimeString(void 0, {
		hour: "2-digit",
		minute: "2-digit"
	}) : "—";
}
function S(e) {
	return e < 1 ? `${Math.round(e * 24)} hours` : `${e.toFixed(1)} days`;
}
function C(e) {
	return e.toLocaleDateString(void 0, {
		month: "short",
		day: "numeric"
	});
}
function w() {
	let [e, t] = v.useState(new Date()), [n, p] = v.useState(null), [w, E] = v.useState("idle"), [D, O] = v.useState(null);
	v.useEffect(() => {
		let e = Intl.DateTimeFormat().resolvedOptions().timeZone, n = o(e), r = s();
		p({
			lat: n,
			lon: r,
			source: "timezone",
			label: e
		});
		let i = setInterval(() => t(new Date()), 6e4);
		return () => clearInterval(i);
	}, []);
	let k = v.useMemo(() => r(e), [e]), A = v.useMemo(() => n ? a(e, n.lat, n.lon) : null, [e, n]), j = v.useMemo(() => i(e, 6), [e]);
	function M() {
		d("tap"), t(new Date());
	}
	function N() {
		d("tap"), typeof navigator < "u" && navigator.geolocation && (E("loading"), O(null), navigator.geolocation.getCurrentPosition((e) => {
			d("success"), p({
				lat: e.coords.latitude,
				lon: e.coords.longitude,
				source: "gps",
				label: `${e.coords.latitude.toFixed(2)}°, ${e.coords.longitude.toFixed(2)}°`
			}), E("ok");
		}, (e) => {
			E("denied"), O(e.message), d("error");
		}, {
			enableHighAccuracy: !0,
			timeout: 1e4,
			maximumAge: 0
		}));
	}
	let P = (k.illumination * 100).toFixed(1), F = n && n.lat < 0 ? " (Southern Hemisphere — phase appears mirrored)" : "";
	return (0, y.jsxs)(u, {
		className: "palm-page-enter p-5",
		children: [
			(0, y.jsx)(c, {
				kicker: "Astronomy",
				children: (0, y.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, y.jsx)(g, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Moon Phase",
						(0, y.jsx)(f, {
							onClick: M,
							className: "ml-auto -mr-2",
							label: "Refresh now"
						})
					]
				})
			}),
			(0, y.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "See the moon phase for your timezone. Choose Use GPS for a more precise location."
			}),
			(0, y.jsxs)("div", {
				className: "mb-4 flex items-center gap-2 text-xs",
				children: [
					(0, y.jsx)(h, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" }),
					w === "loading" && (0, y.jsx)("span", {
						className: "text-muted-foreground",
						children: "Detecting location…"
					}),
					w === "ok" && n && (0, y.jsxs)("span", {
						className: "text-[var(--palm-green)]",
						children: [
							"GPS: ",
							n.label,
							(0, y.jsxs)("span", {
								className: "text-muted-foreground ml-1",
								children: [
									"· ",
									n.lat.toFixed(1),
									"°, ",
									n.lon.toFixed(1),
									"°"
								]
							})
						]
					}),
					(w === "denied" || w === "error" || w === "idle") && n && (0, y.jsxs)(y.Fragment, { children: [(0, y.jsxs)("span", {
						className: "text-muted-foreground",
						children: [
							"Timezone: ",
							n.label,
							(0, y.jsxs)("span", {
								className: "ml-1 opacity-70",
								children: [
									"· ",
									n.lat.toFixed(1),
									"°, ",
									n.lon.toFixed(1),
									"° (approx)"
								]
							})
						]
					}), w === "denied" && (0, y.jsxs)("button", {
						onClick: N,
						className: "ml-auto palm-btn-ghost palm-pressable h-7 px-2 flex items-center gap-1 text-[11px] font-medium",
						children: [(0, y.jsx)(_, { className: "w-3 h-3" }), " Use GPS"]
					})] })
				]
			}),
			D && (0, y.jsx)("div", {
				className: "mb-3 text-[11px] text-amber-500/80",
				children: D
			}),
			(0, y.jsxs)("div", {
				className: "flex items-center gap-4 mb-4",
				children: [(0, y.jsx)("div", {
					className: "shrink-0 pt-2 pl-1",
					children: (0, y.jsx)(b, {
						phaseFraction: k.phaseFraction,
						size: 120
					})
				}), (0, y.jsxs)("div", {
					className: "flex-1 min-w-0",
					children: [
						(0, y.jsx)("div", {
							className: "palm-kicker text-[10px] font-semibold mb-1",
							children: "CURRENT PHASE"
						}),
						(0, y.jsx)("div", {
							"data-result-label": "Moon phase",
							"data-result-value": k.phaseName,
							className: "text-2xl font-semibold leading-tight",
							children: k.phaseName
						}),
						(0, y.jsxs)("div", {
							className: "text-sm text-muted-foreground mt-1",
							children: [
								P,
								"% illuminated · age ",
								k.age.toFixed(1),
								" days"
							]
						}),
						(0, y.jsxs)("div", {
							className: "text-[11px] text-muted-foreground/70 mt-0.5",
							children: [k.isWaxing ? "Waxing" : "Waning", F]
						})
					]
				})]
			}),
			(0, y.jsxs)("div", {
				className: "px-1",
				children: [
					(0, y.jsx)(l, {
						label: "Illumination",
						value: `${P}%`,
						highlight: !0
					}),
					(0, y.jsx)(l, {
						label: "Moon Age",
						value: `${k.age.toFixed(1)} days`,
						sub: "Days since last new moon"
					}),
					(0, y.jsx)(l, {
						label: "Phase Progress",
						value: `${(k.phaseFraction * 100).toFixed(1)}%`,
						sub: "Of the 29.53-day synodic cycle"
					}),
					(0, y.jsx)(l, {
						label: "Next New Moon",
						value: S(k.daysToNewMoon),
						sub: "Darkest sky — best for stargazing"
					}),
					(0, y.jsx)(l, {
						label: "Next Full Moon",
						value: S(k.daysToFullMoon),
						highlight: !0,
						sub: "Brightest — rises at sunset"
					}),
					A && A.isVisible && (0, y.jsxs)(y.Fragment, { children: [(0, y.jsx)(l, {
						label: "Moonrise",
						value: x(A.rise),
						sub: "Approximate local time"
					}), (0, y.jsx)(l, {
						label: "Moonset",
						value: x(A.set),
						sub: "Approximate local time"
					})] }),
					A && !A.isVisible && (0, y.jsx)(l, {
						label: "Moonrise / Set",
						value: "—",
						sub: "Moon may not rise/set at this latitude today"
					})
				]
			}),
			(0, y.jsxs)("div", {
				className: "mt-5",
				children: [(0, y.jsxs)("div", {
					className: "flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide",
					children: [(0, y.jsx)(m, { className: "w-3.5 h-3.5" }), " Upcoming Phases"]
				}), (0, y.jsx)("div", {
					className: "rounded-lg border border-border overflow-hidden",
					children: j.map((e, t) => (0, y.jsxs)("div", {
						className: "flex items-center gap-3 px-3 py-2.5 " + (t > 0 ? "border-t border-border/40" : ""),
						children: [
							(0, y.jsx)("div", {
								className: "shrink-0",
								children: (0, y.jsx)(T, { phaseName: e.name })
							}),
							(0, y.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [(0, y.jsx)("div", {
									className: "text-sm font-semibold",
									children: e.name
								}), (0, y.jsx)("div", {
									className: "text-[11px] text-muted-foreground truncate",
									children: e.description
								})]
							}),
							(0, y.jsxs)("div", {
								className: "text-right shrink-0",
								children: [(0, y.jsx)("div", {
									className: "text-sm font-medium tabular-nums",
									children: C(e.date)
								}), (0, y.jsx)("div", {
									className: "text-[11px] text-muted-foreground tabular-nums",
									children: e.date.toLocaleTimeString(void 0, {
										hour: "2-digit",
										minute: "2-digit"
									})
								})]
							})
						]
					}, t))
				})]
			})
		]
	});
}
function T({ phaseName: e }) {
	let t = {
		"New Moon": 0,
		"Waxing Crescent": .125,
		"First Quarter": .25,
		"Waxing Gibbous": .375,
		"Full Moon": .5,
		"Waning Gibbous": .625,
		"Last Quarter": .75,
		"Waning Crescent": .875
	}[e];
	return (0, y.jsx)(b, {
		phaseFraction: t,
		size: 28
	});
}
export { w as MoonPhaseCalc };
