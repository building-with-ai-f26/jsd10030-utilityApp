import { t as e } from "./account-client-B6BaxRgg.js";
import { n as t, t as n } from "./conversion-BQf9dJj8.js";
// docs/assets/analytics.js
var r = "phc_sgMd7DmW2DpKzST9HGn6wNYxXNuCb8ycdXH3b9amVF7S", i = "https://us.i.posthog.com", a = "__utilitySuiteAnalytics", o = new Set([
	"calculation_succeeded",
	"conversion_succeeded",
	"conversion_failed",
	"result_saved",
	"saved_details_opened"
]), s = new Set([
	"open_calculator",
	"read_prd",
	"view_status",
	"view_evidence",
	"view_log",
	"view_roadmap",
	"open_repository",
	"calculate",
	"convert",
	"save_result",
	"create_trip",
	"open_saved_details",
	"open_guidance",
	"open_rate_source"
]);
function c(e) {
	return [
		"localhost",
		"127.0.0.1",
		"[::1]",
		"::1"
	].includes(e) ? "local" : "production";
}
function l(e) {
	try {
		let t = new URL(e);
		return t.origin + t.pathname;
	} catch {
		return "";
	}
}
function u(e) {
	return {
		api_host: i,
		defaults: "2026-05-30",
		person_profiles: "identified_only",
		capture_pageview: !1,
		capture_pageleave: !1,
		autocapture: !1,
		rageclick: !1,
		capture_dead_clicks: !1,
		capture_heatmaps: !1,
		capture_performance: !1,
		capture_exceptions: !1,
		enable_recording_console_log: !1,
		disable_session_recording: !1,
		session_recording: {
			maskAllInputs: !0,
			maskTextSelector: "*",
			blockSelector: "[data-analytics-private], .evidence, input, textarea, select, option",
			recordHeaders: !1,
			recordBody: !1,
			maskCapturedNetworkRequestFn: (e) => ({
				...e,
				name: l(e.name),
				requestBody: void 0,
				responseBody: void 0
			})
		},
		before_send: (t) => {
			if (!t) return t;
			let n = {
				...t.properties,
				...e
			};
			for (let e of [
				"$current_url",
				"$referrer",
				"$initial_current_url",
				"$initial_referrer"
			]) e in n && (n[e] = l(n[e]));
			return {
				...t,
				properties: n
			};
		}
	};
}
function d(e, t) {
	(function(e, n) {
		var r, i, a, o;
		n.__SV || t.posthog && t.posthog.__loaded || (t.posthog = n, n._i = [], n.init = function(t, s, c) {
			function l(e, t) {
				var n = t.split(".");
				n.length == 2 && (e = e[n[0]], t = n[1]), e[t] = function() {
					e.push([t].concat(Array.prototype.slice.call(arguments, 0)));
				};
			}
			a || ((a = e.createElement("script")).type = "text/javascript", a.crossOrigin = "anonymous", a.async = !0, a.src = s.api_host.replace(".i.posthog.com", "-assets.i.posthog.com") + "/static/array.js", a.onerror = function() {
				a = null;
			}, (o = e.getElementsByTagName("script")[0]).parentNode.insertBefore(a, o));
			var u = n;
			for (c === void 0 ? c = "posthog" : u = n[c] = [], u.people = u.people || [], Object.defineProperty(u, "toString", {
				configurable: !0,
				enumerable: !0,
				writable: !0,
				value: function(e) {
					var t = "posthog";
					return c !== "posthog" && (t += "." + c), e || (t += " (stub)"), t;
				}
			}), Object.defineProperty(u.people, "toString", {
				configurable: !0,
				enumerable: !0,
				writable: !0,
				value: function() {
					return u.toString(1) + ".people (stub)";
				}
			}), r = "Eh Rh Ph Oh Lh qh init yd bd dd fd Sd wc md xd ad Ed Ad Rd Pd Od Fd capture getExtension gr pd gd calculateEventProperties Ld register register_once register_for_session unregister unregister_for_session zd hd jd getFeatureFlag getFeatureFlagPayload getFeatureFlagResult getAllFeatureFlags isFeatureEnabled reloadFeatureFlags updateFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys onActiveMatchingSurveysChanged renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync Hd identify setPersonProperties unsetPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset Ud shutdown setIdentity clearIdentity get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException addExceptionStep captureLog startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty qd Td createPersonProfile setInternalOrTestUser Bd Uh zh opt_in_capturing opt_out_capturing Hh has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing $d debug kc Ls getPageViewId captureTraceFeedback captureTraceMetric rd".split(" "), i = 0; i < r.length; i++) l(u, r[i]);
			n._i.push([
				t,
				s,
				c
			]);
		}, n.__SV = 1);
	})(e, t.posthog || []);
}
function f(e, t = globalThis.window) {
	let n = { track() {} };
	try {
		if (!t || !["product_page", "calculator"].includes(e)) return n;
		if (t[a]) return t[a];
		let i = {
			environment: c(t.location.hostname),
			surface: e
		}, f = (e, n = {}) => {
			try {
				t.posthog?.capture(e, {
					...n,
					...i
				});
			} catch {}
		}, p = { track(e) {
			o.has(e) && f(e);
		} };
		if (t[a] = p, t.posthog?.__loaded || t.posthog?._i?.length) return t[a] = n, n;
		if (d(t.document, t), t.posthog.init(r, u(i)), t.posthog.register(i), e === "product_page" && i.environment === "local" && t.document.querySelector?.("script[src=\"/@vite/client\"]")) for (let e of t.document.querySelectorAll?.("[data-analytics-action=\"open_calculator\"]") ?? []) e.setAttribute("href", "/");
		return f("$pageview", {
			$current_url: l(t.location.href),
			$referrer: l(t.document.referrer)
		}), t.document.addEventListener("click", (e) => {
			try {
				let t = e.target?.closest?.("[data-analytics-action]"), n = t?.getAttribute("data-analytics-action");
				s.has(n) && !t.disabled && f("ui_clicked", { action: n });
			} catch {}
		}), p;
	} catch {
		try {
			t && (t[a] = n);
		} catch {}
		return n;
	}
}
typeof window < "u" && typeof document < "u" && f(document.body?.dataset.analyticsSurface);
// src/tipping.js
function p(e, t, n) {
	let r = String(e).trim();
	if (!/^\d+(\.\d{1,2})?$/.test(r)) throw Error(`${t}: enter a non-negative number with at most two decimal places (use a decimal point, no commas).`);
	let [i, a = ""] = r.split("."), o = BigInt(i) * 100n + BigInt(a.padEnd(2, "0"));
	if (o > BigInt(n)) throw Error(`${t}: maximum is ${n / 100}.`);
	return Number(o);
}
function m(e, t) {
	let n = BigInt(t.reduce((e, t) => e + t, 0)), r = t.map((t, r) => {
		let i = BigInt(e) * BigInt(t);
		return {
			index: r,
			cents: Number(i / n),
			remainder: i % n
		};
	}), i = e - r.reduce((e, t) => e + t.cents, 0), a = [...r].sort((e, t) => e.remainder === t.remainder ? e.index - t.index : e.remainder > t.remainder ? -1 : 1);
	for (let e = 0; e < i; e += 1) a[e].cents += 1;
	return r.map((e) => e.cents);
}
function h({ subtotal: e, charges: t, tipPercent: n, diners: r, splitMode: i = "equal", personSubtotals: a }) {
	let o = {}, s = {};
	for (let [r, i, a] of [
		[
			"subtotal",
			"Subtotal",
			1e8
		],
		[
			"charges",
			"Tax / service charges",
			1e8
		],
		[
			"tipPercent",
			"Additional tip percentage",
			1e4
		]
	]) try {
		s[r] = p({
			subtotal: e,
			charges: t,
			tipPercent: n
		}[r], i, a);
	} catch (e) {
		o[r] = e.message;
	}
	let c = String(r).trim();
	(!/^\d+$/.test(c) || Number(c) < 1 || Number(c) > 1e3) && (o.diners = "Diners: enter a positive whole number from 1 to 1,000."), ["equal", "by_person"].includes(i) || (o.splitMode = "Choose Equal split or By person.");
	let l;
	if (i === "by_person" && !o.diners) {
		if (!Array.isArray(a) || a.length !== Number(c)) o.personSubtotals = "Enter one subtotal for each diner.";
		else if (l = a.map((e, t) => {
			try {
				return p(e, `Diner ${t + 1} subtotal`, 1e8);
			} catch (e) {
				return o[`person-${t}`] = e.message, 0;
			}
		}), !Object.keys(o).some((e) => e.startsWith("person-"))) {
			let e = l.reduce((e, t) => e + t, 0);
			e === 0 ? o.personSubtotals = "By person requires a positive combined subtotal. Individual diners may have zero." : !o.subtotal && e !== s.subtotal && (o.personSubtotals = "Diner subtotals must add up exactly to the bill subtotal.");
		}
	}
	if (Object.keys(o).length) return { errors: o };
	let u = Number(c), d = Number((BigInt(s.subtotal) * BigInt(s.tipPercent) + 5000n) / 10000n), f = s.subtotal + s.charges + d;
	if (i === "by_person") {
		let e = m(s.charges, l), t = m(d, l), n = l.map((n, r) => ({
			subtotalCents: n,
			chargesCents: e[r],
			tipCents: t[r],
			totalCents: n + e[r] + t[r]
		}));
		return {
			errors: {},
			subtotalCents: s.subtotal,
			chargesCents: s.charges,
			tipCents: d,
			totalCents: f,
			shares: n.map((e) => e.totalCents),
			breakdown: n
		};
	}
	let h = Math.floor(f / u), g = f % u;
	return {
		errors: {},
		subtotalCents: s.subtotal,
		chargesCents: s.charges,
		tipCents: d,
		totalCents: f,
		shares: Array.from({ length: u }, (e, t) => h + +(t < g))
	};
}
// src/destinations.js
var g = {
	US: {
		name: "United States",
		currency: "USD",
		guidance: "Brand USA suggests 15–20% for sit-down dining. Some restaurants automatically add gratuity or service charges, especially for larger groups. Check your bill and ask staff what is already covered before choosing an additional tip.",
		source: "Brand USA · Dining and tipping FAQ",
		url: "https://traveltrade.visittheusa.com/travel-trade/faq/",
		reviewed: "2026-11-07"
	},
	UK: {
		name: "United Kingdom",
		currency: "GBP",
		guidance: "London guidance: tipping is discretionary. Visit London suggests 10–15% at restaurants without a service charge; no extra tip is needed when service is included. This source covers London; practices elsewhere in the UK may differ.",
		source: "Visit London · Official tipping guide",
		url: "https://www.visitlondon.com/traveller-information/essential-information/money/tipping",
		reviewed: "2026-11-07"
	},
	FR: {
		name: "France",
		currency: "EUR",
		guidance: "The French consumer authority says tips are optional and service is included in displayed restaurant prices. Do not add included service again. Any additional tip is your choice; zero is a valid starting point.",
		source: "French Ministry of Economy / DGCCRF · Pourboire (French)",
		url: "https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/pourboire",
		reviewed: "2026-11-07"
	},
	HK: {
		name: "Hong Kong",
		currency: "HKD",
		guidance: "Most restaurants in Hong Kong add a 10% service charge. Some cafés and diners leave it off. Check your receipt before entering a service charge or choosing an additional tip.",
		source: "Hong Kong Tourism Board · Dining charges",
		url: "https://www.discoverhongkong.com/eng/travel-guide/traveller-essentials.html",
		reviewed: "2026-11-29"
	}
}, _ = "utility-suite.trips.v1", v = [
	"destination",
	"currency",
	"subtotal",
	"charges",
	"tipPercent",
	"diners"
], ee = [
	"subtotalCents",
	"chargesCents",
	"tipCents",
	"totalCents",
	"shares"
], y = (e) => JSON.parse(JSON.stringify(e)), b = () => {
	throw Error("Saved data is damaged or uses an unsupported version. It has not been overwritten. The calculator still works.");
};
function te(e) {
	if (!e || !Object.hasOwn(g, e.destination) || !n.includes(e.currency)) throw Error("Choose a supported destination and currency.");
	if (!v.every((t) => typeof e[t] == "string")) throw Error("Calculation inputs are invalid.");
	let t = Object.fromEntries(v.map((t) => [t, e[t]]));
	if (e.splitMode !== void 0) {
		if (!["equal", "by_person"].includes(e.splitMode)) throw Error("Invalid split mode.");
		if (t.splitMode = e.splitMode, e.splitMode === "by_person") {
			if (!Array.isArray(e.personSubtotals) || !e.personSubtotals.every((e) => typeof e == "string")) throw Error("Diner subtotals are invalid.");
			t.personSubtotals = [...e.personSubtotals];
		}
	}
	return t;
}
function x(e) {
	let t = te(e), n = h(t);
	if (Object.keys(n.errors).length) throw Error("Calculate a valid result before saving.");
	return {
		inputs: y(t),
		result: Object.fromEntries([...ee, ...t.splitMode === "by_person" ? ["breakdown"] : []].map((e) => [e, y(n[e])]))
	};
}
function S(e, t) {
	if (!e) return !1;
	try {
		return JSON.stringify(e) === JSON.stringify(x(t));
	} catch {
		return !1;
	}
}
function C(e, t) {
	if (e === t) return !0;
	if (Array.isArray(e) || Array.isArray(t)) return Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((e, n) => C(e, t[n]));
	if (!e || !t || typeof e != "object" || typeof t != "object") return !1;
	let n = Object.keys(e);
	return n.length === Object.keys(t).length && n.every((n) => Object.hasOwn(t, n) && C(e[n], t[n]));
}
function w(e) {
	e && e.version === 1 && Array.isArray(e.trips) && Array.isArray(e.results) || b();
	let t = new Set(), n = new Set();
	for (let r of e.trips) (!r || typeof r.id != "string" || !r.id || t.has(r.id) || typeof r.name != "string" || !r.name.trim() || r.name !== r.name.trim() || r.name.length > 80 || n.has(r.name.toLowerCase())) && b(), t.add(r.id), n.add(r.name.toLowerCase());
	let r = new Set();
	for (let n of e.results) {
		n && typeof n.id == "string" && n.id && !r.has(n.id) && t.has(n.tripId) && typeof n.savedAt == "string" && Number.isFinite(Date.parse(n.savedAt)) || b();
		try {
			let e = x(n.inputs), t = e.inputs.splitMode ?? "equal";
			n.snapshotVersion === void 0 && n.splitMode === void 0 && n.inputs.splitMode === void 0 || n.snapshotVersion === 2 && n.splitMode === t || b(), [...ee, ...t === "by_person" ? ["breakdown"] : []].every((t) => C(n.result?.[t], e.result[t])) || b();
		} catch {
			b();
		}
		r.add(n.id);
	}
	return e;
}
var ne = w;
function re(e, t = () => crypto.randomUUID(), n = () => new Date().toISOString()) {
	function r() {
		let t;
		try {
			t = e().getItem(_);
		} catch {
			throw Error("Local storage is unavailable. Trips cannot be loaded or saved; the calculator still works.");
		}
		if (t === null) return {
			version: 1,
			trips: [],
			results: []
		};
		let n;
		try {
			n = JSON.parse(t);
		} catch {
			b();
		}
		return w(n);
	}
	function i(t) {
		w(t);
		try {
			e().setItem(_, JSON.stringify(t));
		} catch {
			throw Error("Could not save to this browser (storage may be full or blocked). Nothing new was saved.");
		}
	}
	return {
		load: () => y(r()),
		createTrip(e) {
			let n = e.trim();
			if (!n || n.length > 80) throw Error("Enter a trip name from 1 to 80 characters.");
			let a = r();
			if (a.trips.some((e) => e.name.toLowerCase() === n.toLowerCase())) throw Error("That trip already exists. Select it from the trip list.");
			let o = {
				id: t(),
				name: n
			};
			return a.trips.push(o), i(a), y(o);
		},
		save(e, a, o) {
			if (!S(a, o)) throw Error("Result is invalid or out of date. Calculate again before saving.");
			let s = r();
			if (!s.trips.some((t) => t.id === e)) throw Error("Create or select a trip before saving.");
			let c = {
				id: t(),
				tripId: e,
				snapshotVersion: 2,
				splitMode: a.inputs.splitMode ?? "equal",
				...y(a),
				savedAt: n()
			};
			return s.results.push(c), i(s), y(c);
		}
	};
}
// src/cloud-trips.js
var T = (e) => JSON.parse(JSON.stringify(e));
function ie(e) {
	let t = null, n = 0;
	function r() {
		if (!t) throw Error("Sign in before using private trips.");
		return {
			owner: t,
			revision: n
		};
	}
	function i(e) {
		if (t !== e.owner || n !== e.revision) throw Error("Account changed. Private data was cleared; try again.");
	}
	async function a(e, t, n) {
		let r;
		try {
			r = await e;
		} catch {
			throw i(t), Error(n);
		}
		if (i(t), r.error) throw Error(n);
		return r.data;
	}
	return {
		setOwner(e) {
			t !== e && (t = e, n++);
		},
		async load() {
			let t = r(), [n, i] = await Promise.all([a(e.from("utility_trips").select("id,name").eq("owner_id", t.owner).order("created_at"), t, "Private trips could not be loaded. Check your connection and setup."), a(e.from("utility_bills").select("id,trip_id,snapshot,created_at").eq("owner_id", t.owner).order("created_at"), t, "Private bills could not be loaded. Check your connection and setup.")]);
			return T(ne({
				version: 1,
				trips: n,
				results: i.map((e) => ({
					...e.snapshot,
					id: e.id,
					tripId: e.trip_id,
					savedAt: e.created_at
				}))
			}));
		},
		async createTrip(t) {
			let n = r(), i = t.trim();
			if (!i || i.length > 80) throw Error("Enter a trip name from 1 to 80 characters.");
			let o = await a(e.from("utility_trips").insert({
				owner_id: n.owner,
				name: i
			}).select("id,name").single(), n, "Could not create private trip. Use a unique name and check your connection.");
			if (!o?.id || o.name !== i) throw Error("Private trip response was invalid.");
			return T(o);
		},
		async save(t, n, i) {
			let o = r();
			if (!t || !S(n, i)) throw Error("Result is invalid or out of date. Calculate again before saving.");
			let s = {
				snapshotVersion: 2,
				splitMode: n.inputs.splitMode ?? "equal",
				...x(i)
			}, c = await a(e.from("utility_bills").insert({
				owner_id: o.owner,
				trip_id: t,
				snapshot: T(s)
			}).select("id,trip_id,snapshot,created_at").single(), o, "Private save failed. Nothing is confirmed saved; check your connection and retry.");
			if (!c?.id || c.trip_id !== t || !Number.isFinite(Date.parse(c.created_at))) throw Error("Private save response was invalid.");
			let l = {
				...c.snapshot,
				id: c.id,
				tripId: t,
				savedAt: c.created_at
			};
			if (ne({
				version: 1,
				trips: [{
					id: t,
					name: "Validation"
				}],
				results: [l]
			}), JSON.stringify(x(l.inputs)) !== JSON.stringify(x(i))) throw Error("Private save response did not match the calculation.");
			return T(l);
		}
	};
}
// src/account-ui.js
function ae({ onChange: t, document: n = document, client: r, getSelectedBill: i = () => null } = {}) {
	let a = n.querySelector("#storage-mode"), o = n.querySelector("#account-status"), s = n.querySelector("#sign-in"), c = n.querySelector("#sign-out"), l = n.querySelector("#account-form"), u = r;
	if (!u) try {
		u = e();
	} catch {}
	let d = u ? ie(u) : null, f = null, p = !1, m = !1, h = !1, g = 0;
	a.value = "browser";
	function _() {
		let e = n.querySelector("#private-mode-option");
		e.disabled = !f, c.hidden = !f && !m && !h, c.disabled = m, c.textContent = m ? "Signing out…" : h ? "Retry sign out" : "Sign out on this browser", l.hidden = !!f || m || h;
	}
	function v(e) {
		let n = e?.user?.id ?? null;
		if (m || h || p && n) return;
		let r = n !== f;
		f = n, d?.setOwner(f), r && (a.value = f ? "private" : "browser", t()), _(), o.textContent = f ? "Signed in. Choose browser or private account trips below." : "Guest mode. Trips stay in this browser.";
	}
	if (a.addEventListener("change", () => {
		a.value === "private" && !f && (a.value = "browser"), t();
	}), l.addEventListener("submit", async (e) => {
		if (e.preventDefault(), !u || s.disabled || m || h) return;
		let t = ++g;
		p = !1, s.disabled = !0, s.textContent = "Signing in…", o.textContent = "Signing in…";
		try {
			let { data: e, error: r } = await u.auth.signInWithPassword({
				email: n.querySelector("#account-email").value.trim(),
				password: n.querySelector("#account-password").value
			});
			if (t !== g) return;
			if (r || !e?.session) throw Error("Sign-in failed. Check your credentials, email confirmation and connection.");
			v(e.session), n.querySelector("#account-email").value = "";
		} catch {
			t === g && (o.textContent = "Sign-in failed. Check your credentials, email confirmation and connection.");
		} finally {
			n.querySelector("#account-password").value = "", s.disabled = !u, s.textContent = "Sign in";
		}
	}), c.addEventListener("click", async () => {
		if (!u || m || !f && !h) return;
		m = !0, p = !0, g++, f = null, d?.setOwner(null), a.value = "browser", n.querySelector("#account-email").value = "", n.querySelector("#account-password").value = "", t(), _(), o.textContent = "Signing out…", s.disabled = !0;
		let e = !1;
		try {
			let { error: t } = await u.auth.signOut({ scope: "local" });
			e = !!t, o.textContent = t ? "Private view cleared. Sign-out could not be confirmed; retry before leaving a shared device." : "Signed out on this browser. Private view cleared.";
		} catch {
			e = !0, o.textContent = "Private view cleared. Sign-out could not be confirmed; retry before leaving a shared device.";
		}
		m = !1, h = e, s.disabled = !u, _();
	}), u) {
		let e = !1;
		u.auth.onAuthStateChange((t, n) => {
			e = !0, t === "SIGNED_IN" && !m && !h && (p = !1), queueMicrotask(() => v(n));
		}), u.auth.getSession().then(({ data: t, error: n }) => {
			e || p || n || v(t?.session), n && (o.textContent = "Account session unavailable. Guest trips remain available.");
		}).catch(() => {
			o.textContent = "Account session unavailable. Guest trips remain available.";
		}), o.textContent = "Checking account session. Guest trips remain available.";
	} else s.disabled = !0, o.textContent = "Account storage is not configured yet. Guest trips remain available.";
	return _(), {
		isPrivate: () => a.value === "private" && !!f,
		cloud: d,
		label: () => a.value === "private" && f ? "Private account" : "This browser"
	};
}
// src/main.js
var E = f("calculator"), D = document.querySelector("#calculator"), oe = D.elements.destination, O = D.elements.currency, k = document.querySelector("#result-content"), A = document.querySelector("#form-status"), se = [
	"subtotal",
	"charges",
	"tipPercent",
	"diners"
], j = D.elements.splitMode, M = document.querySelector("#person-fields"), ce = document.querySelector("#person-subtotals"), le = re(() => window.localStorage), ue = document.querySelector("#save-result"), N = document.querySelector("#save-trip"), P = document.querySelector("#history-trip"), F = document.querySelector("#save-status"), I = document.querySelector("#target-currency"), de = document.querySelector("#convert-total"), L = document.querySelector("#conversion-status"), fe = t(), R = !1, z = 0, B = null, V = !1, H, U = 0, W = 0, G = !1, K = null;
function q(e) {
	K = e;
}
function pe(e) {
	return e.value === "" && e.hasAttribute("data-default-hint") ? e.placeholder : e.value;
}
function J() {
	let e = Object.fromEntries([
		"destination",
		"currency",
		...se,
		"splitMode"
	].map((e) => [e, pe(D.elements[e])]));
	return e.splitMode === "by_person" && (e.personSubtotals = [...M.querySelectorAll("input")].map((e) => e.value)), e;
}
function Y() {
	ue.disabled = G || !V || !N.value || !S(B, J());
}
function me() {
	de.disabled = R || !S(B, J()) || O.value === I.value;
}
function X() {
	z += 1, fe.reset(), R = !1, L.replaceChildren(), L.setAttribute("aria-busy", "false"), me(), S(B, J()) && O.value === I.value && (L.textContent = "Choose a target currency different from the bill currency.");
}
I.addEventListener("change", X), de.addEventListener("click", async () => {
	if (!S(B, J())) {
		X();
		return;
	}
	let e = B, t = I.value, n = ++z;
	R = !0, L.textContent = "Loading latest published reference rate…", L.setAttribute("aria-busy", "true"), me();
	try {
		let r = await fe.load({
			totalCents: e.result.totalCents,
			base: e.inputs.currency,
			target: t
		});
		if (n !== z || !r || e !== B || !S(e, J()) || t !== I.value) return;
		let i = (e, t) => new Intl.NumberFormat("en-US", {
			style: "currency",
			currency: t,
			currencyDisplay: "code"
		}).format(e / 100), a = document.createElement("p");
		a.textContent = `Original total: ${i(r.totalCents, r.base)}. Reference-rate estimate: ${i(r.convertedCents, r.target)}.`;
		let o = document.createElement("p");
		o.textContent = `1 ${r.base} = ${r.rate} ${r.target}. Rate date: ${r.rateDate} (latest published; may precede today).`, L.replaceChildren(a, o), E.track("conversion_succeeded");
	} catch (r) {
		n === z && e === B && S(e, J()) && t === I.value && (L.textContent = `${r.message} No conversion estimate is available.`, E.track("conversion_failed"));
	} finally {
		n === z && e === B && t === I.value && (R = !1, L.setAttribute("aria-busy", "false"), me());
	}
});
function he() {
	let e = g[oe.value];
	document.querySelector("#guidance-text").textContent = e.guidance;
	let t = document.querySelector("#guidance-source");
	t.textContent = e.source, t.href = e.url;
	let n = document.querySelector("#reviewed");
	n.textContent = e.reviewed, n.dateTime = e.reviewed;
}
function ge() {
	B = null, X(), F.textContent = "", Y(), k.replaceChildren();
	let e = document.createElement("p");
	e.textContent = "Inputs changed. Select Calculate & split for an updated result.", k.append(e), A.textContent = "";
}
function Z() {
	if (ce.hidden = j.value !== "by_person", ce.hidden) return;
	let e = pe(D.elements.diners).trim(), t = /^\d+$/.test(e) && Number(e) >= 1 && Number(e) <= 1e3 ? Number(e) : 0, n = [...M.querySelectorAll("input")].map((e) => e.value);
	M.replaceChildren();
	for (let e = 0; e < t; e += 1) {
		let t = document.createElement("label");
		t.htmlFor = `person-${e}`, t.textContent = `Diner ${e + 1} subtotal`;
		let r = document.createElement("input");
		r.id = `person-${e}`, r.name = `person-${e}`, r.inputMode = "decimal", r.value = n[e] ?? "", r.setAttribute("data-analytics-private", ""), r.setAttribute("aria-describedby", `person-help person-${e}-error`);
		let i = document.createElement("p");
		i.id = `person-${e}-error`, i.className = "error";
		let a = document.createElement("div");
		a.append(t, r, i), M.append(a);
	}
	document.querySelector("#personSubtotals-error").textContent = "";
}
j.addEventListener("change", Z), D.elements.diners.addEventListener("input", Z), D.elements.diners.addEventListener("change", Z), D.addEventListener("input", ge), D.addEventListener("change", ge), oe.addEventListener("change", he), D.addEventListener("submit", (e) => {
	e.preventDefault(), B = null, X(), F.textContent = "", Y();
	let t = h(J()), n = [
		...se,
		"splitMode",
		"personSubtotals",
		...[...M.querySelectorAll("input")].map((e) => e.id)
	];
	for (let e of n) document.querySelector(`#${e}-error`).textContent = t.errors[e] ?? "", D.elements[e]?.setAttribute("aria-invalid", String(!!t.errors[e]));
	Object.keys(t.errors).length ? (k.textContent = "Correct the highlighted fields to calculate your bill.", A.textContent = "Please correct the highlighted fields.", (D.elements[Object.keys(t.errors)[0]] ?? M.querySelector("input") ?? j).focus()) : (A.textContent = "", B = x(J()), X(), _e(k, t, O.value), document.querySelector("#results-title").focus(), E.track("calculation_succeeded"), Y());
});
function _e(e, t, n) {
	let r = (e) => new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: n,
		currencyDisplay: "code"
	}).format(e / 100);
	e.replaceChildren();
	let i = document.createElement("dl");
	for (let [e, n] of [
		["Subtotal", t.subtotalCents],
		["Tax / service charges added", t.chargesCents],
		["Additional tip", t.tipCents],
		["Total bill", t.totalCents]
	]) {
		let t = document.createElement("dt");
		t.textContent = e;
		let a = document.createElement("dd");
		a.textContent = r(n), i.append(t, a);
	}
	let a = document.createElement("h3");
	a.textContent = "Each person pays";
	let o = document.createElement("ol");
	t.shares.forEach((e, n) => {
		let i = document.createElement("li"), a = t.breakdown?.[n];
		i.textContent = a ? `Diner ${n + 1}: subtotal ${r(a.subtotalCents)} + charges ${r(a.chargesCents)} + tip ${r(a.tipCents)} = ${r(a.totalCents)}` : `Diner ${n + 1}: ${r(e)}`, o.append(i);
	});
	let s = document.createElement("p");
	s.className = "help", s.textContent = t.breakdown ? "Tip rounded once to the nearest cent (half cents round up). Charges and tip are allocated separately by subtotal using largest fractional remainder; ties follow diner order. Every component and all shares sum exactly." : "Tip rounded once to the nearest cent (half cents round up). The first diners receive any extra cents. Shares sum exactly to the total.", e.append(i, a, o, s);
}
function ve(e) {
	typeof q == "function" && q(null);
	let t = typeof U == "number" ? U : 0, n = document.querySelector("#history-list");
	n.replaceChildren(), document.querySelector("#saved-details").hidden = !0;
	let r = e.results.filter((e) => e.tripId === P.value).sort((e, t) => Date.parse(t.savedAt) - Date.parse(e.savedAt));
	if (r.length) for (let i of r) {
		let r = document.createElement("button");
		r.type = "button", r.className = "history-item", r.setAttribute("data-analytics-action", "open_saved_details"), r.textContent = `${g[i.inputs.destination].name} · ${i.inputs.currency} ${(i.result.totalCents / 100).toFixed(2)} · ${new Date(i.savedAt).toLocaleString()} — Open details`, r.addEventListener("click", () => {
			if (typeof U == "number" && t !== U) return;
			let n = document.querySelector("#saved-content"), r = document.querySelector("#saved-details");
			r.hidden = !1, _e(n, i.result, i.inputs.currency);
			let a = document.createElement("p");
			a.textContent = `Trip: ${e.trips.find((e) => e.id === i.tripId).name}. Destination: ${g[i.inputs.destination].name}. Currency: ${i.inputs.currency}. Inputs: subtotal ${i.inputs.subtotal}, charges ${i.inputs.charges}, additional tip ${i.inputs.tipPercent}%, diners ${i.inputs.diners}. Saved ${new Date(i.savedAt).toLocaleString()}. Split: ${(i.splitMode ?? i.inputs.splitMode ?? "equal") === "by_person" ? "By person" : "Equal split"}. Read-only snapshot; current guidance may differ.`, n.prepend(a), typeof q == "function" && q(i), E.track("saved_details_opened");
		}), n.append(r);
	}
	else {
		let t = document.createElement("p");
		t.textContent = e.trips.length ? P.value ? "No saved results in this trip yet." : "Select a trip to browse its saved results." : "No trips yet. Create one to save your next calculation.", n.append(t);
	}
}
function ye(e, t) {
	for (let n of [N, P]) {
		let r = t ?? n.value;
		n.replaceChildren();
		let i = document.createElement("option");
		i.value = "", i.textContent = "Select a trip", n.append(i);
		for (let t of e.trips) {
			let e = document.createElement("option");
			e.value = t.id, e.textContent = t.name, n.append(e);
		}
		e.trips.some((e) => e.id === r) && (n.value = r);
	}
	V = !0, document.querySelector("#storage-status").textContent = "", ve(e), Y();
}
function be(e) {
	K = null, V = !1, document.querySelector("#storage-status").textContent = e.message, document.querySelector("#history-list").replaceChildren(), document.querySelector("#history-list").textContent = "Saved history cannot be loaded.", document.querySelector("#saved-content").replaceChildren(), document.querySelector("#saved-details").hidden = !0, Y();
}
function Q(e) {
	if (H?.isPrivate()) return $(e);
	W++;
	try {
		ye(le.load(), e);
	} catch (e) {
		be(e);
	}
}
async function $(e) {
	let t = ++W, n = U;
	V = !1, Y(), document.querySelector("#storage-status").textContent = "Loading private trips…";
	try {
		let r = await H.cloud.load();
		t === W && n === U && H.isPrivate() && ye(r, e);
	} catch (e) {
		t === W && n === U && be(e);
	}
}
function xe() {
	K = null, U++, W++, G = !1, V = !1, N.replaceChildren(), P.replaceChildren(), document.querySelector("#history-list").replaceChildren(), document.querySelector("#saved-content").replaceChildren(), document.querySelector("#saved-details").hidden = !0, document.querySelector("#trip-name").value = "", document.querySelector("#trip-status").textContent = "", document.querySelector("#save-destination").textContent = `Save destination: ${H?.label() ?? "This browser"}`, ge(), Q();
}
async function Se() {
	let e = U, t = document.querySelector("#trip-status");
	t.textContent = "Creating private trip…";
	try {
		let n = await H.cloud.createTrip(document.querySelector("#trip-name").value);
		if (e !== U || !H.isPrivate()) return;
		document.querySelector("#trip-name").value = "", t.textContent = "Private account trip created.", await $(n.id);
	} catch (n) {
		e === U && (t.textContent = n.message);
	}
}
async function Ce() {
	if (G || !V) return;
	let e = U;
	G = !0, Y(), F.textContent = "Saving to private account…";
	try {
		let t = await H.cloud.save(N.value, B, J());
		if (e !== U || !H.isPrivate()) return;
		F.textContent = "Result saved to private account.", E.track("result_saved"), await $(t.tripId);
	} catch (t) {
		e === U && (F.textContent = t.message);
	} finally {
		e === U && (G = !1, Y());
	}
}
document.querySelector("#create-trip").addEventListener("submit", (e) => {
	if (e.preventDefault(), H?.isPrivate()) {
		Se();
		return;
	}
	let t = document.querySelector("#trip-status");
	t.textContent = "";
	try {
		let e = le.createTrip(document.querySelector("#trip-name").value);
		document.querySelector("#trip-name").value = "", Q(e.id), t.textContent = `Trip “${e.name}” created in this browser.`;
	} catch (e) {
		t.textContent = e.message;
	}
}), N.addEventListener("change", Y), P.addEventListener("change", () => Q()), ue.addEventListener("click", () => {
	if (H?.isPrivate()) Ce();
	else {
		F.textContent = "";
		try {
			Q(le.save(N.value, B, J()).tripId), F.textContent = "Result saved in this browser.", E.track("result_saved");
		} catch (e) {
			F.textContent = e.message;
		}
		Y();
	}
}), window.addEventListener("pageshow", (e) => {
	e.persisted && window.location.reload();
}), window.addEventListener("storage", (e) => {
	H?.isPrivate() || e.key !== "utility-suite.trips.v1" && e.key !== null || Q();
}), H = ae({
	onChange: xe,
	getSelectedBill: () => !H?.isPrivate() || !K || K.tripId !== P.value || document.querySelector("#saved-details").hidden ? null : {
		tripId: K.tripId,
		billId: K.id
	}
}), Q(), Z(), he();
