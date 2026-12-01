import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-DGTr9x7_.js";
import { h as r, m as i, p as a } from "./calc-DSVK-0NG.js";
import { n as o } from "./preferred-currency-BU8HbZPm.js";
import { n as s, r as c } from "./reset-button-CpJ9VLeL.js";
import { M as l, c as u, j as d, t as f } from "./catalog-DT7u2GeG.js";
var p = d("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]), m = e(t(), 1), h = l(), g = n();
function _({ value: e, onChange: t, includeCrypto: n = !1, title: r = "Select Currency", persistAsPreferred: o = !1, onSelect: l }) {
	let [d, p] = m.useState(""), h = m.useRef(null), _ = m.useMemo(() => {
		let e = n ? [...i, ...a] : i;
		if (!d.trim()) return e;
		let t = d.trim().toLowerCase();
		return e.filter((e) => e.code.toLowerCase().includes(t) || e.name.toLowerCase().includes(t) || e.symbol.toLowerCase().includes(t));
	}, [n, d]);
	m.useEffect(() => {
		let e = setTimeout(() => {
			h.current?.focus({ preventScroll: !0 });
		}, 100);
		return () => clearTimeout(e);
	}, []);
	function v(e) {
		s("select"), t(e), l?.(e);
	}
	return (0, g.jsxs)(g.Fragment, { children: [(0, g.jsx)("div", {
		style: {
			position: "fixed",
			top: 0,
			left: 0,
			right: 0,
			bottom: 0,
			width: "100vw",
			height: "100vh",
			backgroundColor: "rgba(0, 0, 0, 0.96)",
			backdropFilter: "blur(4px)",
			zIndex: 99998,
			pointerEvents: "auto"
		},
		"aria-hidden": !0
	}), (0, g.jsxs)("div", {
		className: "relative w-full max-w-md flex flex-col bg-card border border-border rounded-2xl shadow-2xl palm-page-enter overflow-hidden",
		style: {
			position: "relative",
			zIndex: 99999,
			maxHeight: "min(85dvh, 640px)",
			minHeight: "min(60dvh, 360px)"
		},
		onClick: (e) => e.stopPropagation(),
		children: [
			(0, g.jsxs)("div", {
				className: "p-4 pb-3 border-b border-border/60 shrink-0",
				children: [(0, g.jsxs)("div", {
					className: "flex items-center justify-between mb-3",
					children: [(0, g.jsx)("div", {
						className: "text-sm font-semibold",
						children: r
					}), (0, g.jsx)("button", {
						onClick: () => {
							s("tap"), t(e);
						},
						"aria-label": "Close",
						className: "palm-btn-ghost h-7 w-7 flex items-center justify-center",
						children: (0, g.jsx)(f, { className: "w-4 h-4" })
					})]
				}), (0, g.jsxs)("div", {
					className: "palm-search flex items-center gap-2 px-3 py-2",
					children: [
						(0, g.jsx)(u, { className: "w-4 h-4 text-muted-foreground" }),
						(0, g.jsx)("input", {
							ref: h,
							value: d,
							onChange: (e) => p(e.target.value),
							placeholder: "Search by code, name, or symbol…",
							className: "bg-transparent outline-none flex-1 text-sm font-medium placeholder:text-muted-foreground/70 min-w-0",
							autoComplete: "off",
							autoCorrect: "off",
							autoCapitalize: "off",
							spellCheck: !1
						}),
						d && (0, g.jsx)("button", {
							onClick: () => {
								s("tap"), p("");
							},
							className: "text-muted-foreground text-xs hover:text-foreground shrink-0",
							children: "Clear"
						})
					]
				})]
			}),
			(0, g.jsxs)("div", {
				className: "overflow-y-auto overscroll-contain px-2 py-2 flex-1 min-h-0",
				children: [_.map((t) => {
					let n = t.code === e;
					return (0, g.jsxs)("button", {
						onClick: () => v(t.code),
						className: "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors " + (n ? "bg-[color-mix(in_oklch,var(--palm-accent)_14%,transparent)]" : "hover:bg-muted/40 active:bg-muted/60"),
						children: [
							(0, g.jsx)("span", {
								className: "text-xl leading-none w-7 text-center shrink-0",
								"aria-hidden": !0,
								children: t.flag
							}),
							(0, g.jsxs)("span", {
								className: "flex-1 min-w-0",
								children: [(0, g.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [(0, g.jsx)("span", {
										className: "font-semibold text-sm",
										children: t.code
									}), (0, g.jsx)("span", {
										className: "text-[11px] text-muted-foreground border border-border/60 rounded px-1 py-0 tabular-nums",
										children: t.short
									})]
								}), (0, g.jsx)("div", {
									className: "text-[11px] text-muted-foreground truncate",
									children: t.name
								})]
							}),
							n && (0, g.jsx)(c, { className: "w-4 h-4 text-[var(--palm-accent-bright)] shrink-0" })
						]
					}, t.code);
				}), _.length === 0 && (0, g.jsxs)("div", {
					className: "text-center py-10 text-muted-foreground text-sm",
					children: [
						"No matches for “",
						d,
						"”"
					]
				})]
			}),
			(0, g.jsxs)("div", {
				className: "p-3 border-t border-border/60 text-[10px] uppercase tracking-wide text-muted-foreground text-center shrink-0",
				children: [
					_.length,
					" ",
					n ? "currencies + cryptos" : "currencies",
					" available"
				]
			})
		]
	})] });
}
function v({ open: e, onClose: t, ...n }) {
	let [r, i] = m.useState(!1);
	m.useEffect(() => {
		i(!0);
	}, []), m.useEffect(() => {
		if (!e) return;
		document.body.style.overflow = "hidden";
		function n(e) {
			e.key === "Escape" && t();
		}
		return window.addEventListener("keydown", n), () => {
			document.body.style.overflow = "", window.removeEventListener("keydown", n);
		};
	}, [e, t]);
	function a(e) {
		n.onChange(e), t();
	}
	return !e || !r ? null : (0, h.createPortal)((0, g.jsx)("div", {
		className: "fixed inset-0 flex items-center justify-center p-3",
		style: { zIndex: 99997 },
		onClick: t,
		children: (0, g.jsx)(_, {
			...n,
			onChange: a
		})
	}), document.body);
}
// catalog/components/palm/currency-select.tsx
function y({ value: e, onChange: t, label: n = "Currency", className: i, includeCrypto: a = !1 }) {
	let [c, l] = m.useState(!1), u = r[e], d = u?.flag ?? "🌐", f = e, h = u?.short ?? "$";
	function _(e) {
		s("select"), o(e), t(e);
	}
	return (0, g.jsxs)("div", {
		className: "block " + (i ?? ""),
		children: [
			(0, g.jsx)("div", {
				className: "text-sm font-medium mb-1.5",
				children: n
			}),
			(0, g.jsxs)("button", {
				type: "button",
				onClick: () => {
					s("tap"), l(!0);
				},
				className: "palm-input w-full h-11 px-3 py-2 flex items-center justify-between text-base font-medium",
				children: [(0, g.jsxs)("span", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [
						(0, g.jsx)("span", {
							className: "text-xl leading-none shrink-0",
							"aria-hidden": !0,
							children: d
						}),
						(0, g.jsx)("span", {
							className: "shrink-0",
							children: f
						}),
						(0, g.jsx)("span", {
							className: "text-muted-foreground text-sm truncate",
							children: u?.name ?? "Unknown"
						})
					]
				}), (0, g.jsxs)("span", {
					className: "flex items-center gap-2 shrink-0",
					children: [(0, g.jsx)("span", {
						className: "text-xs text-muted-foreground border border-border rounded px-1.5 py-0.5 tabular-nums",
						children: h
					}), (0, g.jsx)(p, { className: "w-4 h-4 text-muted-foreground" })]
				})]
			}),
			(0, g.jsx)(v, {
				open: c,
				onClose: () => l(!1),
				value: e,
				onChange: _,
				includeCrypto: a,
				title: a ? "Select Currency or Crypto" : "Select Currency"
			})
		]
	});
}
export { y as t };
