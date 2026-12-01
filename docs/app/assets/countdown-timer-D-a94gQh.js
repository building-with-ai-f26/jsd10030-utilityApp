import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { a as r, n as i, t as a } from "./primitives-DI4pWGX-.js";
import { t as o } from "./reset-button-CpJ9VLeL.js";
import { t as s } from "./clock-FdfjdgG3.js";
// catalog/components/calculators/countdown-timer.tsx
var c = e(t(), 1), l = n();
function u(e) {
	return String(e).padStart(2, "0");
}
function d(e) {
	let t = .25;
	for (let n = 0; n < 10; n++) {
		let r = e.currentTime + n * .5, i = e.createOscillator(), a = e.createGain();
		i.type = "sine", i.frequency.value = 880, a.gain.setValueAtTime(0, r), a.gain.linearRampToValueAtTime(.18, r + .02), a.gain.setValueAtTime(.18, r + t - .03), a.gain.linearRampToValueAtTime(0, r + t), i.connect(a).connect(e.destination), i.start(r), i.stop(r + t);
		let o = e.createOscillator(), s = e.createGain();
		o.type = "sine", o.frequency.value = 660, s.gain.setValueAtTime(0, r), s.gain.linearRampToValueAtTime(.14, r + .02), s.gain.setValueAtTime(.14, r + t - .03), s.gain.linearRampToValueAtTime(0, r + t), o.connect(s).connect(e.destination), o.start(r), o.stop(r + t);
	}
}
function f() {
	let [e, t] = c.useState("5"), [n, f] = c.useState("0"), [p, m] = c.useState(300), [h, g] = c.useState(!1), [_, v] = c.useState(!1), y = c.useRef(null), b = c.useRef(null), x = () => {
		if (typeof window > "u") return null;
		if (!y.current) {
			let e = window.AudioContext ?? window.webkitAudioContext;
			e && (y.current = new e());
		}
		return y.current;
	}, S = Math.max(0, Math.round(Number(e) * 60 + Number(n)));
	c.useEffect(() => {
		h || (m(S > 0 ? S : 0), v(!1));
	}, [e, n]), c.useEffect(() => {
		if (h) return b.current = setInterval(() => {
			m((e) => {
				if (e > 1) return e - 1;
				let t = x();
				return t && (t.state === "suspended" && t.resume().catch(() => {}), d(t)), typeof navigator < "u" && navigator.vibrate && navigator.vibrate([
					200,
					100,
					200,
					100,
					200,
					100,
					200,
					100,
					200
				]), g(!1), v(!0), 0;
			});
		}, 1e3), () => {
			b.current &&= (clearInterval(b.current), null);
		};
	}, [h]), c.useEffect(() => () => {
		b.current && clearInterval(b.current), y.current &&= (y.current.close().catch(() => {}), null);
	}, []);
	let C = () => {
		if (_) {
			if (v(!1), m(S > 0 ? S : 0), S > 0) {
				let e = x();
				e && e.state === "suspended" && e.resume().catch(() => {}), g(!0);
			}
		} else if (h) g(!1);
		else {
			let e = x();
			e && e.state === "suspended" && e.resume().catch(() => {}), p === 0 && m(S), g(!0);
		}
	}, w = () => {
		b.current && clearInterval(b.current), g(!1), v(!1), m(S > 0 ? S : 0);
	}, T = Math.floor(p / 60), E = p % 60;
	return (0, l.jsxs)(i, {
		className: "palm-page-enter p-5",
		children: [
			(0, l.jsx)(r, {
				kicker: "Personal",
				children: (0, l.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, l.jsx)(s, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Countdown Timer",
						(0, l.jsx)(o, {
							onClick: w,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, l.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "A simple MM:SS countdown. When it hits zero, a pulsing alarm sounds for 5 seconds."
			}),
			(0, l.jsxs)("div", {
				"data-result-label": "Time remaining",
				"data-result-value": `${u(T)}:${u(E)}`,
				"data-result-note": _ ? "Finished" : h ? "Running" : "Paused",
				className: "palm-display p-6 mb-4 text-center",
				children: [(0, l.jsxs)("div", {
					className: "text-6xl font-semibold tabular-nums tracking-tight text-foreground",
					children: [
						u(T),
						":",
						u(E)
					]
				}), (0, l.jsx)("div", {
					className: "text-xs text-muted-foreground mt-1",
					children: _ ? "Time's up!" : h ? "Counting down…" : p === 0 ? "Ready" : "Paused"
				})]
			}),
			(0, l.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 mb-4",
				children: [(0, l.jsx)("button", {
					onClick: C,
					disabled: _ && S === 0,
					className: "palm-btn-ghost palm-pressable text-sm py-2 ring-2 ring-[var(--palm-accent)] disabled:opacity-40",
					children: _ ? "Restart" : h ? "Pause" : "Start"
				}), (0, l.jsx)("button", {
					onClick: w,
					className: "palm-btn-ghost palm-pressable text-sm py-2",
					children: "Reset"
				})]
			}),
			(0, l.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [(0, l.jsx)(a, {
					label: "Minutes",
					suffix: "min",
					value: e,
					onChange: t
				}), (0, l.jsx)(a, {
					label: "Seconds",
					suffix: "sec",
					value: n,
					onChange: f
				})]
			}),
			_ && (0, l.jsx)("div", {
				className: "mt-4 text-sm text-[var(--palm-accent-bright)] text-center font-semibold",
				children: "⏰ Time's up!"
			})
		]
	});
}
export { f as CountdownTimerCalc };
