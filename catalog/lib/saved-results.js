const prefix = 'utility-suite.catalog-result.v1.';
const columns = 'id,tool_id,title,snapshot,created_at';
const table = 'utility_saved_results';

export function captureResult(root) {
  if (root.querySelector('[data-result-invalid]')) return [];
  const nodes = [...root.querySelectorAll('[data-result-label][data-result-value]')]
    .filter(node => node.getClientRects().length > 0);
  const missing = node => !node.dataset.resultValue.trim() || node.dataset.resultValue.trim() === '—';
  if (nodes.some(node => node.hasAttribute('data-result-primary') && missing(node))) return [];
  return nodes.filter(node => !missing(node)).map(({ dataset }) => ({
    label: dataset.resultLabel, value: dataset.resultValue,
    ...(dataset.resultNote ? { note: dataset.resultNote } : {}),
  }));
}

function valid(entry) {
  return typeof entry?.id === 'string' && typeof entry.tool_id === 'string'
    && typeof entry.title === 'string' && entry.title.trim().length > 0 && entry.title.length <= 80
    && Number.isFinite(Date.parse(entry.created_at)) && Array.isArray(entry.snapshot)
    && entry.snapshot.length > 0 && entry.snapshot.length <= 200
    && entry.snapshot.every(row => typeof row?.label === 'string' && typeof row.value === 'string'
      && (row.note === undefined || typeof row.note === 'string'));
}

export function browserHistory(storage) {
  return {
    async list() {
      const entries = [];
      for (let i = 0; i < storage.length; i++) {
        const key = storage.key(i);
        if (!key?.startsWith(prefix)) continue;
        let item;
        try { item = JSON.parse(storage.getItem(key)); } catch { continue; }
        if (valid(item) && key === prefix + item.id) entries.push(item);
      }
      return entries.sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id.localeCompare(a.id));
    },
    async save(entry) {
      if (!valid(entry)) throw new Error('Invalid saved result.');
      storage.setItem(prefix + entry.id, JSON.stringify(entry));
    },
    async remove(id) { storage.removeItem(prefix + id); },
  };
}

export function accountHistory(client, owner) {
  return {
    async list() {
      const { data, error } = await client.from(table).select(columns).eq('owner_id', owner)
        .order('created_at', { ascending: false }).order('id', { ascending: false }).limit(100);
      if (error) throw error;
      return data.filter(valid);
    },
    async save(entry) {
      if (!valid(entry)) throw new Error('Invalid saved result.');
      const { id, tool_id, title, snapshot } = entry;
      const { error } = await client.from(table).insert({ id, owner_id: owner, tool_id, title, snapshot });
      if (!error) return;
      // A retry after a lost response must confirm the same saved result.
      if (error.code === '23505') {
        const found = await client.from(table).select(columns).eq('owner_id', owner).eq('id', id).maybeSingle();
        const row = found.data;
        if (!found.error && valid(row) && row.title === title && row.tool_id === tool_id
            && row.snapshot.length === snapshot.length && row.snapshot.every((v, i) =>
              v.label === snapshot[i].label && v.value === snapshot[i].value && v.note === snapshot[i].note)) return;
      }
      throw error;
    },
    async remove(id) {
      const { error } = await client.from(table).delete().eq('owner_id', owner).eq('id', id);
      if (error) throw error;
    },
  };
}
