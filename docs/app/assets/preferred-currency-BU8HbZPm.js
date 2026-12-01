import "./rolldown-runtime-QGRDbDUS.js";
import { t as e } from "./catalog-session-KmgwHF7U.js";
import { n as t } from "./jsx-runtime-DGTr9x7_.js";
t();
var n = "webos-calc-currency-v1", r = "webos-calc-currency-change";
function i() {
	if (typeof window > "u") return null;
	try {
		return e.getItem(n);
	} catch {
		return null;
	}
}
function a(t) {
	if (typeof window < "u") try {
		e.setItem(n, t), window.dispatchEvent(new Event(r));
	} catch {}
}
function o(e = "USD") {
	return i() ?? e;
}
function s(e) {
	a(e);
}
export { s as n, o as t };
