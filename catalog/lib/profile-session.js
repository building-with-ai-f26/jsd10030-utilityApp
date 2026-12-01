// Keep only the display identity in React. Supabase owns the session and its tokens.
export function createProfileSession(auth) {
  let state = { owner: auth ? undefined : null, email: '', browser: false, draftVersion: 0, action: 'idle', message: '' };
  const listeners = new Set();
  function update(changes) {
    const leavingAccount = state.owner && 'owner' in changes && changes.owner !== state.owner;
    state = { ...state, ...changes, draftVersion: state.draftVersion + (leavingAccount ? 1 : 0) };
    for (const listener of listeners) listener();
  }
  function acceptUser(user) {
    const owner = user?.id ?? null;
    const email = user?.email ?? '';
    if (owner === state.owner && email === state.email) return;
    update({ owner, email, browser: owner === state.owner && state.browser, message: state.action === 'signing-in' ? state.message : '' });
  }

  return {
    snapshot: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    listen() {
      if (!auth) return;
      const { data } = auth.onAuthStateChange((event, session) => {
        // A failed or pending sign-out must keep private results off screen.
        if (state.action === 'signing-out' || state.action === 'retry-sign-out') {
          if (event === 'SIGNED_OUT' && state.action === 'retry-sign-out') {
            update({ action: 'idle', message: 'Signed out on this browser.' });
          }
          return;
        }
        acceptUser(session?.user);
      });
      return () => data.subscription.unsubscribe();
    },
    chooseBrowser(browser) { update({ browser }); },
    async signIn(credentials) {
      if (!auth || state.action !== 'idle' || state.owner !== null) return false;
      update({ action: 'signing-in', message: 'Signing in…' });
      try {
        const { data, error } = await auth.signInWithPassword(credentials);
        if (error || !data?.session?.user?.id) throw new Error();
        acceptUser(data.session.user);
        update({ action: 'idle', message: '' });
        return true;
      } catch {
        update({ action: 'idle', message: 'Sign-in failed. Check your email and password, then try again.' });
        return false;
      }
    },
    async signOut() {
      if (!auth || !(state.action === 'retry-sign-out' || (state.action === 'idle' && state.owner))) return;
      update({ owner: null, email: '', browser: false, action: 'signing-out', message: 'Signing out…' });
      try {
        const { error } = await auth.signOut({ scope: 'local' });
        if (error) throw error;
        update({ action: 'idle', message: 'Signed out on this browser.' });
      } catch {
        update({ action: 'retry-sign-out', message: 'Your private results are hidden. Sign-out could not be confirmed. Try again.' });
      }
    },
  };
}
