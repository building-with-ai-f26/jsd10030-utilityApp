import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { a as r, n as i } from "./primitives-zubUpOUD.js";
import { t as a } from "./reset-button-k2Mt5cmZ.js";
import { i as o } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/stopwatch.tsx
var s = e(t(), 1), c = n();
function l(e) {
	return String(e).padStart(2, "0");
}
function u() {
	let [e, t] = s.useState(0), [n, u] = s.useState(!1), [d, f] = s.useState([]), p = s.useRef(null), m = s.useRef(0), h = s.useRef(0), g = s.useRef(() => {});
	s.useEffect(() => {
		let e = () => {
			t(h.current + (performance.now() - m.current)), p.current = requestAnimationFrame(e);
		};
		g.current = e;
	}, []);
	let _ = () => {
		n || (m.current = performance.now(), p.current = requestAnimationFrame(g.current), u(!0));
	}, v = () => {
		n && (p.current && cancelAnimationFrame(p.current), h.current = e, p.current = null, u(!1));
	}, y = () => {
		f((t) => [e, ...t].slice(0, 100));
	}, b = () => {
		p.current && cancelAnimationFrame(p.current), p.current = null, h.current = 0, t(0), u(!1), f([]);
	};
	s.useEffect(() => () => {
		p.current && cancelAnimationFrame(p.current);
	}, []);
	let x = Math.floor(e / 10), S = x % 100, C = Math.floor(x / 100), w = C % 60, T = Math.floor(C / 60), E = T % 60, D = Math.floor(T / 60), O = (e) => {
		let t = Math.floor(e / 10), n = t % 100, r = Math.floor(t / 100) % 60, i = Math.floor(t / 6e3) % 60, a = Math.floor(t / 36e4);
		return a > 0 ? `${l(a)}:${l(i)}:${l(r)}.${l(n)}` : `${l(i)}:${l(r)}.${l(n)}`;
	}, k = (e) => d[e] - (e < d.length - 1 ? d[e + 1] : 0);
	return (0, c.jsxs)(i, {
		className: "palm-page-enter p-5",
		children: [
			(0, c.jsx)(r, {
				kicker: "Personal",
				children: (0, c.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, c.jsx)(o, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Stopwatch",
						(0, c.jsx)(a, {
							onClick: b,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, c.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Precision stopwatch with lap timing. Uses performance.now() for sub-millisecond accuracy."
			}),
			(0, c.jsxs)("div", {
				"data-result-label": "Elapsed time",
				"data-result-value": `${D > 0 ? l(D) + ":" : ""}${l(E)}:${l(w)}.${l(S)}`,
				"data-result-note": `${d.length} laps`,
				className: "palm-display p-6 mb-4 text-center",
				children: [(0, c.jsxs)("div", {
					className: "text-6xl font-semibold tabular-nums tracking-tight text-foreground",
					children: [
						D > 0 ? `${l(D)}:` : "",
						l(E),
						":",
						l(w),
						(0, c.jsxs)("span", {
							className: "text-3xl text-muted-foreground",
							children: [".", l(S)]
						})
					]
				}), (0, c.jsxs)("div", {
					className: "text-xs text-muted-foreground mt-1",
					children: [
						n ? "Running" : e > 0 ? "Paused" : "Ready",
						" · ",
						d.length,
						" lap",
						d.length === 1 ? "" : "s"
					]
				})]
			}),
			(0, c.jsxs)("div", {
				className: "grid grid-cols-3 gap-2 mb-4",
				children: [
					n ? (0, c.jsx)("button", {
						onClick: v,
						className: "palm-btn-ghost palm-pressable text-sm py-2 ring-2 ring-[var(--palm-accent)]",
						children: "Pause"
					}) : (0, c.jsx)("button", {
						onClick: _,
						className: "palm-btn-ghost palm-pressable text-sm py-2 ring-2 ring-[var(--palm-accent)]",
						children: "Start"
					}),
					(0, c.jsx)("button", {
						onClick: y,
						disabled: !n,
						className: "palm-btn-ghost palm-pressable text-sm py-2 disabled:opacity-40",
						children: "Lap"
					}),
					(0, c.jsx)("button", {
						onClick: b,
						className: "palm-btn-ghost palm-pressable text-sm py-2",
						children: "Reset"
					})
				]
			}),
			d.length > 0 && (0, c.jsxs)("div", { children: [(0, c.jsx)("div", {
				className: "text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide",
				children: "Laps"
			}), (0, c.jsxs)("div", {
				className: "max-h-64 overflow-y-auto rounded-lg border border-border",
				children: [(0, c.jsxs)("div", {
					className: "grid grid-cols-3 bg-muted/50 text-[10px] font-semibold uppercase tracking-wide px-2 py-1.5 sticky top-0",
					children: [
						(0, c.jsx)("div", { children: " Lap" }),
						(0, c.jsx)("div", {
							className: "text-right",
							children: "Split"
						}),
						(0, c.jsx)("div", {
							className: "text-right",
							children: "Lap Δ"
						})
					]
				}), d.map((e, t) => (0, c.jsxs)("div", {
					className: "grid grid-cols-3 px-2 py-1.5 text-xs tabular-nums border-t border-border/50",
					children: [
						(0, c.jsxs)("div", {
							className: "font-medium",
							children: ["#", d.length - t]
						}),
						(0, c.jsx)("div", {
							className: "text-right",
							children: O(e)
						}),
						(0, c.jsx)("div", {
							className: "text-right text-muted-foreground",
							children: O(k(t))
						})
					]
				}, t))]
			})] })
		]
	});
}
export { u as StopwatchCalc };
