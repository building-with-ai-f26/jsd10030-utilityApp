import { createAccountClient } from './account-client.js';
export { configuredSupabase } from './account-client.js';
import { createCloudTripStore } from './cloud-trips.js';

// This module never calls analytics or renders email/account IDs.
export function mountAccountUI({ onChange, document: doc = document, client: suppliedClient, getSelectedBill = () => null } = {}) {
  const selector = doc.querySelector('#storage-mode');
  const status = doc.querySelector('#account-status');
  const login = doc.querySelector('#sign-in');
  const logout = doc.querySelector('#sign-out');
  const form = doc.querySelector('#account-form');
  const url = import.meta.env?.VITE_SUPABASE_URL;
  let client = suppliedClient;
  if (!client) {
    try { client = createAccountClient(); }
    catch { /* Guest storage remains available if account setup fails. */ }
  }
  const cloud = client ? createCloudTripStore(client) : null;
  let owner = null;
  let signedOut = false;
  let signingOut = false;
  let retrySignOut = false;
  let authRevision = 0;
  let resetPrivacyCheck = () => {};
  selector.value = 'browser';
  function paint() {
    const option = doc.querySelector('#private-mode-option');
    option.disabled = !owner;
    logout.hidden = !owner && !signingOut && !retrySignOut;
    logout.disabled = signingOut;
    logout.textContent = signingOut ? 'Signing out…' : retrySignOut ? 'Retry sign out' : 'Sign out on this browser';
    form.hidden = Boolean(owner) || signingOut || retrySignOut;
  }
  function applySession(session) {
    const next = session?.user?.id ?? null;
    if (signingOut || retrySignOut || (signedOut && next)) return;
    const changed = next !== owner;
    owner = next;
    cloud?.setOwner(owner);
    if (changed) {
      resetPrivacyCheck();
      selector.value = owner ? 'private' : 'browser';
      onChange(); // Synchronous clearing before any asynchronous reads.
    }
    paint();
    status.textContent = owner ? 'Signed in. Choose browser or private account trips below.' : 'Guest mode. Trips stay in this browser.';
  }
  selector.addEventListener('change', () => {
    if (selector.value === 'private' && !owner) selector.value = 'browser';
    onChange();
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!client || login.disabled || signingOut || retrySignOut) return;
    const run = ++authRevision;
    signedOut = false;
    login.disabled = true;
    login.textContent = 'Signing in…';
    status.textContent = 'Signing in…';
    try {
      const { data, error } = await client.auth.signInWithPassword({
        email: doc.querySelector('#account-email').value.trim(), password: doc.querySelector('#account-password').value,
      });
      if (run !== authRevision) return;
      if (error || !data?.session) throw new Error('Sign-in failed. Check your credentials, email confirmation and connection.');
      applySession(data.session);
      doc.querySelector('#account-email').value = '';
    } catch {
      if (run === authRevision) status.textContent = 'Sign-in failed. Check your credentials, email confirmation and connection.';
    } finally {
      doc.querySelector('#account-password').value = '';
      login.disabled = !client;
      login.textContent = 'Sign in';
    }
  });
  logout.addEventListener('click', async () => {
    if (!client || signingOut || (!owner && !retrySignOut)) return;
    signingOut = true;
    signedOut = true; authRevision++; resetPrivacyCheck();
    owner = null; cloud?.setOwner(null);
    selector.value = 'browser';
    doc.querySelector('#account-email').value = '';
    doc.querySelector('#account-password').value = '';
    onChange(); // Remove all private DOM/state immediately, even if network sign-out fails.
    paint();
    status.textContent = 'Signing out…';
    login.disabled = true;
    let failed = false;
    try {
      const { error } = await client.auth.signOut({ scope: 'local' });
      failed = Boolean(error);
      status.textContent = error ? 'Private view cleared. Sign-out could not be confirmed; retry before leaving a shared device.' : 'Signed out on this browser. Private view cleared.';
    } catch { failed = true; status.textContent = 'Private view cleared. Sign-out could not be confirmed; retry before leaving a shared device.'; }
    // Retain a retry button on failure; never restore private results automatically here.
    signingOut = false; retrySignOut = failed; login.disabled = !client;
    paint();
  });
  if (client) {
    let sessionObserved = false;
    client.auth.onAuthStateChange((event, session) => {
      sessionObserved = true;
      if (event === 'SIGNED_IN' && !signingOut && !retrySignOut) signedOut = false;
      // Avoid calling other Supabase methods inside the auth callback/lock.
      queueMicrotask(() => applySession(session));
    });
    client.auth.getSession().then(({ data, error }) => {
      if (!sessionObserved && !signedOut && !error) applySession(data?.session);
      if (error) status.textContent = 'Account session unavailable. Guest trips remain available.';
    }).catch(() => { status.textContent = 'Account session unavailable. Guest trips remain available.'; });
    status.textContent = 'Checking account session. Guest trips remain available.';
  } else {
    login.disabled = true;
    status.textContent = 'Account storage is not configured yet. Guest trips remain available.';
  }
  paint();
  if (import.meta.env?.DEV && typeof window !== 'undefined' && ['localhost','127.0.0.1','[::1]'].includes(window.location.hostname) && client) {
    import('./local-privacy-ui.js').then(({ mountLocalPrivacyUI }) => {
      const privacy = mountLocalPrivacyUI({ client, projectOrigin: url, getExpectedOwner: () => owner, getSelectedBill, document: doc });
      resetPrivacyCheck = () => privacy?.reset();
    }).catch(() => { /* Optional development checker cannot break the calculator. */ });
  }
  return { isPrivate: () => selector.value === 'private' && Boolean(owner), cloud,
    label: () => selector.value === 'private' && owner ? 'Private account' : 'This browser' };
}
