import * as React from 'react'
import { createAccountClient } from '../../../src/account-client.js'
import { accountHistory, browserHistory, captureResult } from '../../lib/saved-results.js'
import { createProfileSession } from '../../lib/profile-session.js'
import { profileLink } from '../../lib/profile-route.js'
import tools from '../../tools.json'

type Line = { label: string; value: string; note?: string }
type Entry = { id: string; tool_id: string; title: string; created_at: string; snapshot: Line[] }
type Store = { list(): Promise<Entry[]>; save(entry: Entry): Promise<void>; remove(id: string): Promise<void> }
type Tool = typeof tools[number]

function ResultLines({ lines }: { lines: Line[] }) {
  return <dl className="result-lines">{lines.map((line, i) =>
    <div key={i}><dt>{line.label}</dt><dd>{line.value}{line.note && <small>{line.note}</small>}</dd></div>
  )}</dl>
}

function SaveResult({ tool, source, store, privateMode }: {
  tool: Tool; source: React.RefObject<HTMLDivElement | null>; store: Store; privateMode: boolean
}) {
  const [draft, setDraft] = React.useState<Entry | null>(null)
  const [title, setTitle] = React.useState('')
  const [message, setMessage] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const saving = React.useRef(false)
  function preview() {
    const snapshot = source.current && captureResult(source.current)
    if (!snapshot?.length) { setMessage('Get a result in the calculator first.'); return }
    setTitle('')
    setDraft({ id: crypto.randomUUID(), tool_id: tool.id, title: tool.name, snapshot,
      created_at: new Date().toISOString() })
    setMessage('')
  }
  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (!draft || saving.current) return
    if (source.current?.querySelector('[data-result-invalid]')) {
      setDraft(null); setMessage('Correct the invalid input before saving.'); return
    }
    saving.current = true
    setBusy(true)
    try {
      await store.save({ ...draft, title: title.trim() || tool.name })
      setMessage(privateMode ? 'Saved to your account.' : 'Saved in this browser.')
      setDraft(null)
    } catch (e) {
      setMessage(e?.code === '23514' ? 'Could not save. Check the result size or remove an old result if your account has 100 saves.'
        : 'Save could not be confirmed. Check your connection or browser storage, then retry.')
    } finally { saving.current = false; setBusy(false) }
  }
  return <>
    {draft ? <form onSubmit={save}>
      <label>Name this result <small>(optional)</small>
        <input autoFocus value={title} maxLength={80} disabled={busy} placeholder={tool.name}
          onChange={e => { setTitle(e.target.value); setDraft({ ...draft, id: crypto.randomUUID() }) }}/>
      </label>
      <details><summary>Values to save</summary><ResultLines lines={draft.snapshot}/></details>
      <div className="result-actions"><button type="submit" className="primary-action" disabled={busy}>
        {busy ? 'Saving…' : privateMode ? 'Save to my account' : 'Save in this browser'}
      </button><button type="button" disabled={busy} onClick={() => { setDraft(null); setMessage('') }}>Cancel</button></div>
    </form> : <div className="result-actions"><button className="primary-action" type="button" onClick={preview}>Save result</button>
        <a href="#saved-results">View saved results</a></div>}
    <p role="status">{message}</p>
  </>
}

