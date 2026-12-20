import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Heart, Menu, MessageCircle, X, ShoppingBag, Instagram, Flower2, Plus, Minus, Copy, Check, Trash2 } from 'lucide-react'
import { categories } from './data/products'

const PHONE = (import.meta.env.VITE_WHATSAPP_NUMBER || '917310606676').replace(/\D/g, '')
if (!/^\d{8,15}$/.test(PHONE)) throw new Error('VITE_WHATSAPP_NUMBER must contain 8–15 digits in international format')
const WA = 'https://wa.me/' + PHONE
const LOGO = '/images/brand/0E6BBD3F-099E-4425-B452-C7D647A1C82B_1_105_c.jpeg'
const sizes = ['0','1','2','3','4','5','6','7','8','9','10','Custom / need guidance']
const whatsapp = (message) => WA + '?text=' + encodeURIComponent(message)
const validSizes = new Set(sizes)
const normalizeBag = (value, productList = []) => {
  if (!Array.isArray(value)) return []
  const lines = []
  for (const item of value) {
    if (!item || typeof item !== 'object' || !productList.some((product) => product.id === item.id)) continue
    if (!validSizes.has(item.size)) continue
    const qty = Number(item.qty)
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) continue
    const measure = typeof item.measure === 'string' ? item.measure.trim().slice(0, 500) : ''
    const colour = typeof item.colour === 'string' ? item.colour.trim().slice(0, 120) : ''
    if (item.size === 'Custom / need guidance' && !measure) continue
    const line = { id: item.id, size: item.size, measure: item.size === 'Custom / need guidance' ? measure : '', colour, qty }
    const match = lines.find((x) => x.id === line.id && x.size === line.size && x.measure === line.measure && x.colour === line.colour)
    if (match) match.qty = Math.min(99, match.qty + line.qty)
    else lines.push(line)
  }
  return lines
}
const readBag = () => {
  try { const value = JSON.parse(localStorage.getItem('kd-bag') || '[]'); return Array.isArray(value) ? value : [] } catch { return [] }
}
const readNote = () => {
  try { const value = localStorage.getItem('kd-order-note'); return typeof value === 'string' ? value.slice(0, 300) : '' } catch { return '' }
}

