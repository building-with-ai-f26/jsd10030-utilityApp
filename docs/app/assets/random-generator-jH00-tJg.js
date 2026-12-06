import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { a as i, n as a } from "./primitives-zubUpOUD.js";
import { t as o } from "./reset-button-k2Mt5cmZ.js";
import { S as s } from "./catalog-DuOJtshF.js";
// catalog/components/calculators/random-generator.tsx
var c = e(n(), 1), l = r(), u = [
	"⚀",
	"⚁",
	"⚂",
	"⚃",
	"⚄",
	"⚅"
], d = "calc-random-tab", f = [
	"dice",
	"coin",
	"pick"
];
function p() {
	let [e, n] = c.useState(() => {
		if (typeof window > "u") return "dice";
		try {
			let e = t.getItem(d);
			return e && f.includes(e) ? e : "dice";
		} catch {
			return "dice";
		}
	});
	c.useEffect(() => {
		try {
			t.setItem(d, e);
		} catch {}
	}, [e]);
	let [r, p] = c.useState(2), [m, h] = c.useState([3, 5]), [g, _] = c.useState(8), [v, y] = c.useState(null), [b, x] = c.useState([]), [S, C] = c.useState("pizza, sushi, tacos, ramen, curry"), [w, T] = c.useState(1), [E, D] = c.useState([]), O = () => {
		p(2), h([3, 5]), _(8);
	}, k = () => {
		y(null), x([]);
	}, A = () => {
		C("pizza, sushi, tacos, ramen, curry"), T(1), D([]);
	};
	return (0, l.jsxs)(a, {
		className: "palm-page-enter p-5",
		children: [
			(0, l.jsx)(i, {
				kicker: "Personal",
				children: (0, l.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, l.jsx)(s, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Random Generator",
						(0, l.jsx)(o, {
							onClick: () => {
								e === "dice" ? O() : e === "coin" ? k() : A();
							},
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, l.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Roll dice, flip a coin, or pick N random items from a list — useful little helpers."
			}),
			(0, l.jsx)("div", {
				className: "grid grid-cols-3 gap-1 mb-4",
				children: [
					{
						id: "dice",
						label: "Dice"
					},
					{
						id: "coin",
						label: "Coin"
					},
					{
						id: "pick",
						label: "Pick"
					}
				].map((t) => (0, l.jsx)("button", {
					onClick: () => n(t.id),
					className: "palm-btn-ghost palm-pressable text-sm py-1.5 " + (e === t.id ? "ring-2 ring-[var(--palm-accent)]" : ""),
					children: t.label
				}, t.id))
			}),
			e === "dice" && (0, l.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, l.jsxs)("label", {
						className: "block",
						children: [(0, l.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Number of Dice"
						}), (0, l.jsx)("div", {
							className: "grid grid-cols-6 gap-1",
							children: [
								1,
								2,
								3,
								4,
								5,
								6
							].map((e) => (0, l.jsx)("button", {
								onClick: () => p(e),
								className: "palm-btn-ghost palm-pressable text-sm py-1.5 " + (r === e ? "ring-2 ring-[var(--palm-accent)]" : ""),
								children: e
							}, e))
						})]
					}),
					(0, l.jsxs)("div", {
						"data-result-label": "Dice",
						"data-result-value": m.join(", "),
						"data-result-note": `Total ${g}`,
						className: "palm-display p-4 text-center",
						children: [(0, l.jsx)("div", {
							className: "text-5xl tracking-wide",
							children: m.map((e, t) => (0, l.jsx)("span", {
								className: "inline-block mx-0.5",
								children: u[e - 1]
							}, t))
						}), (0, l.jsxs)("div", {
							className: "text-xs text-muted-foreground mt-1",
							children: ["Total: ", (0, l.jsx)("span", {
								className: "tabular-nums font-semibold",
								children: g
							})]
						})]
					}),
					(0, l.jsx)("button", {
						onClick: () => {
							let e = Array.from({ length: r }, () => Math.floor(Math.random() * 6) + 1);
							h(e), _(e.reduce((e, t) => e + t, 0));
						},
						className: "palm-btn-ghost palm-pressable text-sm py-2 w-full ring-2 ring-[var(--palm-accent)]",
						children: "Roll"
					})
				]
			}),
			e === "coin" && (0, l.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, l.jsxs)("div", {
						"data-result-label": "Coin toss",
						"data-result-value": v ?? void 0,
						className: "palm-display p-6 text-center",
						children: [(0, l.jsx)("div", {
							className: "text-5xl font-semibold tracking-tight",
							children: v ?? "—"
						}), (0, l.jsx)("div", {
							className: "text-xs text-muted-foreground mt-1",
							children: v ? "Tap Flip to toss again" : "Tap Flip to toss the coin"
						})]
					}),
					(0, l.jsx)("button", {
						onClick: () => {
							let e = Math.random() < .5 ? "Heads" : "Tails";
							y(e), x((t) => [e, ...t].slice(0, 12));
						},
						className: "palm-btn-ghost palm-pressable text-sm py-2 w-full ring-2 ring-[var(--palm-accent)]",
						children: "Flip"
					}),
					b.length > 0 && (0, l.jsxs)("div", { children: [(0, l.jsxs)("div", {
						className: "text-xs font-medium text-muted-foreground mb-1.5",
						children: [
							"History (last ",
							b.length,
							")"
						]
					}), (0, l.jsx)("div", {
						className: "flex flex-wrap gap-1",
						children: b.map((e, t) => (0, l.jsx)("span", {
							className: "text-[11px] px-2 py-0.5 rounded bg-muted/50 tabular-nums",
							children: e === "Heads" ? "H" : "T"
						}, t))
					})] })
				]
			}),
			e === "pick" && (0, l.jsxs)("div", {
				className: "space-y-3",
				children: [
					(0, l.jsxs)("label", {
						className: "block",
						children: [(0, l.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "List (comma-separated)"
						}), (0, l.jsx)("textarea", {
							value: S,
							onChange: (e) => C(e.target.value),
							rows: 3,
							className: "palm-input w-full px-3 py-2 text-base font-medium resize-none"
						})]
					}),
					(0, l.jsxs)("label", {
						className: "block",
						children: [(0, l.jsx)("div", {
							className: "text-sm font-medium mb-1.5",
							children: "Pick Count"
						}), (0, l.jsx)("input", {
							type: "number",
							inputMode: "numeric",
							min: 1,
							max: 20,
							value: w,
							onChange: (e) => T(Math.max(1, Math.min(20, Number(e.target.value) || 1))),
							className: "palm-input w-full h-11 px-3 py-2 text-base font-medium tabular-nums"
						})]
					}),
					(0, l.jsx)("button", {
						onClick: () => {
							let e = S.split(",").map((e) => e.trim()).filter((e) => e.length > 0);
							if (e.length === 0) {
								D([]);
								return;
							}
							let t = [...e];
							for (let e = t.length - 1; e > 0; e--) {
								let n = Math.floor(Math.random() * (e + 1));
								[t[e], t[n]] = [t[n], t[e]];
							}
							D(t.slice(0, Math.min(w, t.length)));
						},
						className: "palm-btn-ghost palm-pressable text-sm py-2 w-full ring-2 ring-[var(--palm-accent)]",
						children: "Pick Random"
					}),
					E.length > 0 && (0, l.jsxs)("div", {
						"data-result-label": "Random selection",
						"data-result-value": E.join(", "),
						className: "palm-display p-4 text-center",
						children: [(0, l.jsx)("div", {
							className: "text-xl font-semibold",
							children: E.map((e, t) => (0, l.jsxs)("span", {
								className: "inline-block mx-1",
								children: [e, t < E.length - 1 ? "," : ""]
							}, t))
						}), (0, l.jsxs)("div", {
							className: "text-xs text-muted-foreground mt-1",
							children: [
								E.length,
								" pick",
								E.length === 1 ? "" : "s"
							]
						})]
					})
				]
			})
		]
	});
}
export { p as RandomGeneratorCalc };
