import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { a as r, n as i, t as a } from "./primitives-DI4pWGX-.js";
import { t as o } from "./reset-button-CpJ9VLeL.js";
import { i as s } from "./catalog-DT7u2GeG.js";
// catalog/components/calculators/pomodoro-timer.tsx
var c = e(t(), 1), l = n();
function u(e) {
	return String(e).padStart(2, "0");
}
function d(e, t, n) {
	let r = e.createOscillator(), i = e.createGain();
	r.type = "sine", r.frequency.value = t;
	let a = e.currentTime;
	i.gain.setValueAtTime(0, a), i.gain.linearRampToValueAtTime(.18, a + .05), i.gain.setValueAtTime(.18, a + n - .2), i.gain.linearRampToValueAtTime(0, a + n), r.connect(i).connect(e.destination), r.start(a), r.stop(a + n);
}
function f() {
	let [e, t] = c.useState("25"), [n, f] = c.useState("5"), [p, m] = c.useState("work"), [h, g] = c.useState(1500), [_, v] = c.useState(!1), [y, b] = c.useState(0), x = c.useRef(null), S = c.useRef(null), C = () => {
		if (typeof window > "u") return null;
		if (!x.current) {
			let e = window.AudioContext ?? window.webkitAudioContext;
			e && (x.current = new e());
		}
		return x.current;
	}, w = (t) => Number(t === "work" ? e : n) * 60;
	c.useEffect(() => {
		_ || g(w(p));
	}, [
		e,
		n,
		p,
		_
	]), c.useEffect(() => {
		if (!_) S.current &&= (clearInterval(S.current), null);
		else return S.current = setInterval(() => {
			g((e) => {
				if (e > 1) return e - 1;
				let t = C();
				t && (t.state === "suspended" && t.resume(), d(t, 880, 1.5));
				let n = p === "work" ? "break" : "work";
				return p === "work" && b((e) => e + 1), m(n), w(n);
			});
		}, 1e3), () => {
			S.current &&= (clearInterval(S.current), null);
		};
	}, [
		_,
		p,
		e,
		n
	]), c.useEffect(() => () => {
		S.current && clearInterval(S.current), x.current &&= (x.current.close().catch(() => {}), null);
	}, []);
	let T = () => {
		if (!_) {
			let e = C();
			e && e.state === "suspended" && e.resume().catch(() => {});
		}
		v((e) => !e);
	}, E = () => {
		v(!1), m("work"), g(Number(e) * 60), b(0);
	}, D = Math.floor(h / 60), O = h % 60;
	return (0, l.jsxs)(i, {
		className: "palm-page-enter p-5",
		children: [
			(0, l.jsx)(r, {
				kicker: "Personal",
				children: (0, l.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, l.jsx)(s, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Pomodoro Timer",
						(0, l.jsx)(o, {
							onClick: E,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, l.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Work / break cycles with a soft chime at each transition. Set the durations, hit Start, and stay focused."
			}),
			(0, l.jsx)("div", {
				className: "flex justify-center mb-4",
				children: (0, l.jsxs)("div", {
					className: "text-[10px] font-semibold uppercase tracking-wide text-muted-foreground",
					children: [
						p === "work" ? "Focus" : "Break",
						" · cycle ",
						y + 1
					]
				})
			}),
			(0, l.jsxs)("div", {
				"data-result-label": "Time remaining",
				"data-result-value": `${u(D)}:${u(O)}`,
				"data-result-note": `${p === "work" ? "Focus" : "Break"} · cycle ${y + 1}`,
				className: "palm-display p-6 mb-4 text-center",
				children: [(0, l.jsxs)("div", {
					className: "text-6xl font-semibold tabular-nums tracking-tight text-foreground",
					children: [
						u(D),
						":",
						u(O)
					]
				}), (0, l.jsxs)("div", {
					className: "text-xs text-muted-foreground mt-1",
					children: [
						_ ? "Running" : "Paused",
						" · ",
						y,
						" completed cycles"
					]
				})]
			}),
			(0, l.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 mb-4",
				children: [(0, l.jsx)("button", {
					onClick: T,
					className: "palm-btn-ghost palm-pressable text-sm py-2 ring-2 ring-[var(--palm-accent)]",
					children: _ ? "Pause" : "Start"
				}), (0, l.jsx)("button", {
					onClick: E,
					className: "palm-btn-ghost palm-pressable text-sm py-2",
					children: "Reset"
				})]
			}),
			(0, l.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [(0, l.jsx)(a, {
					label: "Work Duration",
					suffix: "min",
					value: e,
					onChange: (e) => {
						t(e), p === "work" && !_ && g(Number(e) * 60);
					}
				}), (0, l.jsx)(a, {
					label: "Break Duration",
					suffix: "min",
					value: n,
					onChange: (e) => {
						f(e), p === "break" && !_ && g(Number(e) * 60);
					}
				})]
			})
		]
	});
}
export { f as PomodoroTimerCalc };
