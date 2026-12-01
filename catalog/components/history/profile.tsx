import * as React from 'react'
import type { useResultAccount } from './saved-results'

export function Profile({ account, returnLink, returnName }: {
  account: ReturnType<typeof useResultAccount>; returnLink: string; returnName: string
}) {
  const { owner, email, client, action, message, session } = account
  const stillHere = React.useRef(false)
  React.useEffect(() => {
    stillHere.current = true
    return () => { stillHere.current = false }
  }, [])

  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const address = form.elements.namedItem('email') as HTMLInputElement
    const password = form.elements.namedItem('password') as HTMLInputElement
    const startedAt = window.location.hash
    const success = await session.signIn({ email: address.value.trim(), password: password.value })
    password.value = ''
    if (!stillHere.current || window.location.hash !== startedAt) return
    if (success) window.location.replace(returnLink)
    else password.focus()
  }

  const signingIn = action === 'signing-in'
  const signingOut = action === 'signing-out'
  const retry = action === 'retry-sign-out'
  return <section className="profile-page" data-analytics-private aria-labelledby="profile-title">
    <h1 id="profile-title" className="history-title">Profile</h1>
    <div className="result-storage profile-card">
      {owner === undefined ? <p role="status">Checking your account…</p>
        : signingOut || retry ? <button className="primary-action" disabled={signingOut} onClick={session.signOut}>
          {retry ? 'Retry sign out' : 'Signing out…'}</button>
        : owner && !signingIn ? <>
          <p>Signed in as <strong className="profile-email">{email || 'Utility Suite member'}</strong></p>
          <button className="primary-action" onClick={session.signOut}>Sign out</button>
          <p><small>Signs out of this browser.</small></p>
        </> : client ? <form onSubmit={signIn}>
          <label>Email<input type="email" name="email" autoComplete="username" required readOnly={signingIn}/></label>
          <label>Password<input type="password" name="password" autoComplete="current-password" required readOnly={signingIn}/></label>
          <button type="submit" disabled={signingIn} className="primary-action">{signingIn ? 'Signing in…' : 'Sign in'}</button>
        </form> : <p>Account sign-in is unavailable in this build. You can still save results in this browser.</p>}
      <p role="status" aria-atomic="true">{message}</p>
    </div>
    <nav aria-label="Profile links" className="profile-links">
      <a href={returnLink}>{returnName}</a>
      {returnLink !== '#saved-results' && <a href="#saved-results">My results</a>}
    </nav>
  </section>
}
