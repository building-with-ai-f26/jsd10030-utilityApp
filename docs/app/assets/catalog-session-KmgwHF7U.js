// catalog/lib/catalog-session.ts
var e = new Map(), t = {
	getItem(t) {
		return e.get(t) ?? null;
	},
	setItem(t, n) {
		e.set(t, String(n));
	},
	removeItem(t) {
		e.delete(t);
	}
};
export { t };
