import test from 'node:test';
import assert from 'node:assert/strict';
import { createProfileSession } from '../catalog/lib/profile-session.js';
import { profileLink, profileReturnLink, readCatalogRoute } from '../catalog/lib/profile-route.js';

const a = { id: 'A', email: 'a@example.test' };
const b = { id: 'B', email: 'b@example.test' };
function fixture(actions = {}) {
  let publish;
  const auth = { ...actions, onAuthStateChange(callback) {
    publish = callback;
    return { data: { subscription: { unsubscribe() { publish = null; } } } };
  } };
  const model = createProfileSession(auth);
  const stop = model.listen();
  return { model, stop, publish: (event, user) => publish?.(event, user ? { user } : null) };
}

test('initial session restores the email, refresh preserves browser choice, account switch resets it', () => {
  const { model, publish, stop } = fixture();
  assert.equal(model.snapshot().owner, undefined);
  publish('INITIAL_SESSION', a);
  assert.equal(model.snapshot().email, a.email);
  model.chooseBrowser(true);
  publish('TOKEN_REFRESHED', a);
  assert.equal(model.snapshot().browser, true);
  publish('SIGNED_IN', b);
  assert.equal(model.snapshot().email, b.email);
  assert.equal(model.snapshot().browser, false);
  assert.equal(model.snapshot().draftVersion, 1);
  publish('SIGNED_OUT', null);
  assert.equal(model.snapshot().email, '');
  stop();
});

test('sign-in publishes progress immediately, permits one attempt and preserves the guest calculator', async () => {
  let resolve;
  let calls = 0;
  const { model, publish } = fixture({ signInWithPassword() {
    calls++;
    return new Promise(done => { resolve = done; });
  } });
  publish('INITIAL_SESSION', null);
  const request = model.signIn({});
  assert.equal(model.snapshot().action, 'signing-in');
  assert.equal(await model.signIn({}), false);
  publish('SIGNED_IN', a);
  resolve({ data: { session: { user: a } } });
  assert.equal(await request, true);
  assert.equal(calls, 1);
  assert.equal(model.snapshot().owner, 'A');
  assert.equal(model.snapshot().draftVersion, 0);
});

test('sign-out immediately hides identity, uses this browser, and permits retry on failure', async () => {
  const requests = [];
  const { model, publish } = fixture({ signOut(options) {
    assert.deepEqual(options, { scope: 'local' });
    return new Promise(resolve => requests.push(resolve));
  } });
  publish('INITIAL_SESSION', a);
  const first = model.signOut();
  assert.equal(model.snapshot().email, '');
  assert.equal(model.snapshot().owner, null);
  assert.equal(model.snapshot().action, 'signing-out');
  await model.signOut();
  assert.equal(requests.length, 1);
  requests[0]({ error: new Error('fixture') });
  await first;
  publish('TOKEN_REFRESHED', a);
  assert.equal(model.snapshot().owner, null);
  assert.equal(model.snapshot().action, 'retry-sign-out');
  const retry = model.signOut();
  requests[1]({});
  await retry;
  assert.equal(model.snapshot().action, 'idle');
  publish('SIGNED_IN', b);
  assert.equal(model.snapshot().email, b.email);
});

test('invalid credentials leave sign-in available and provider details out of the message', async () => {
  const { model, publish } = fixture({ async signInWithPassword() { throw new Error('private detail'); } });
  publish('INITIAL_SESSION', null);
  assert.equal(await model.signIn({}), false);
  assert.equal(model.snapshot().action, 'idle');
  assert.equal(model.snapshot().owner, null);
  assert.doesNotMatch(model.snapshot().message, /private detail/);
});

test('profile return destinations stay within the suite and work under a deployment subpath', () => {
  const ids = new Set(['workhours']);
  for (const page of ['', 'saved-results', 'workhours', 'trips']) {
    assert.deepEqual(readCatalogRoute(profileLink(page), ids), { profile: true, page });
  }
  for (const value of ['//example.test', '../other', 'workhours/extra', '%2F%2Fexample.test']) {
    assert.equal(readCatalogRoute('#profile/' + value, ids).page, '');
  }
  assert.deepEqual(readCatalogRoute('#workhours', ids), { profile: false, page: 'workhours' });
  assert.equal(profileReturnLink('saved-results'), '#saved-results');
  assert.equal(profileReturnLink('trips'), '../#account-panel');
  assert.equal(profileReturnLink(''), '#');
});
