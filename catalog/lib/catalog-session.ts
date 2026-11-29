// Preferences and provisional results live only while the catalog page is open.
// Keep these keys separate from Travel Tipping's private and guest trip stores.
const values = new Map<string, string>()

export const catalogSession = {
  getItem(key: string) { return values.get(key) ?? null },
  setItem(key: string, value: string) { values.set(key, String(value)) },
  removeItem(key: string) { values.delete(key) },
}
