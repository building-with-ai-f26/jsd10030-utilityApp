const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-pdf-DX2c3gid.js","assets/rolldown-runtime-QGRDbDUS.js","assets/catalog-BXe2qTK9.js","assets/modulepreload-polyfill-C078KqL5.js","assets/jsx-runtime-B-RiJ6RL.js","assets/catalog-D_WR9umD.css"])))=>i.map(i=>d[i]);
import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./jsx-runtime-B-RiJ6RL.js";
import { N as r, j as i } from "./catalog-BXe2qTK9.js";
import { n as a } from "./reset-button-B03I8PpX.js";
var o = i("file-down", [
	["path", {
		d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
		key: "1rqfz7"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M12 18v-6",
		key: "17g6i2"
	}],
	["path", {
		d: "m9 15 3 3 3-3",
		key: "1npd3o"
	}]
]), s = i("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]), c = i("sheet", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		ry: "2",
		key: "1m3agn"
	}],
	["line", {
		x1: "3",
		x2: "21",
		y1: "9",
		y2: "9",
		key: "1vqk6q"
	}],
	["line", {
		x1: "3",
		x2: "21",
		y1: "15",
		y2: "15",
		key: "o2sbyz"
	}],
	["line", {
		x1: "9",
		x2: "9",
		y1: "9",
		y2: "21",
		key: "1ib60c"
	}],
	["line", {
		x1: "15",
		x2: "15",
		y1: "9",
		y2: "21",
		key: "1n26ft"
	}]
]), l = e(t(), 1), u = n();
function d({ pdf: e, csv: t, compact: n = !0, className: i = "" }) {
	let [d, f] = l.useState(null), [p, m] = l.useState(null);
	async function h() {
		if (e) {
			m(null), f("pdf");
			try {
				a("tap");
				let { exportCalcToPdf: t } = await r(async () => {
					let { exportCalcToPdf: e } = await import("./export-pdf-DX2c3gid.js");
					return { exportCalcToPdf: e };
				}, __vite__mapDeps([0,1,2,3,4,5]));
				await t({
					...e,
					filename: e.filename
				});
			} catch (e) {
				m(e instanceof Error ? e.message : "Export failed"), a("error");
			} finally {
				f(null);
			}
		}
	}
	async function g() {
		if (t) {
			m(null), f("csv");
			try {
				a("tap");
				let { exportCalcToCsv: e } = await r(async () => {
					let { exportCalcToCsv: e } = await import("./export-pdf-DX2c3gid.js");
					return { exportCalcToCsv: e };
				}, __vite__mapDeps([0,1,2,3,4,5]));
				e({
					...t,
					filename: t.filename
				});
			} catch (e) {
				m(e instanceof Error ? e.message : "Export failed"), a("error");
			} finally {
				f(null);
			}
		}
	}
	return (0, u.jsxs)("div", {
		className: "flex items-center gap-1.5 " + i,
		children: [
			e && (0, u.jsxs)("button", {
				onClick: h,
				disabled: d !== null,
				"aria-label": "Export as PDF",
				title: "Download as PDF",
				className: "palm-btn-ghost palm-pressable h-7 px-2 flex items-center justify-center gap-1 text-[11px] font-medium disabled:opacity-50",
				children: [d === "pdf" ? (0, u.jsx)(s, { className: "w-3.5 h-3.5 animate-spin" }) : (0, u.jsx)(o, { className: "w-3.5 h-3.5" }), !n && (0, u.jsx)("span", { children: "PDF" })]
			}),
			t && (0, u.jsxs)("button", {
				onClick: g,
				disabled: d !== null,
				"aria-label": "Export as CSV",
				title: "Download as CSV",
				className: "palm-btn-ghost palm-pressable h-7 px-2 flex items-center justify-center gap-1 text-[11px] font-medium disabled:opacity-50",
				children: [d === "csv" ? (0, u.jsx)(s, { className: "w-3.5 h-3.5 animate-spin" }) : (0, u.jsx)(c, { className: "w-3.5 h-3.5" }), !n && (0, u.jsx)("span", { children: "CSV" })]
			}),
			p && (0, u.jsx)("span", {
				className: "text-[10px] text-[var(--palm-red)] ml-1",
				role: "alert",
				children: p
			})
		]
	});
}
export { d as t };