function HistoryList({ store, privateMode }: { store: Store; privateMode: boolean }) {
  const [items, setItems] = React.useState<Entry[] | null>(null)
  const [error, setError] = React.useState('')
  const [revision, refresh] = React.useReducer(n => n + 1, 0)
  const [confirm, setConfirm] = React.useState<string | null>(null)
  const [search, setSearch] = React.useState('')
  React.useEffect(() => {
    let active = true
    setError('')
    store.list().then(rows => { if (active) setItems(rows) })
      .catch(() => { if (active) { setItems(null); setError('Results could not be loaded.') } })
    return () => { active = false }
  }, [store, revision])
  React.useEffect(() => {
    if (privateMode) return
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [privateMode])
  async function remove(id: string) {
    try { await store.remove(id); setConfirm(null); refresh() }
    catch { setError('Removal could not be confirmed. Reload your results to check.') }
  }
  const query = search.trim().toLowerCase()
  const visible = items?.filter(item => {
    const name = tools.find(tool => tool.id === item.tool_id)?.name ?? ''
    return (item.title + ' ' + name).toLowerCase().includes(query)
  })
  return <>
    {error && <p role="alert">{error} <button onClick={refresh}>Reload results</button></p>}
    {!error && !items && <p role="status">Loading saved results…</p>}
    {items?.length === 0 && <p>No saved results here yet. Open a calculator and choose Save result.</p>}
    {Boolean(items?.length) && <label>Find a saved result
      <input type="search" placeholder="Name or calculator" value={search} onChange={e => setSearch(e.target.value)}/>
    </label>}
    {Boolean(items?.length) && !visible?.length && <p>No results match your search.</p>}
    {visible?.map(item => <details className="saved-entry" key={item.id}>
      <summary><strong>{item.title}</strong><small>{tools.find(t => t.id === item.tool_id)?.name || 'Calculator'}
        {' · '}{new Date(item.created_at).toLocaleString()}</small></summary>
      <ResultLines lines={item.snapshot}/>
      <div className="result-actions">
        {confirm === item.id ? <>
          <button onClick={() => remove(item.id)}>Confirm removal</button>
          <button onClick={() => setConfirm(null)}>Keep result</button>
        </> : <button onClick={() => setConfirm(item.id)}>Remove result</button>}
      </div>
    </details>)}
  </>
}

export function useResultAccount() {
  const [client] = React.useState(() => {
    try { return createAccountClient() } catch { return null }
  })
  const [session] = React.useState(() => createProfileSession(client?.auth))
  const state = React.useSyncExternalStore(session.subscribe, session.snapshot)
  const { owner, browser } = state
  const privateMode = Boolean(owner) && !browser
  React.useEffect(() => session.listen(), [session])
  React.useEffect(() => {
    const resume = (e: PageTransitionEvent) => { if (e.persisted) window.location.reload() }
    window.addEventListener('pageshow', resume)
    return () => window.removeEventListener('pageshow', resume)
  }, [])
  const store = React.useMemo<Store>(() => {
    if (privateMode) return accountHistory(client, owner)
    // Access storage inside the operation so blocked storage can be reported in the UI.
    return { list: async () => browserHistory(localStorage).list(),
      save: async e => browserHistory(localStorage).save(e), remove: async id => browserHistory(localStorage).remove(id) }
  }, [client, owner, privateMode])
  return { ...state, client, session, privateMode, store }
}

export function SavedResults({ account, tool, source }: {
  account: ReturnType<typeof useResultAccount>; tool?: Tool; source: React.RefObject<HTMLDivElement | null>
}) {
  const { owner, client, privateMode, store } = account
  if (owner === undefined) return <p role="status">Checking account…</p>
  const profile = profileLink(tool?.id ?? 'saved-results')
  if (account.action === 'retry-sign-out' || account.action === 'signing-out') {
    return <p role="status">Private results are hidden. <a href={profile}>Go to Profile</a></p>
  }
  const scope = privateMode ? owner : 'browser'
  return <section className="result-storage" data-analytics-private>
    {owner ? <label>Save and browse in
      <select value={privateMode ? 'account' : 'browser'} onChange={e => account.session.chooseBrowser(e.target.value === 'browser')}>
        <option value="account">My account · across devices</option><option value="browser">This browser</option>
      </select></label> : <p>Guest results stay in this browser. {client && <a href={profile}>Sign in</a>}</p>}
    {tool ? <SaveResult key={tool.id + scope} {...{ tool, source, privateMode, store }}/>
      : <HistoryList key={scope} {...{ store, privateMode }}/>}
  </section>
}
