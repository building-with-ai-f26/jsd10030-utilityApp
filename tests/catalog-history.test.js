import test from 'node:test';
import assert from 'node:assert/strict';
import { browserHistory, accountHistory, captureResult } from '../catalog/lib/saved-results.js';

function memoryStorage() {
  const entries = new Map();
  return { get length() { return entries.size; }, key: i => [...entries.keys()][i],
    setItem: (k, v) => entries.set(k, v), getItem: k => entries.get(k), removeItem: k => entries.delete(k) };
}
const entry = { id: 'one', tool_id: 'workhours', title: 'Monday', created_at: '2026-11-30T12:00:00Z',
  snapshot: [{ label: 'Hours Worked', value: '8:00' }] };
test('guest snapshots survive reopening, preserve their value and retry by id', async () => {
  const storage = memoryStorage();
  const store = browserHistory(storage);
  await store.save(entry);
  await store.save(entry);
  const otherTab = browserHistory(storage);
  await otherTab.save({ ...entry, id: 'two', title: 'Tuesday', created_at: '2026-12-01T12:00:00Z' });
  assert.deepEqual((await store.list()).map(i => i.id), ['two', 'one']);
  await otherTab.remove('two');
  assert.deepEqual(await store.list(), [entry]);
});
test('guest lookup ignores other storage and malformed entries', async () => {
  const storage = memoryStorage();
  storage.setItem('utility-suite.trips.v1', JSON.stringify(entry));
  storage.setItem('utility-suite.catalog-result.v1.bad', '{');
  assert.deepEqual(await browserHistory(storage).list(), []);
  await assert.rejects(browserHistory(storage).save({ ...entry, snapshot: [] }));
});
test('capture selects visible declared results and skips an invalid main result', () => {
  function node(value, primary = false, visible = true) {
    return { dataset: { resultLabel: 'Age', resultValue: value }, getClientRects: () => visible ? [1] : [],
      hasAttribute: () => primary };
  }
  const root = nodes => ({ querySelector: () => null, querySelectorAll: selector => {
    assert.equal(selector, '[data-result-label][data-result-value]'); return nodes; } });
  assert.deepEqual(captureResult(root([node('26', true), node('hidden', false, false)])), [{ label: 'Age', value: '26' }]);
  assert.deepEqual(captureResult(root([node('—', true), node('20')])), []);
});
test('an unconfirmed private write propagates failure without a browser save', async () => {
  const client = { from: name => { assert.equal(name, 'utility_saved_results'); return { insert: async row => {
    assert.equal(row.owner_id, 'A'); assert.equal(row.id, entry.id); return { error: Error('offline') }; } }; } };
  await assert.rejects(accountHistory(client, 'A').save(entry), /offline/);
});

test('invalid field prevents capturing even a leftover result', () => {
  assert.deepEqual(captureResult({ querySelector: () => ({}) }), []);
});