function SmallButton({ label, onClick, children, className = '' }) {
  return <button type="button" aria-label={label} onClick={onClick} className={'grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-[#f2eadc] ' + className}>{children}</button>
}
function Header({ count, saved, bagClick, savedClick, howClick, menuClick }) {
  return <header className="sticky top-0 z-40 border-b border-[#a8844f]/20 bg-[#fffcf6]/95 backdrop-blur">
    <div className="mx-auto flex h-[68px] w-[92%] max-w-[1480px] items-center gap-2 sm:h-[78px]">
      <SmallButton label="Open menu" onClick={menuClick} className="md:hidden"><Menu/></SmallButton>
      <a href="#home" className="mr-auto flex items-center gap-2 font-serif text-[27px] font-semibold text-[#0a4743] sm:text-[34px]"><img src={LOGO} alt="" className="h-10 w-10 object-contain sm:h-12 sm:w-12"/>Krishna <i className="font-normal text-[#936021]">Dor</i></a>
      <nav className="hidden items-center gap-7 text-sm font-semibold md:flex"><a href="#sankranti">Festival special</a><a href="#shop">Collection</a><a href="#story">Our story</a><button onClick={howClick}>How to order</button></nav>
      <div className="flex items-center gap-1"><SmallButton label={'Saved designs, ' + saved} onClick={savedClick}><Heart className={saved ? 'fill-[#ac4744] text-[#ac4744]' : ''}/></SmallButton><button onClick={bagClick} className="flex h-10 items-center gap-2 rounded-full px-2 text-sm font-semibold hover:bg-[#f2eadc]"><ShoppingBag/><span className="hidden sm:inline">My bag</span><span className="rounded-full bg-[#0a4743] px-2 py-0.5 text-xs text-white">{count}</span></button></div>
    </div>
  </header>
}
function Card({ item, saved, save, open, index }) {
  return <article className="group relative min-w-0">
    <button onClick={() => open(item)} className="block w-full text-left"><span className="kd-watermarked-image block aspect-[1/1.04] overflow-hidden rounded-xl bg-[#f6eedf]"><img src={item.images[0]} alt={item.name} loading={index > 7 ? 'lazy' : 'eager'} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/></span><span className="festival-product-tag mt-3 block text-[11px] font-semibold uppercase tracking-widest text-[#936021]">{item.tag}</span>{(item.tags?.includes('recommended') || item.festival) && <span className="mt-2 flex flex-wrap gap-1.5">{item.tags?.includes('recommended') && <span className="rounded-full border border-[#c9a96f] bg-[#f5ecdc] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#795324]">Recommended</span>}{item.festival && <span className="rounded-full border border-[#c9a96f] bg-[#f5ecdc] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#795324]">{item.festival}</span>}</span>}<span className="festival-product-name mt-1 flex items-start justify-between gap-2 font-serif text-[21px] leading-tight text-[#0a4743] sm:text-[25px]">{item.name}<ArrowRight size={18}/></span><span className="festival-product-description mt-1 block text-xs text-[#5f635c]">{item.price != null ? '₹' + item.price + ' · ' : ''}Hand-crocheted · Made to order</span></button>
    <SmallButton label={saved ? 'Remove from saved designs' : 'Save design'} onClick={() => save(item.id)} className="absolute right-2 top-2 bg-[#fffcf6]/95 shadow-sm">{saved ? <Heart size={18} className="fill-[#ac4744] text-[#ac4744]"/> : <Heart size={18}/>}</SmallButton>
  </article>
}
function Modal({ close, children, className = '' }) {
  const closeRef = useRef(close)
  const dialogRef = useRef(null)
  closeRef.current = close
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement
    document.body.style.overflow = 'hidden'
    const focusable = () => dialogRef.current?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])') || []
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeRef.current()
        return
      }
      if (event.key !== 'Tab') return
      const elements = [...focusable()]
      if (!elements.length) {
        event.preventDefault()
        dialogRef.current?.focus()
        return
      }
      const first = elements[0]
      const last = elements[elements.length - 1]
      if (!dialogRef.current?.contains(document.activeElement)) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    requestAnimationFrame(() => focusable()[0]?.focus() || dialogRef.current?.focus())
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus()
    }
  }, [])
  return <div className="fixed inset-0 z-[80] flex items-end justify-center bg-[#162421]/55 backdrop-blur-[3px] sm:items-center sm:p-5" onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}><section ref={dialogRef} tabIndex={-1} aria-label="Krishna Dor dialog" role="dialog" aria-modal="true" className={'relative max-h-[96dvh] w-full overflow-y-auto rounded-t-2xl bg-[#fffcf6] shadow-2xl sm:max-h-[92dvh] sm:rounded-2xl ' + className}>{children}</section></div>
}
function ProductModal({ item, close, add, initial }) {
  const [photo, setPhoto] = useState(0)
  const [size, setSize] = useState(initial?.size || '')
  const [measure, setMeasure] = useState(initial?.measure || '')
  const [colour, setColour] = useState(initial?.colour || '')
  const [qty, setQty] = useState(initial?.qty || 1)
  const custom = size === 'Custom / need guidance'
  return <Modal close={close} className="max-w-[960px]"><SmallButton label="Close product" onClick={close} className="absolute right-3 top-3 z-10 bg-white/90"><X/></SmallButton><div className="grid md:grid-cols-2"><div className="bg-[#f6eedf] p-4 sm:p-6"><div className="kd-watermarked-image kd-watermarked-contain"><img src={item.images[photo]} alt={item.name} className="mx-auto aspect-square max-h-[58vh] w-full rounded-xl object-contain"/></div>{item.images.length > 1 && <div className="mt-3 flex justify-center gap-2">{item.images.map((src, i) => <button key={src} onClick={() => setPhoto(i)} aria-pressed={photo === i} className={'overflow-hidden rounded-lg border-2 ' + (photo === i ? 'border-[#0a4743]' : 'border-transparent opacity-60')}><img src={src} alt={'Photo ' + (i + 1)} className="h-12 w-12 object-cover"/></button>)}</div>}</div>
    <div className="p-5 sm:p-9"><p className="text-xs font-semibold uppercase tracking-widest text-[#936021]">{item.tag}</p><h2 className="mt-2 pr-8 font-serif text-3xl leading-tight text-[#0a4743] sm:text-4xl">{item.name}</h2><p className="mt-3 text-sm leading-6 text-[#5f635c]">{item.description}</p><div className="my-5 grid gap-2 border-y border-[#e4dac9] py-4 text-sm">{item.price != null && <p><b className="inline-block w-24">Price</b>₹{item.price}</p>}<p><b className="inline-block w-24">Craft</b>Hand-crocheted</p><p><b className="inline-block w-24">Fit</b>Made to your deity’s size</p><p><b className="inline-block w-24">Ordering</b>Confirmed on WhatsApp</p></div>
      <label htmlFor="size" className="text-sm font-semibold">Choose size</label><select id="size" value={size} onChange={(e) => setSize(e.target.value)} className="mt-1 w-full rounded-lg border border-[#b7b3a8] bg-white p-3 text-sm"><option value="">Select a size</option>{sizes.map((s) => <option key={s}>{s}</option>)}</select>
      {custom && <label className="mt-3 block text-sm font-semibold">Measurements / sizing details<textarea value={measure} onChange={(e) => setMeasure(e.target.value)} rows={2} placeholder="Share measurements or ask us to guide you" className="mt-1 w-full rounded-lg border border-[#b7b3a8] bg-white p-3 text-sm font-normal"/></label>}
      <label className="mt-3 block text-sm font-semibold">Colour preference <span className="font-normal text-[#5f635c]">(optional)</span><input value={colour} onChange={(e) => setColour(e.target.value)} placeholder="As shown, or preferred colour" className="mt-1 w-full rounded-lg border border-[#b7b3a8] bg-white p-3 text-sm font-normal"/></label>
      <div className="mt-4 flex items-center gap-4 text-sm font-semibold">Quantity <div className="flex items-center rounded-lg border border-[#b7b3a8]"><button disabled={qty <= 1} onClick={() => setQty(qty - 1)} className="p-2 disabled:opacity-30" aria-label="Decrease quantity"><Minus size={15}/></button><span className="min-w-8 text-center">{qty}</span><button disabled={qty >= 99} onClick={() => setQty(qty + 1)} className="p-2 disabled:opacity-30" aria-label="Increase quantity"><Plus size={15}/></button></div></div>
      <button disabled={!size || (custom && !measure.trim())} onClick={() => add({ id: item.id, size, measure: custom ? measure.trim() : '', colour: colour.trim(), qty })} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0a4743] px-4 py-3 text-sm font-semibold text-white disabled:opacity-40"><ShoppingBag size={17}/>{initial ? 'Save changes to bag' : 'Add to my bag'}</button><p className="mt-2 text-center text-xs text-[#5f635c]">No payment here. Final details are confirmed in WhatsApp.</p>
    </div></div></Modal>
}
function App() {
  const festivalRailRef = useRef(null)
  const [products, setProducts] = useState([])
  const [catalogueError, setCatalogueError] = useState('')
  const [siteSettings, setSiteSettings] = useState({ homepageFestivals: ['Makar Sankranti'] })
  const productById = (id) => products.find((p) => p.id === id)
  useEffect(() => {
    let active = true
    fetch('/products.json', { cache: 'no-cache' }).then((response) => { if (!response.ok) throw new Error('Could not load the product catalogue'); return response.json() }).then((data) => { if (!Array.isArray(data)) throw new Error('Product catalogue must be a JSON array'); if (active) setProducts(data) }).catch((error) => { if (active) setCatalogueError(error.message) })
    return () => { active = false }
  }, [])
  const [filter, setFilter] = useState('laddu')
  const [showAllDesigns, setShowAllDesigns] = useState(false)
  const banner = 0
  const homepageFestivals = Array.isArray(siteSettings.homepageFestivals) && siteSettings.homepageFestivals.length ? siteSettings.homepageFestivals : [siteSettings.homepageFestival || 'Makar Sankranti']
  const moveFestival = (direction) => {
    const rail = festivalRailRef.current
    if (!rail || homepageFestivals.length < 2) return
    const currentIndex = Math.round(rail.scrollLeft / rail.clientWidth)
    const nextIndex = (currentIndex + direction + homepageFestivals.length) % homepageFestivals.length
    rail.scrollTo({ left: nextIndex * rail.clientWidth, behavior: 'smooth' })
  }
  useEffect(() => {
    if (homepageFestivals.length < 2) return
    const interval = window.setInterval(() => {
      if (!document.hidden) moveFestival(1)
    }, 20000)
    return () => window.clearInterval(interval)
  }, [homepageFestivals.length])
  const [saved, setSaved] = useState(() => { try { return new Set(JSON.parse(localStorage.getItem('kd-saved') || '[]')) } catch { return new Set() } })
  const [bag, setBag] = useState(readBag)
  const [panel, setPanel] = useState(null)
  const [note, setNote] = useState(readNote)
  const [copied, setCopied] = useState(false)
  const [menu, setMenu] = useState(false)
  const visible = useMemo(() => { const available = products.filter((p) => p.available !== false); return filter === 'all' ? available : available.filter((p) => p.category === filter) }, [filter, products])
  const displayed = showAllDesigns ? visible : visible.slice(0, 10)
  const count = bag.reduce((n, x) => n + x.qty, 0)
  useEffect(() => {
    let active = true
    fetch('/site-settings.json', { cache: 'no-cache' }).then((response) => { if (!response.ok) throw new Error('Could not load site settings'); return response.json() }).then((settings) => { if (active) setSiteSettings({ homepageFestivals: Array.isArray(settings.homepageFestivals) ? settings.homepageFestivals : [settings.homepageFestival || 'Makar Sankranti'] }) }).catch(() => {})
    return () => { active = false }
  }, [])
  useEffect(() => { if (products.length) setBag((old) => normalizeBag(old, products)) }, [products])
  useEffect(() => { try { localStorage.setItem('kd-saved', JSON.stringify([...saved])) } catch {} }, [saved])
  useEffect(() => { try { localStorage.setItem('kd-bag', JSON.stringify(normalizeBag(bag))) } catch {} }, [bag])
  useEffect(() => { try { localStorage.setItem('kd-order-note', note.slice(0, 300)) } catch {} }, [note])
  const slides = [
    { item: productById('pos-1'), label: 'Radhe Radhe', title: <>Devotion in<br/><em>every stitch.</em></>, copy: 'Hand-crocheted poshaks for Laddu Gopal Ji, Mata Ji, Jugal Jodi and Tulsi Maa, made to order in the colours you love.', action: 'Explore collection', target: 'shop' },
    { item: productById('pos-6'), label: 'Festival special', title: <>Makar<br/><em>Sankranti.</em></>, copy: 'Festive crochet poshaks for Laddu Gopal Ji, made with love for special celebrations.', action: 'See the collection', target: 'sankranti' },
    { item: productById('mpos-1'), label: 'Made to order', title: <>Your colours,<br/><em>our crochet.</em></>, copy: 'Choose a favourite shade for your deity. We’ll discuss the details and make it with care.', action: 'Discover our story', target: 'story' },
  ]
  const slide = slides[banner]
  const close = () => setPanel(null)
  const openProduct = (item, index = -1) => setPanel({ type: 'product', item, index, initial: index >= 0 ? bag[index] : null })
  const save = (id) => setSaved((old) => { const next = new Set(old); next.has(id) ? next.delete(id) : next.add(id); return next })
  const add = (line, index = -1) => {
    const normalized = normalizeBag([line], products)[0]
    if (!normalized) return
    setBag((old) => {
      const next = [...normalizeBag(old, products)]
      if (index >= 0 && index < next.length) next.splice(index, 1)
      const match = next.findIndex((x) => x.id === normalized.id && x.size === normalized.size && x.measure === normalized.measure && x.colour === normalized.colour)
      if (match >= 0) next[match] = { ...next[match], qty: Math.min(99, next[match].qty + normalized.qty) }
      else next.push(normalized)
      return next
    })
    setPanel({ type: 'bag', message: index >= 0 ? 'Your changes are saved' : 'Added to your bag' })
  }
  const draft = () => 'Radhe Radhe Krishna Dor! 🙏\nI’d like to order the following poshaks:\n\n' + bag.map((x, i) => { const p = productById(x.id); const imageUrl = p?.images?.[0] ? new URL(p.images[0], window.location.origin).href : ''; return (i + 1) + '. ' + (p?.name || x.id) + ' – ' + (p?.tag || '') + ' × ' + x.qty + '\nSize: ' + (x.size === 'Custom / need guidance' ? x.measure : x.size) + '\nColour: ' + (x.colour || 'As shown') + (imageUrl ? '\nDesign photo: ' + imageUrl : '') }).join('\n\n') + (note.trim() ? '\n\nNote: ' + note.trim() : '') + '\n\nCould you confirm the sizes, availability, total price and delivery time? Thank you!'
  const go = (id) => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  const how = () => setPanel({ type: 'how' })
  const review = () => setPanel({ type: 'review' })
  const update = (index, patch) => setBag((old) => old.map((x, i) => i === index ? { ...x, ...patch } : x))
  if (!products.length) return <main className="grid min-h-screen place-items-center bg-[#fffcf6] px-6 text-center text-[#163d38]"><div><h1 className="font-serif text-4xl">Krishna Dor</h1><p className="mt-3 text-sm">{catalogueError || 'Loading our handmade collection…'}</p>{catalogueError && <p className="mt-2 text-xs">Please try again later or contact the store.</p>}</div></main>
  return <div className="min-h-screen bg-[#fffcf6] text-[#163d38]">
    <Header count={count} saved={saved.size} bagClick={() => setPanel({ type: 'bag' })} savedClick={() => setPanel({ type: 'saved' })} howClick={how} menuClick={() => setMenu(true)}/>
    {menu && <Modal close={() => setMenu(false)} className="max-w-md"><div className="p-7"><div className="mb-5 flex items-center justify-between"><h2 className="font-serif text-3xl text-[#0a4743]">Krishna Dor</h2><SmallButton label="Close menu" onClick={() => setMenu(false)}><X/></SmallButton></div>{[['sankranti','Makar Sankranti'],['shop','Collection'],['story','Our story']].map(([id, label]) => <button key={id} onClick={() => go(id)} className="block w-full border-b border-[#e4dac9] py-4 text-left font-serif text-2xl">{label}</button>)}<button onClick={() => { setMenu(false); how() }} className="block w-full py-4 text-left font-serif text-2xl">How to order</button></div></Modal>}
    <main id="home">
      <section className="mock-hero" aria-label="Featured collections">
        <div className="mock-hero-shade" aria-hidden="true"/>
        <div className="mock-hero-ornament" aria-hidden="true"/>
        <div className="mock-hero-copy">
          <p className="mock-kicker"><Flower2 size={25}/>{slide.label}</p>
          <h1>{slide.title}</h1>
          <p className="mock-hero-description">{slide.copy}</p>
          <button onClick={() => go(slide.target)} className="mock-primary-button">{slide.action}<ArrowRight size={19}/></button>
          <div className="mock-hero-values"><span>♡ Made by hand</span><span>✦ Made with bhakti</span></div>
        </div>
      </section>
      <div className="h-3 border-y border-[#b98740]/40 bg-[#efe3ce]"/>
      <div className="festival-carousel">
        <div className="festival-rail" ref={festivalRailRef}>
      {homepageFestivals.map((festival, festivalIndex) => {
        const festivalProducts = products.filter((p) => {
          if (p.available === false) return false
          const assignedFestivals = Array.isArray(p.festivals) ? p.festivals : []
          const matchesFestival = assignedFestivals.includes(festival) || p.festival === festival
          // Christmas-tagged designs should also appear in the New Year showcase.
          const matchesNewYear = festival === 'New Year' && (assignedFestivals.includes('Christmas') || p.festival === 'Christmas')
          return matchesFestival || matchesNewYear
        })
        const featuredFestivalProducts = (festivalProducts.length ? festivalProducts : products.filter((p) => p.available !== false && p.tags?.includes('recommended')).slice(0, 4)).slice(0, 4)
        return <section id={festivalIndex === 0 ? 'sankranti' : undefined} className="festival-section scroll-mt-20" key={festival}>
          <div className="festival-showcase" data-festival={festival === 'Republic Day' ? 'republic' : festival === 'Independence Day' ? 'independence' : festival === 'Teej' ? 'teej' : festival === 'Makar Sankranti' ? 'sankranti' : festival === 'Christmas' ? 'christmas' : festival === 'Maha Shivratri' ? 'mahashivratri' : festival === 'Ram Navami' ? 'ramnavami' : festival === 'Navratri' ? 'navratri' : festival === 'Raksha Bandhan' ? 'rakshabandhan' : festival === 'Holi' ? 'holi' : festival === 'New Year' ? 'newyear' : 'other'}>
            <div className="festival-showcase-inner">
              <div className="festival-showcase-heading">
                <p className="festival-eyebrow">Festival special</p>
                <h2>{festival}</h2>
                <p>{festival === 'Makar Sankranti' ? 'From kites to marigolds, festive poshaks for Laddu Gopal Ji.' : festival === 'Republic Day' ? 'Celebrate the spirit of India with handmade poshaks in the colours of our tricolour.' : festival === 'Independence Day' ? 'Celebrate freedom with tricolour-inspired handmade poshaks for Laddu Gopal Ji.' : festival === 'Teej' ? 'Mark Teej with beautiful handmade festive poshaks and traditional colours.' : 'Celebrate the occasion with handmade crochet creations from Krishna Dor.'}</p>
              </div>
              <div className="festival-showcase-grid">
                {featuredFestivalProducts.map((p, i) => <div className="festival-showcase-card" key={p.id}><Card item={p} index={i} saved={saved.has(p.id)} save={save} open={openProduct}/></div>)}
              </div>
              <button type="button" onClick={() => go('shop')} className="festival-showcase-link">Explore all designs <ArrowRight size={18}/></button>
            </div>
          </div>
        </section>
      })}
        </div>
        {homepageFestivals.length > 1 && <div className="festival-carousel-controls" aria-label="Festival navigation"><div><button type="button" aria-label="Previous festivals" onClick={() => moveFestival(-1)}><ChevronLeft size={20}/></button><button type="button" aria-label="Next festivals" onClick={() => moveFestival(1)}><ChevronRight size={20}/></button></div></div>}
      </div>
      <section id="shop" className="scroll-mt-20 px-4 py-12 sm:px-7 sm:py-16"><div className="mx-auto max-w-[1480px]"><div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#936021]">Handmade with devotion</p><h2 className="mt-2 font-serif text-4xl text-[#0a4743] sm:text-5xl">Our collection</h2></div><div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter designs">{categories.map((c) => <button key={c.id} onClick={() => { setFilter(c.id); setShowAllDesigns(false) }} aria-pressed={filter === c.id} className={'whitespace-nowrap rounded-full border px-4 py-2.5 text-xs font-semibold ' + (filter === c.id ? 'border-[#0a4743] bg-[#0a4743] text-white' : 'border-[#d7cdbd] hover:bg-[#f6eedf]')}>{c.label}</button>)}</div></div><p className="mb-5 border-b border-[#e4dac9] pb-3 text-xs text-[#5f635c]" role="status">Showing {displayed.length} of {visible.length} design{visible.length === 1 ? '' : 's'}</p><div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-7">{displayed.map((p, i) => <Card key={p.id} item={p} index={i} saved={saved.has(p.id)} save={save} open={openProduct}/>)}{!showAllDesigns && visible.length > 10 && <button type="button" onClick={() => setShowAllDesigns(true)} className="group flex min-h-full flex-col items-center justify-center rounded-xl border border-dashed border-[#b98740] bg-[#f8f1e5] px-5 py-10 text-center transition hover:border-[#0a4743] hover:bg-[#f2e7d5]"><span className="grid h-14 w-14 place-items-center rounded-full border border-[#b98740] text-2xl text-[#936021] transition group-hover:border-[#0a4743] group-hover:text-[#0a4743]">＋</span><span className="mt-4 font-serif text-2xl text-[#0a4743]">See more</span><span className="mt-2 text-xs text-[#5f635c]">Explore all {visible.length} designs</span><span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#936021]">View collection <ArrowRight size={15}/></span></button>}</div><div className="mt-10 flex flex-col items-center rounded-xl bg-[#efe7d4] px-6 py-9 text-center"><Flower2 className="text-[#936021]"/><h3 className="mt-3 font-serif text-3xl text-[#0a4743]">Have a colour <em>in mind?</em></h3><p className="mt-2 max-w-md text-sm text-[#5f635c]">Tell us what you’d like us to make for your deity.</p><a href={whatsapp('Radhe Radhe Krishna Dor! I’d like to discuss a custom crochet poshak in my preferred colours.')} target="_blank" rel="noreferrer" className="mt-4 text-sm font-semibold underline underline-offset-4">Ask on WhatsApp ↗</a></div></div></section>
      <section id="story" className="scroll-mt-20 bg-[#f6eedf] px-5 py-12 sm:py-16"><div className="mx-auto flex max-w-[1100px] flex-col items-center gap-8 md:flex-row md:gap-16"><div className="flex aspect-[1.15] w-full items-center justify-center rounded-t-[130px] rounded-b-xl p-10 md:w-[38%]"><img src={LOGO} alt="Krishna Dor logo" className="max-h-full max-w-full object-contain"/></div><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#936021]">Our story</p><h2 className="mt-3 font-serif text-4xl leading-tight text-[#0a4743] sm:text-5xl">A little thread,<br/><em>a little bhakti.</em></h2><p className="mt-5 max-w-xl text-sm leading-7 text-[#464d43]">At Krishna Dor, we crochet poshaks for the quiet ritual of dressing your Laddu Gopal Ji. Sometimes it starts with a favourite colour. Sometimes it’s the curve of a peacock feather that becomes a border, one tiny loop at a time.</p><p className="mt-3 max-w-xl text-sm leading-7 text-[#464d43]">Tell us the size you need or show us a colour you have in mind. We’ll work out the details together on WhatsApp.</p><button onClick={how} className="mt-4 text-sm font-semibold underline underline-offset-4">How to order ↗</button></div></div></section>
    </main>
    <footer className="px-5 py-8"><div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-5"><a href="#home" className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#0a4743]"><img src={LOGO} alt="" className="h-10 w-10 object-contain"/>Krishna <i className="text-[#936021]">Dor</i></a><a href="https://www.instagram.com/krishna_dor_/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold"><Instagram size={17}/> Instagram</a><a href={whatsapp('Radhe Radhe Krishna Dor! I have a question about your poshaks.')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold"><MessageCircle size={17}/> Ask us on WhatsApp</a><span className="text-xs text-[#5f635c]">© {new Date().getFullYear()} Krishna Dor</span></div></footer>
    {panel?.type === 'product' && <ProductModal key={panel.item.id + ':' + panel.index} item={panel.item} initial={panel.initial} close={close} add={(line) => add(line, panel.index)}/>}
    {panel?.type === 'saved' && <Modal close={close} className="max-w-[530px]"><div className="p-6 sm:p-8"><div className="flex items-center justify-between"><h2 className="font-serif text-3xl text-[#0a4743]">Saved designs</h2><SmallButton label="Close saved designs" onClick={close}><X/></SmallButton></div>{saved.size ? [...saved].map(productById).filter(Boolean).map((p) => <div key={p.id} className="flex items-center gap-3 border-b border-[#e4dac9] py-3"><img src={p.images[0]} alt="" className="h-20 w-16 rounded-lg object-cover"/><div className="min-w-0 flex-1"><p className="font-serif text-xl">{p.name}</p><p className="text-xs">{p.tag}</p><button onClick={() => openProduct(p)} className="text-xs underline">View design</button></div><SmallButton label="Remove saved design" onClick={() => save(p.id)}><Trash2 size={17}/></SmallButton></div>) : <div className="py-12 text-center"><Heart className="mx-auto text-[#936021]"/><h3 className="mt-3 font-serif text-2xl">Keep your favourites here</h3><p className="mt-2 text-sm">Tap the heart on a design to save it while you browse.</p></div>}</div></Modal>}
    {panel?.type === 'bag' && <Modal close={close} className="ml-auto h-[100dvh] max-h-[100dvh] max-w-[470px] rounded-none sm:rounded-l-2xl"><div className="flex min-h-full flex-col"><div className="flex-1 p-5 sm:p-7"><div className="flex items-center justify-between"><h2 className="font-serif text-3xl text-[#0a4743]">My bag ({count})</h2><SmallButton label="Close bag" onClick={close}><X/></SmallButton></div>{panel.message && <p className="mt-2 text-xs" role="status">{panel.message}</p>}{bag.length ? <><div className="mt-5 divide-y divide-[#e4dac9]">{bag.map((x, i) => { const p = productById(x.id); if (!p) return null; return <div key={x.id + x.size + x.colour + i} className="flex gap-3 py-4"><img src={p.images[0]} alt="" className="h-24 w-20 rounded-lg object-cover"/><div className="min-w-0 flex-1"><h3 className="font-serif text-xl">{p.name}</h3><p className="text-xs">{p.tag} · Size {x.size}</p>{x.measure && <p className="text-xs">{x.measure}</p>}<p className="text-xs">Colour: {x.colour || 'As shown'}</p><div className="mt-2 flex flex-wrap items-center gap-2"><div className="flex items-center rounded border"><button disabled={x.qty <= 1} onClick={() => update(i, { qty: x.qty - 1 })} className="p-1.5 disabled:opacity-30" aria-label="Decrease quantity"><Minus size={14}/></button><span className="min-w-6 text-center text-xs">{x.qty}</span><button disabled={x.qty >= 99} onClick={() => update(i, { qty: x.qty + 1 })} className="p-1.5 disabled:opacity-30" aria-label="Increase quantity"><Plus size={14}/></button></div><button onClick={() => openProduct(p, i)} className="px-1 text-xs underline">Edit</button><button onClick={() => setBag((old) => old.filter((_, j) => j !== i))} className="px-1 text-xs text-[#994516] underline">Remove</button></div></div></div> })}</div><label className="mt-3 block text-sm font-semibold">Note for the maker (optional)<textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} maxLength={300} placeholder="A special date, a matching colour…" className="mt-1 w-full rounded-lg border border-[#b7b3a8] bg-white p-3 text-sm font-normal"/></label><p className="mt-3 text-xs text-[#5f635c]">We’ll confirm availability, price and delivery in chat. No payment is taken here.</p></> : <div className="py-16 text-center"><ShoppingBag className="mx-auto text-[#936021]"/><h3 className="mt-3 font-serif text-2xl">Your bag is empty</h3><p className="mt-2 text-sm">Choose a poshak and add it here when you’re ready.</p><button onClick={() => { close(); go('shop') }} className="mt-5 rounded-lg bg-[#0a4743] px-5 py-3 text-sm font-semibold text-white">Explore collection</button></div>}</div>{bag.length > 0 && <div className="sticky bottom-0 border-t border-[#e4dac9] bg-[#fffcf6] p-5"><button onClick={() => setPanel({ type: 'review' })} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#116543] px-4 py-3 text-sm font-semibold text-white"><MessageCircle size={17}/> Order on WhatsApp</button><p className="mt-2 text-center text-xs">Preview your message before opening WhatsApp.</p><button onClick={close} className="mt-2 block w-full py-2 text-sm underline">Continue browsing</button></div>}</div></Modal>}
    {panel?.type === 'review' && <Modal close={close} className="max-w-[530px]"><div className="p-6 sm:p-8"><div className="flex items-center justify-between"><h2 className="font-serif text-3xl text-[#0a4743]">Your message</h2><SmallButton label="Close message" onClick={close}><X/></SmallButton></div><p className="mt-2 text-xs">To Krishna Dor · +{PHONE}</p><pre className="my-5 whitespace-pre-wrap break-words rounded-2xl bg-[#e4f1e5] p-4 text-sm leading-6">{draft()}</pre><button onClick={async () => { try { await navigator.clipboard.writeText(draft()); setCopied(true) } catch { setCopied(false) }} } className="mb-4 inline-flex items-center gap-2 text-sm underline">{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? 'Message copied' : 'Copy message'}</button><a href={whatsapp(draft())} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#116543] px-4 py-3 text-sm font-semibold text-white"><MessageCircle size={17}/> Open WhatsApp</a><button onClick={() => setPanel({ type: 'bag' })} className="mt-3 block w-full text-sm underline">Edit bag</button></div></Modal>}
    {panel?.type === 'how' && <Modal close={close} className="max-w-[530px]"><div className="p-6 sm:p-8"><div className="flex items-center justify-between"><h2 className="font-serif text-3xl text-[#0a4743]">How to order</h2><SmallButton label="Close how to order" onClick={close}><X/></SmallButton></div><ol className="my-6 grid gap-5">{[['Choose a poshak','Open a design to see its photos. Select a size or ask for help, and tell us if you’d like different colours.'],['Add it to your bag','Add as many pieces as you like. You can change sizes, colours and quantities in your bag.'],['Chat with Krishna Dor','Review your message, then open WhatsApp and tap Send. We’ll confirm the price, fit and delivery directly with you.']].map(([title, text], i) => <li key={title} className="flex gap-4"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f6eedf] text-sm font-semibold text-[#936021]">{i + 1}</span><div><h3 className="font-serif text-xl text-[#0a4743]">{title}</h3><p className="mt-1 text-sm leading-6 text-[#5f635c]">{text}</p></div></li>)}</ol><button onClick={() => { close(); go('shop') }} className="w-full rounded-lg bg-[#0a4743] px-5 py-3 text-sm font-semibold text-white">Explore collection</button></div></Modal>}
  </div>
}
export default App
