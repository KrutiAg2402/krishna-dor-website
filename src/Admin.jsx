import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Download, FileUp, Plus, Search, Trash2, X } from 'lucide-react'
import { categories } from './data/products'

const emptyProduct = () => ({ id: '', name: '', category: 'laddu', description: '', images: [''], tag: 'Laddu Gopal Ji', tags: [], festival: '', festivals: [], price: '', available: true })
const GITHUB_OWNER = 'KrutiAg2402'
const GITHUB_REPO = 'krishna-dor-website'
const GITHUB_BRANCH = 'design/mock-website-refresh'
const GITHUB_PATH = 'public/products.json'
const SETTINGS_PATH = 'public/site-settings.json'
const encodeBase64 = (value) => { const bytes = new TextEncoder().encode(value); let binary = ''; bytes.forEach((byte) => { binary += String.fromCharCode(byte) }); return btoa(binary) }
const decodeBase64 = (value) => { const binary = atob(value.replace(/\\s/g, '')); const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0)); return new TextDecoder().decode(bytes) }
const categoryLabel = Object.fromEntries(categories.filter((item) => item.id !== 'all').map((item) => [item.id, item.label]))
const FESTIVALS = ['New Year', 'Makar Sankranti', 'Republic Day', 'Independence Day', 'Teej', 'Holi', 'Maha Shivratri', 'Ram Navami', 'Hanuman Jayanti', 'Akshaya Tritiya', 'Raksha Bandhan', 'Janmashtami', 'Ganesh Chaturthi', 'Navratri', 'Dussehra', 'Karwa Chauth', 'Diwali', 'Govardhan Puja', 'Bhai Dooj', 'Christmas', 'Other']
function validateCatalogue(value) {
  if (!Array.isArray(value)) throw new Error('The JSON file must contain an array of products.')
  const ids = new Set()
  return value.map((item, index) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) throw new Error(`Product ${index + 1} must be an object.`)
    const id = String(item.id || '').trim()
    if (!id || ids.has(id)) throw new Error(`Product ${index + 1} has a missing or duplicate ID.`)
    ids.add(id)
    if (!String(item.name || '').trim()) throw new Error(`Product ${id} needs a name.`)
    if (!categoryLabel[item.category]) throw new Error(`Product ${id} has an invalid category.`)
    if (!Array.isArray(item.images) || item.images.length < 1 || item.images.some((image) => typeof image !== 'string' || !image.trim())) throw new Error(`Product ${id} needs at least one image path.`)
    const price = item.price === '' || item.price == null ? null : Number(item.price)
    if (price !== null && (!Number.isFinite(price) || price < 0)) throw new Error(`Product ${id} has an invalid price.`)
    const allowedTags = ['recommended', 'festival']
    const tags = Array.isArray(item.tags) ? [...new Set(item.tags)] : (item.featured === true ? ['recommended'] : [])
    if (tags.some((value) => !allowedTags.includes(value))) throw new Error(`Product ${id} has an unsupported tag.`)
    const legacyFestival = typeof item.festival === 'string' && FESTIVALS.includes(item.festival) ? item.festival : ''
    const festivals = [...new Set([...(Array.isArray(item.festivals) ? item.festivals : []), ...(legacyFestival ? [legacyFestival] : [])])]
    if (festivals.some((festival) => !FESTIVALS.includes(festival))) throw new Error(`Product ${id} has an unsupported festival.`)
    return { id, name: String(item.name).trim(), category: item.category, description: String(item.description || ''), images: item.images.map((image) => image.trim()), tag: String(item.tag || categoryLabel[item.category]), tags: tags.filter((value) => value !== 'festival'), festivals, price, available: item.available !== false }
  })
}
export default function Admin() {
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [status, setStatus] = useState('Loading catalogue…')
  const [error, setError] = useState('')
  const [token, setToken] = useState('')
  const [connected, setConnected] = useState(false)
  const [saving, setSaving] = useState(false)
  const [catalogueSha, setCatalogueSha] = useState('')
  const [settingsSha, setSettingsSha] = useState('')
  const [homepageFestivals, setHomepageFestivals] = useState(['Makar Sankranti'])
  const fileRef = useRef(null)
  useEffect(() => {
    fetch('/products.json', { cache: 'no-cache' }).then((response) => { if (!response.ok) throw new Error('Could not load /products.json'); return response.json() }).then((data) => { setProducts(validateCatalogue(data)); setStatus('Catalogue loaded') }).catch((reason) => { setError(reason.message); setStatus('Catalogue could not be loaded') })
  }, [])
  const visible = useMemo(() => products.filter((product) => (filter === 'all' || product.category === filter) && (product.name + ' ' + product.id).toLowerCase().includes(query.toLowerCase())), [products, filter, query])
  const connectGitHub = async () => {
    if (!token.trim()) { setError('Enter a fine-grained GitHub token first.'); return }
    setError('')
    setStatus('Checking GitHub access…')
    try {
      const response = await fetch(`https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${GITHUB_PATH}?ref=${GITHUB_BRANCH}`, { headers: { Authorization: `Bearer ${token.trim()}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'GitHub authentication failed.')
      const parsed = validateCatalogue(JSON.parse(decodeBase64(data.content)))
      const settingsResponse = await fetch(`https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${SETTINGS_PATH}?ref=${GITHUB_BRANCH}`, { headers: { Authorization: `Bearer ${token.trim()}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } })
      if (!settingsResponse.ok) throw new Error('Could not load site-settings.json from GitHub.')
      const settingsData = await settingsResponse.json()
      const settings = JSON.parse(decodeBase64(settingsData.content))
      const selectedFestivals = Array.isArray(settings.homepageFestivals) ? settings.homepageFestivals : [settings.homepageFestival || 'Makar Sankranti']
      if (!selectedFestivals.length || selectedFestivals.some((festival) => !FESTIVALS.includes(festival) || festival === 'Other')) throw new Error('site-settings.json has an unsupported or empty homepageFestivals list.')
      setProducts(parsed)
      setCatalogueSha(data.sha)
      setSettingsSha(settingsData.sha)
      setHomepageFestivals(selectedFestivals)
      setConnected(true)
      setStatus(`Connected to GitHub · ${parsed.length} products and homepage festival loaded`)
    } catch (reason) { setConnected(false); setError(reason.message); setStatus('Could not connect to GitHub') }
  }
  const publish = async () => {
    if (!connected || !token.trim() || !catalogueSha) { setError('Connect to GitHub before publishing.'); return }
    if (!homepageFestivals.length) { setError('Select at least one homepage festival.'); return }
    try {
      const clean = validateCatalogue(products)
      setSaving(true); setError(''); setStatus('Publishing catalogue to GitHub…')
      const response = await fetch(`https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${GITHUB_PATH}`, { method: 'PUT', headers: { Authorization: `Bearer ${token.trim()}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json', 'X-GitHub-Api-Version': '2022-11-28' }, body: JSON.stringify({ message: 'Update product catalogue from admin dashboard', content: encodeBase64(JSON.stringify(clean, null, 2) + '\n'), sha: catalogueSha, branch: GITHUB_BRANCH }) })
      const data = await response.json()
      if (!response.ok) throw new Error(response.status === 409 || response.status === 422 ? 'GitHub rejected the update because the catalogue changed or the token lacks permission. Reconnect to reload the latest JSON, then retry.' : (data.message || 'GitHub publish failed.'))
      setCatalogueSha(data.content.sha)
      const settingsResponse = await fetch(`https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${SETTINGS_PATH}`, { method: 'PUT', headers: { Authorization: `Bearer ${token.trim()}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json', 'X-GitHub-Api-Version': '2022-11-28' }, body: JSON.stringify({ message: 'Update homepage festival setting', content: encodeBase64(JSON.stringify({ homepageFestivals }, null, 2) + '\n'), ...(settingsSha ? { sha: settingsSha } : {}), branch: GITHUB_BRANCH }) })
      const settingsResult = await settingsResponse.json()
      if (!settingsResponse.ok) throw new Error(settingsResult.message || 'Product catalogue published, but homepage festival setting failed.')
      setSettingsSha(settingsResult.content.sha)
      setStatus(`Published catalogue and ${homepageFestivals.length} homepage festival${homepageFestivals.length === 1 ? '' : 's'} · commit ${settingsResult.commit.sha.slice(0, 7)}. The website will update after hosting finishes its deployment.`)
    } catch (reason) { setError(reason.message); setStatus('Publish failed') }
    finally { setSaving(false) }
  }
  const save = (event) => {
    event.preventDefault()
    try {
      const candidate = { ...editing, images: editing.images.map((image) => image.trim()).filter(Boolean), price: editing.price === '' ? null : Number(editing.price) }
      const checked = validateCatalogue([...products.filter((item) => item.id !== candidate.id), candidate])
      setProducts(checked)
      setEditing(null)
      setError('')
      setStatus(connected ? 'Changes are ready to publish to GitHub.' : 'Changes are local. Connect GitHub to publish them directly.')
    } catch (reason) { setError(reason.message) }
  }
  const downloadFile = (filename, value) => {
    const blob = new Blob([JSON.stringify(value, null, 2) + '\n'], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    URL.revokeObjectURL(url)
  }
  const download = () => {
    try {
      const clean = validateCatalogue(products)
      downloadFile('products.json', clean)
      setStatus('products.json downloaded.')
      setError('')
    } catch (reason) { setError(reason.message) }
  }
  const downloadSettings = () => {
    if (!homepageFestivals.length) { setError('Select at least one homepage festival before downloading site settings.'); return }
    downloadFile('site-settings.json', { homepageFestivals })
    setStatus('site-settings.json downloaded.')
    setError('')
  }
  const importFile = async (file) => {
    if (!file) return
    try { const parsed = JSON.parse(await file.text()); setProducts(validateCatalogue(parsed)); setError(''); setStatus('Imported JSON. Review it, then download to export your changes.') }
    catch (reason) { setError(reason.message); setStatus('Import failed') }
    if (fileRef.current) fileRef.current.value = ''
  }
  const remove = (id) => {
    if (!window.confirm('Delete this product from the catalogue? Download and commit the JSON to publish the deletion.')) return
    setProducts((old) => old.filter((item) => item.id !== id))
    setStatus(connected ? 'Product removed locally. Publish to GitHub to commit the deletion.' : 'Product removed locally. Connect GitHub to publish the deletion.')
  }
  return <main className="min-h-screen bg-[#fffaf2] text-[#25423b]">
    <header className="border-b border-[#d9c39c] bg-[#fffdf8]"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5"><div><a href="/" className="inline-flex items-center gap-2 text-sm text-[#98652b]"><ArrowLeft size={16}/> Storefront</a><h1 className="mt-2 font-serif text-3xl text-[#084b45] sm:text-4xl">Krishna Dor · Product dashboard</h1><p className="mt-1 text-sm text-[#62665d]">Manage products, homepage festivals, and download your site JSON files.</p></div><div className="flex flex-wrap gap-2"><button onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-2 rounded-lg border border-[#b99a6a] px-4 py-3 text-sm font-semibold"><FileUp size={17}/> Import JSON</button><input ref={fileRef} type="file" accept=".json,application/json" className="hidden" onChange={(event) => importFile(event.target.files?.[0])}/><button onClick={download} className="inline-flex items-center gap-2 rounded-lg bg-[#084b45] px-4 py-3 text-sm font-semibold text-white"><Download size={17}/> Products JSON</button><button onClick={downloadSettings} className="inline-flex items-center gap-2 rounded-lg border border-[#b99a6a] px-4 py-3 text-sm font-semibold"><Download size={17}/> Site settings JSON</button></div></div></header>
    <div className="mx-auto max-w-6xl px-5 py-6">
      <section className="mb-6 rounded-xl border border-[#d9c39c] bg-[#f5ecdc] p-4 text-sm leading-6"><b>GitHub publishing:</b> create a fine-grained personal access token restricted to this repository, with Contents: Read and write. Paste it below to load and publish the catalogue directly. The token is kept only in this page's memory and is never saved to localStorage or committed. Anyone who can access this dashboard while your token is active could use its repository write access; sign out and close the page when finished. Product photos are still added to GitHub separately.</section>
      {error && <p role="alert" className="mb-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <section className="mb-5 rounded-xl border border-[#d9c39c] bg-white p-4"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-serif text-xl text-[#084b45]">GitHub connection</h2><span className={'rounded-full px-3 py-1 text-xs font-semibold ' + (connected ? 'bg-[#e2f1e5] text-[#17633b]' : 'bg-[#f5ecdc] text-[#795324]')}>{connected ? 'Connected' : 'Not connected'}</span></div><p className="mt-1 text-xs text-[#62665d]">Repository: {GITHUB_OWNER}/{GITHUB_REPO} · branch: {GITHUB_BRANCH}</p><div className="mt-3 flex flex-col gap-2 sm:flex-row"><input type="password" autoComplete="off" spellCheck={false} value={token} onChange={(event) => { setToken(event.target.value); setConnected(false) }} placeholder="Fine-grained GitHub personal access token" className="min-w-0 flex-1 rounded-lg border border-[#d5c7ad] px-3 py-3 text-sm"/><button onClick={connectGitHub} className="rounded-lg border border-[#b99a6a] px-4 py-3 text-sm font-semibold">Connect / reload</button><button onClick={() => { setToken(''); setConnected(false); setCatalogueSha(''); setStatus('Disconnected from GitHub.'); }} className="rounded-lg border px-3 py-3 text-sm">Disconnect</button><button disabled={!connected || saving} onClick={publish} className="rounded-lg bg-[#084b45] px-4 py-3 text-sm font-semibold text-white disabled:opacity-40">{saving ? 'Publishing…' : 'Publish to GitHub'}</button></div><p className="mt-2 text-xs text-[#62665d]">Token permissions: this repository only → Contents: Read and write. The token is held in page memory only.</p></section><p role="status" className="mb-4 text-sm text-[#62665d]">{status} · {products.length} products</p>
      <section className="mb-5 rounded-xl border border-[#d9c39c] bg-white p-4"><h2 className="font-serif text-xl text-[#084b45]">Homepage festivals</h2><p className="mt-1 text-xs text-[#62665d]">Select one or more festivals to show on the homepage. Each selected festival gets its own Festival Special section. Changes are saved to site-settings.json when you publish.</p><div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{FESTIVALS.filter((value) => value !== 'Other').map((festival) => <label key={festival} className="flex items-center gap-2 rounded-lg border border-[#e5dac8] px-3 py-2 text-sm"><input type="checkbox" checked={homepageFestivals.includes(festival)} onChange={(event) => setHomepageFestivals((current) => event.target.checked ? [...current, festival] : current.filter((value) => value !== festival))}/>{festival}</label>)}</div><p className="mt-2 text-xs text-[#62665d]">{homepageFestivals.length} festival{homepageFestivals.length === 1 ? '' : 's'} selected. Select at least one.</p></section>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row"><label className="relative flex-1"><Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777]"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products…" className="w-full rounded-lg border border-[#d5c7ad] bg-white py-3 pl-10 pr-3 text-sm"/></label><select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-lg border border-[#d5c7ad] bg-white px-3 py-3 text-sm"><option value="all">All categories</option>{categories.filter((item) => item.id !== 'all').map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select><button onClick={() => setEditing({ ...emptyProduct(), id: 'new-' + Date.now() })} className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#084b45] px-4 py-3 text-sm font-semibold text-white"><Plus size={17}/> Add product</button></div>
      {editing && <div className="fixed inset-0 z-50 flex justify-end bg-[#17241f]/45 backdrop-blur-[2px]" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditing(null) }}><form onSubmit={save} className="flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-[#d9c39c] bg-[#fffaf2] shadow-2xl"><div className="sticky top-0 z-10 mb-4 flex items-center justify-between border-b border-[#e5dac8] bg-[#fffaf2] px-5 py-4"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#a47737]">Product details</p><h2 className="font-serif text-2xl text-[#084b45]">{products.some((item) => item.id === editing.id) ? 'Edit product' : 'New product'}</h2></div><button type="button" onClick={() => setEditing(null)} aria-label="Close editor"><X/></button></div><div className="flex-1 space-y-4 overflow-y-auto px-5 py-4"><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold">Product ID<input required readOnly={products.some((item) => item.id === editing.id)} value={editing.id} onChange={(event) => setEditing({ ...editing, id: event.target.value.trim() })} className="mt-1 w-full rounded-lg border p-3 font-normal"/></label><label className="text-sm font-semibold">Product name<input required value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} className="mt-1 w-full rounded-lg border p-3 font-normal"/></label><label className="text-sm font-semibold">Category<select value={editing.category} onChange={(event) => setEditing({ ...editing, category: event.target.value, tag: categoryLabel[event.target.value] })} className="mt-1 w-full rounded-lg border bg-white p-3 font-normal">{categories.filter((item) => item.id !== 'all').map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label><label className="text-sm font-semibold">Price (₹, optional)<input type="number" min="0" step="1" value={editing.price ?? ''} onChange={(event) => setEditing({ ...editing, price: event.target.value })} placeholder="Leave blank if quote-based" className="mt-1 w-full rounded-lg border p-3 font-normal"/></label><label className="text-sm font-semibold sm:col-span-2">Description<textarea rows="3" value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} className="mt-1 w-full rounded-lg border p-3 font-normal"/></label><label className="text-sm font-semibold sm:col-span-2">Image paths (one per line)<textarea required rows="3" value={editing.images.join('\n')} onChange={(event) => setEditing({ ...editing, images: event.target.value.split('\n') })} placeholder="/images/products/example.webp" className="mt-1 w-full rounded-lg border p-3 font-mono text-xs font-normal"/><span className="text-xs font-normal text-[#666]">Upload the image into the repository first, then enter its public path here, for example /images/products/my-poshak.webp.</span></label><label className="text-sm font-semibold">Display label<input value={editing.tag} onChange={(event) => setEditing({ ...editing, tag: event.target.value })} className="mt-1 w-full rounded-lg border p-3 font-normal"/></label><fieldset className="rounded-lg border border-[#e0d2b9] p-3"><legend className="px-1 text-sm font-semibold">Product tags</legend><div className="flex flex-wrap gap-5 text-sm"><label className="flex items-center gap-2"><input type="checkbox" checked={(editing.tags || []).includes('recommended')} onChange={(event) => setEditing({ ...editing, tags: event.target.checked ? [...new Set([...(editing.tags || []), 'recommended'])] : (editing.tags || []).filter((tag) => tag !== 'recommended') })}/> Recommended</label></div></fieldset><fieldset className="rounded-lg border border-[#e0d2b9] p-3 sm:col-span-2"><legend className="px-1 text-sm font-semibold">Festivals / occasions for this dress</legend><p className="mb-3 text-xs font-normal text-[#666]">Select every occasion this dress is suitable for. It can appear in multiple festival sections on the homepage.</p><div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{FESTIVALS.map((festival) => <label key={festival} className="flex items-center gap-2 text-sm font-normal"><input type="checkbox" checked={(editing.festivals || (editing.festival ? [editing.festival] : [])).includes(festival)} onChange={(event) => setEditing({ ...editing, festivals: event.target.checked ? [...new Set([...(editing.festivals || (editing.festival ? [editing.festival] : [])), festival])] : (editing.festivals || (editing.festival ? [editing.festival] : [])).filter((value) => value !== festival), festival: '' })}/>{festival}</label>)}</div></fieldset><div className="flex flex-wrap items-center gap-5 text-sm"><label className="flex items-center gap-2"><input type="checkbox" checked={editing.available !== false} onChange={(event) => setEditing({ ...editing, available: event.target.checked })}/> Available</label></div></div></div><div className="sticky bottom-0 flex justify-end gap-2 border-t border-[#e5dac8] bg-[#fffaf2] px-5 py-4"><button type="button" onClick={() => setEditing(null)} className="rounded-lg border border-[#d5c7ad] px-4 py-2 text-sm">Cancel</button><button className="rounded-lg bg-[#084b45] px-5 py-2 text-sm font-semibold text-white">Save changes</button></div></form></div>}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{visible.map((product) => <article key={product.id} className="overflow-hidden rounded-xl border border-[#e0d2b9] bg-white"><div className="flex gap-3 p-3"><img src={product.images[0]} alt="" className="h-24 w-20 rounded-lg bg-[#f5ecdc] object-cover" onError={(event) => { event.currentTarget.style.visibility = 'hidden' }}/><div className="min-w-0 flex-1"><h2 className="font-serif text-xl text-[#084b45]">{product.name}</h2><p className="text-xs text-[#777]">{categoryLabel[product.category]} · {product.id}</p><p className="mt-1 text-xs">{product.available === false ? 'Unavailable' : 'Available'}{product.price != null ? ' · ₹' + product.price : ''}{product.tags?.length ? ' · ' + product.tags.join(', ') : ''}{product.festivals?.length ? ' · ' + product.festivals.join(', ') : ''}</p><p className="mt-1 line-clamp-2 text-xs text-[#62665d]">{product.description}</p></div></div><div className="flex justify-end gap-2 border-t border-[#eee4d4] p-3"><button onClick={() => setEditing({ ...product, images: [...product.images], price: product.price ?? '' })} className="rounded-md border px-3 py-2 text-xs font-semibold">Edit</button><button onClick={() => remove(product.id)} className="inline-flex items-center gap-1 rounded-md border border-red-200 px-3 py-2 text-xs font-semibold text-red-700"><Trash2 size={14}/> Delete</button></div></article>)}</div>
      {!visible.length && <p className="rounded-lg border border-dashed p-10 text-center text-sm text-[#666]">No products match this filter.</p>}
    </div>
  </main>
}
