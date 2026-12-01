import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { j as r } from "./catalog-DNQ9JyP7.js";
var i = r("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]), a = r("rotate-ccw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]), o = e(t(), 1), s = {
	tap: 8,
	soft: 5,
	success: [
		10,
		20,
		10
	],
	warning: [
		12,
		30,
		12
	],
	error: [
		15,
		40,
		15,
		40,
		15
	],
	select: 6
}, c = !0;
function l(e = "tap") {
	if (!c || typeof window > "u") return;
	let t = navigator;
	if (typeof t.vibrate == "function") try {
		t.vibrate(s[e]);
	} catch {}
}
// catalog/components/palm/reset-button.tsx
var u = n();
function d({ onClick: e, className: t, label: n = "Reset to defaults", confirmOnHold: r = !1, holdMs: s = 600 }) {
	let [c, d] = o.useState(!1), [f, p] = o.useState(!1), m = o.useRef(null), h = o.useCallback(() => {
		m.current &&= (clearTimeout(m.current), null), d(!1);
	}, []), g = o.useCallback(() => {
		r ? (d(!0), m.current = setTimeout(() => {
			p(!0), l("success"), e(), setTimeout(() => {
				p(!1), d(!1);
			}, 350);
		}, s)) : (l("tap"), e());
	}, [
		r,
		s,
		e
	]);
	return o.useEffect(() => () => h(), [h]), (0, u.jsxs)("button", {
		onClick: (e) => {
			r && !f && e.preventDefault();
		},
		onPointerDown: g,
		onPointerUp: h,
		onPointerLeave: h,
		onPointerCancel: h,
		"aria-label": n,
		title: r ? `${n} (hold to confirm)` : n,
		className: "palm-btn-ghost palm-pressable h-7 w-7 flex items-center justify-center text-muted-foreground hover:text-foreground relative " + (t ?? ""),
		children: [
			f ? (0, u.jsx)(i, { className: "w-3.5 h-3.5 text-[var(--palm-green)]" }) : (0, u.jsx)(a, {
				className: "w-3.5 h-3.5 " + (c ? "animate-spin" : ""),
				style: c ? { animationDuration: "0.8s" } : void 0
			}),
			r && c && !f && (0, u.jsx)("span", {
				className: "absolute inset-0 rounded-full ring-2 ring-[var(--palm-accent)] pointer-events-none",
				style: { animation: "palm-reset-pulse 0.6s ease-out" },
				"aria-hidden": !0
			}),
			(0, u.jsx)("style", {
				jsx: !0,
				children: "\n        @keyframes palm-reset-pulse {\n          0%   { transform: scale(0.9); opacity: 0.9; }\n          100% { transform: scale(1.4); opacity: 0; }\n        }\n      "
			})
		]
	});
}
export { l as n, i as r, d as t };
