import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { t } from "./catalog-session-KmgwHF7U.js";
import { n, t as r } from "./jsx-runtime-B-RiJ6RL.js";
import { a as i, c as a, l as o, p as s, s as c } from "./calc-CKJc2HP8.js";
import "./preferred-currency-B3-nUSZc.js";
import { a as l, i as u, n as d, r as f, t as p } from "./primitives-DSvfKVO0.js";
import { t as m } from "./reset-button-B03I8PpX.js";
import { m as h } from "./catalog-BXe2qTK9.js";
// catalog/components/calculators/percentage.tsx
var g = e(n(), 1), _ = r(), v = [
	{
		id: "of",
		label: "X% of Y",
		title: "Find a percentage of a value"
	},
	{
		id: "isWhat",
		label: "X is what % of Y",
		title: "Find what percentage X is of Y"
	},
	{
		id: "change",
		label: "% change A → B",
		title: "Percentage increase / decrease"
	}
], y = "calc-pct-mode", b = [
	"of",
	"isWhat",
	"change"
];
function x() {
	let [e, n] = g.useState(() => {
		if (typeof window > "u") return "of";
		try {
			let e = t.getItem(y);
			return e && b.includes(e) ? e : "of";
		} catch {
			return "of";
		}
	});
	g.useEffect(() => {
		try {
			t.setItem(y, e);
		} catch {}
	}, [e]);
	let [r, x] = g.useState("20"), [S, C] = g.useState("250"), w = () => {
		n("of"), x("20"), C("250");
	}, T = [r, S].some((e) => !e.trim() || !Number.isFinite(Number(e))), E = e === "isWhat" && Number(S) === 0 || e === "change" && Number(r) === 0, D = 0, O = "", k = "";
	return e === "of" ? (D = o(c(r), c(S)), O = "Result", k = `${r}% of ${S}`) : e === "isWhat" ? (D = s(c(r), c(S)), O = "Percentage", k = `${r} is what % of ${S}`) : (D = a(c(r), c(S)), O = "Percent Change", k = `From ${r} to ${S}`), (0, _.jsxs)(d, {
		className: "palm-page-enter p-5",
		children: [
			(0, _.jsx)(l, {
				kicker: "Math",
				children: (0, _.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						(0, _.jsx)(h, { className: "w-5 h-5 text-[var(--palm-accent)]" }),
						"Percentage Calculator",
						(0, _.jsx)(m, {
							onClick: w,
							className: "ml-auto -mr-2"
						})
					]
				})
			}),
			(0, _.jsx)("p", {
				className: "text-xs text-muted-foreground -mt-2 mb-4",
				children: "Three modes: percentage of a value, value-as-percentage of another, and percent change."
			}),
			(0, _.jsx)("div", {
				className: "grid grid-cols-1 gap-1.5 mb-4",
				children: v.map((t) => (0, _.jsxs)("button", {
					onClick: () => n(t.id),
					className: "palm-btn-ghost palm-pressable text-sm py-2 px-3 text-left " + (e === t.id ? "ring-2 ring-[var(--palm-accent)]" : ""),
					children: [(0, _.jsx)("div", {
						className: "font-medium",
						children: t.label
					}), (0, _.jsx)("div", {
						className: "text-[11px] text-muted-foreground",
						children: t.title
					})]
				}, t.id))
			}),
			(0, _.jsxs)("div", {
				className: "space-y-3",
				children: [(0, _.jsx)(p, {
					label: e === "change" ? "From (A)" : e === "isWhat" ? "Part (X)" : "Percentage (X%)",
					value: r,
					onChange: x,
					suffix: e === "of" ? "%" : void 0
				}), (0, _.jsx)(p, {
					label: e === "change" ? "To (B)" : "Whole (Y)",
					value: S,
					onChange: C
				})]
			}),
			T || E ? (0, _.jsx)("p", {
				role: "status",
				className: "mt-5",
				children: T ? "Enter two numbers." : "This percentage is undefined because its starting or whole value is zero."
			}) : (0, _.jsxs)("div", {
				className: "mt-5",
				children: [(0, _.jsx)(f, {
					label: O,
					value: e === "of" || e === "change" ? i(D, 2) : `${i(D, 2)}%`,
					sub: k
				}), (0, _.jsxs)("div", {
					className: "px-1",
					children: [
						e === "of" && (0, _.jsxs)(_.Fragment, { children: [
							(0, _.jsx)(u, {
								label: "Base",
								value: i(c(S), 2)
							}),
							(0, _.jsx)(u, {
								label: "Percent",
								value: `${i(c(r), 2)}%`
							}),
							(0, _.jsx)(u, {
								label: "Result",
								value: i(D, 2),
								highlight: !0
							})
						] }),
						e === "isWhat" && (0, _.jsxs)(_.Fragment, { children: [
							(0, _.jsx)(u, {
								label: "Part",
								value: i(c(r), 2)
							}),
							(0, _.jsx)(u, {
								label: "Whole",
								value: i(c(S), 2)
							}),
							(0, _.jsx)(u, {
								label: "Ratio",
								value: `${i(D, 2)}%`,
								highlight: !0
							})
						] }),
						e === "change" && (0, _.jsxs)(_.Fragment, { children: [
							(0, _.jsx)(u, {
								label: "Original",
								value: i(c(r), 2)
							}),
							(0, _.jsx)(u, {
								label: "New",
								value: i(c(S), 2)
							}),
							(0, _.jsx)(u, {
								label: "Direction",
								value: D >= 0 ? "Increase" : "Decrease",
								highlight: !0
							}),
							(0, _.jsx)(u, {
								label: "Change",
								value: `${i(D, 2)}%`,
								highlight: !0
							})
						] })
					]
				})]
			})
		]
	});
}
export { x as PercentageCalc };
