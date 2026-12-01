import * as React from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, ArrowUpRight, Search, X, LayoutGrid, CircleUserRound } from 'lucide-react'
import tools from './tools.json'
import * as toolIcons from './tool-icons'
import { SavedResults, useResultAccount } from './components/history/saved-results'
import { Profile } from './components/history/profile'
import { profileLink, profileReturnLink, readCatalogRoute } from './lib/profile-route.js'
import './calculator.css'
import './catalog.css'

const categories = ['All', 'Travel', 'Personal', 'Finance', 'Convert', 'Business']
const modules = import.meta.glob<Record<string, React.ComponentType>>('./components/calculators/*.tsx')
const components = new Map(tools.map(tool => {
  const load = modules['./components/calculators/' + tool.module + '.tsx']
  return [tool.id, React.lazy(async () => ({ default: (await load())[tool.component] }))]
}))

const toolIds = new Set(components.keys())
function currentRoute() { return readCatalogRoute(window.location.hash, toolIds) }

class ToolBoundary extends React.Component<React.PropsWithChildren, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed) return <p role="alert">This utility could not open. <a href="#">Return to all utilities</a> or <button onClick={() => window.location.reload()}>reload it</button>.</p>
    return this.props.children
  }
}

function ToolList({ items, essentials = false }: { items: typeof tools, essentials?: boolean }) {
  return <ul className={'tool-list' + (essentials ? ' essentials' : '')}>
    {items.map(item => {
      const Icon = toolIcons[item.id as keyof typeof toolIcons]
      return <li key={item.id}><a href={'#' + item.id} data-category={item.category}>
        <span className="tool-glyph" aria-hidden="true"><Icon strokeWidth={1.8}/></span>
        <div className="tool-copy">
          <span className="tool-category">{item.category}</span>
          <h3>{item.name}</h3><p>{item.description}</p>
        </div>
      </a></li>
    })}
  </ul>
}

function Catalog() {
  const account = useResultAccount()
  const [{ page: active, profile }, setRoute] = React.useState(currentRoute)
  const [category, setCategory] = React.useState('All')
  const [query, setQuery] = React.useState('')
  const main = React.useRef<HTMLElement>(null)
  const source = React.useRef<HTMLDivElement>(null)
  const viewingHistory = active === 'saved-results'
  const search = React.useRef<HTMLInputElement>(null)
  React.useEffect(() => {
    const change = () => setRoute(currentRoute())
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  const tool = tools.find(item => item.id === active)
  React.useEffect(() => {
    document.title = (profile ? 'Profile' : viewingHistory ? 'My results' : tool?.name || 'All utilities') + ' · Utility Suite'
    main.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [active, profile, tool, viewingHistory])
  const returnName = viewingHistory ? 'My results' : active === 'trips' ? 'Travel Tipping' : tool?.name ?? 'All utilities'
  const Component = components.get(active)
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const browseAll = category === 'All' && words.length === 0
  const matches = tools.filter(item => {
    if (category !== 'All' && category !== item.category) return false
    const text = [item.name, item.description, item.category, item.module, item.id].join(' ').toLowerCase()
    return words.every(word => text.includes(word))
  })
  return <>
    <header className="topline"><div>
      <a href="#" className="wordmark"><LayoutGrid size={19} aria-hidden="true"/>Utility Suite</a>
      <nav className="suite-nav" aria-label="Suite"><a className="trip-link" href="#saved-results">My results</a>
      <a href="../" className="trip-link">Travel Tipping &amp; saved trips <ArrowUpRight size={15} aria-hidden="true"/></a>
      <a className="profile-link" href={profileLink(active)} aria-current={profile ? 'page' : undefined}>
        <CircleUserRound size={18} aria-hidden="true"/> Profile</a></nav>
    </div></header>
    <main className={active || profile ? 'tool-shell' : 'directory'} tabIndex={-1} ref={main}>
      {profile && <Profile account={account} returnName={returnName} returnLink={profileReturnLink(active)}/>}
      <div hidden={profile}>
      {active ? <>
        <a className="back-link" href="#"><ArrowLeft size={16} aria-hidden="true"/> All utilities</a>
        {viewingHistory ? <><h1 className="history-title">My results</h1>{!profile && <SavedResults account={account} source={source}/>}</> : tool && Component ? <ToolBoundary key={active + account.draftVersion}>
          <React.Suspense fallback={<p role="status">Opening {tool.name}…</p>}><div ref={source} data-analytics-private><Component/></div>
            {!profile && tool.id !== 'qr' && <SavedResults account={account} source={source} tool={tool}/>}
          </React.Suspense>
        </ToolBoundary> : <p role="status">This utility link does not match a tool in the catalog.</p>}
      </> : <>
        <h1>All utilities</h1>
        <div className="search-wrap">
          <Search size={20} aria-hidden="true"/>
          <input ref={search} aria-label="Search utilities" placeholder="Search by name or task" value={query} onChange={e => setQuery(e.target.value)}/>
          {query && <button aria-label="Clear search" onClick={() => { setQuery(''); search.current?.focus() }}><X size={18}/></button>}
        </div>
        <nav className="category-list" aria-label="Filter utilities by category">
          {categories.map(c => <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
        </nav>
        <p aria-live="polite" className="match-count">{matches.length} {matches.length === 1 ? 'utility' : 'utilities'}</p>
        {browseAll ? <>
          <section className="catalog-section" aria-labelledby="essential-title">
            <h2 id="essential-title">Everyday essentials</h2>
            <ToolList items={tools.slice(0, 6)} essentials/>
          </section>
          <section className="catalog-section" aria-labelledby="more-title">
            <h2 id="more-title">More utilities</h2>
            <ToolList items={tools.slice(6)}/>
          </section>
        </> : matches.length ? <ToolList items={matches}/> :
          <p>No utilities match. <button className="clear-filters" onClick={() => { setCategory('All'); setQuery(''); search.current?.focus() }}>Clear filters</button></p>}
      </>}
      </div>
    </main>
  </>
}

createRoot(document.getElementById('catalog-root')!).render(<Catalog/>)
