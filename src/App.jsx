import { useMemo, useState } from 'react'
import { ArrowRight, Heart, Menu, MessageCircle, ShoppingBag, Sparkles, X } from 'lucide-react'
import { categories, products } from './data/products'

const money = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
}).format(amount)

function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [menuOpen, setMenuOpen] = useState(false)
  const visibleProducts = useMemo(
    () => activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory),
    [activeCategory],
  )

  const orderOnWhatsApp = (product) => {
    const number = import.meta.env.VITE_WHATSAPP_NUMBER
    const message = `Hello Krishna Dor! I'm interested in the ${product.name} (${money(product.price)}). Please share availability and ordering details.`
    const url = number && !number.includes('X')
      ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="bg-peacock px-4 py-2 text-center text-xs tracking-[0.16em] text-white">
        HANDMADE WITH LOVE · MADE WITH DEVOTION
      </div>

      <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="font-display text-2xl tracking-wide">Krishna <span className="text-marigold">Dor</span></a>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a className="hover:text-peacock" href="#shop">Shop</a>
            <a className="hover:text-peacock" href="#story">Our story</a>
            <a className="hover:text-peacock" href="#custom">Custom orders</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#shop" aria-label="Browse products" className="rounded-full border border-ink/15 p-2.5 hover:bg-white"><ShoppingBag size={18} /></a>
            <button className="rounded-full border border-ink/15 p-2.5 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menuOpen && <nav className="flex flex-col gap-4 border-t border-ink/10 px-6 py-5 text-sm md:hidden"><a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a><a href="#story" onClick={() => setMenuOpen(false)}>Our story</a><a href="#custom" onClick={() => setMenuOpen(false)}>Custom orders</a></nav>}
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-[1.02fr_.98fr] md:py-24 lg:px-8">
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-marigold/30 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-rosewood"><Sparkles size={14} /> Little things, lovingly made</div>
              <h1 className="max-w-xl font-display text-5xl leading-[1.08] md:text-7xl">Threads of love, <em className="text-peacock">woven</em> with devotion.</h1>
              <p className="mt-6 max-w-md text-base leading-7 text-ink/65">Discover thoughtful crochet creations and special handmade pieces, each made slowly and with heart.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#shop" className="inline-flex items-center gap-3 rounded-full bg-peacock px-7 py-4 text-sm text-white transition hover:bg-ink">Explore the collection <ArrowRight size={16} /></a>
                <a href="#story" className="rounded-full border border-ink/20 px-7 py-4 text-sm hover:bg-white">Our story</a>
              </div>
              <div className="mt-12 flex items-center gap-3 text-xs tracking-wide text-ink/55"><Heart size={16} className="text-rosewood" /> Made by hand. Made to be cherished.</div>
            </div>
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full border border-marigold/40" />
              <div className="overflow-hidden rounded-[48%_48%_12px_12px] bg-[#e9dfce] shadow-soft">
                <img className="aspect-[4/5] w-full object-cover" src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=90" alt="Warm artisan-inspired fashion and textile detail" />
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-4 shadow-soft"><p className="font-display text-lg">A little joy in every stitch</p><p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ink/50">The Krishna Dor way</p></div>
            </div>
          </div>
        </section>

        <section id="shop" className="scroll-mt-24 bg-white/60 py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div><p className="mb-3 text-xs uppercase tracking-[0.22em] text-rosewood">Made for meaningful moments</p><h2 className="font-display text-4xl md:text-5xl">Shop the collection</h2></div>
              <p className="max-w-sm text-sm leading-6 text-ink/60">Small-batch creations, thoughtfully crafted. Choose a piece that speaks to you.</p>
            </div>
            <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => <button key={category.id} onClick={() => setActiveCategory(category.id)} className={`whitespace-nowrap rounded-full px-5 py-3 text-xs transition ${activeCategory === category.id ? 'bg-peacock text-white' : 'border border-ink/15 hover:bg-cream'}`}>{category.label}</button>)}
            </div>
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {visibleProducts.map((product) => <article key={product.id} className="group">
                <div className="relative overflow-hidden rounded-2xl bg-[#eee7dc]">
                  <img src={product.image} alt={product.name} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-3 py-1.5 text-[10px] uppercase tracking-wider">{product.tag}</span>
                  <button onClick={() => orderOnWhatsApp(product)} aria-label={`Enquire about ${product.name}`} className="absolute bottom-3 right-3 rounded-full bg-white p-3 shadow-lg transition hover:bg-peacock hover:text-white"><MessageCircle size={17} /></button>
                </div>
                <div className="flex items-start justify-between gap-3 pt-4"><div><h3 className="font-display text-xl">{product.name}</h3><p className="mt-1 text-xs text-ink/55">{product.description}</p></div><span className="whitespace-nowrap text-sm font-medium">{money(product.price)}</span></div>
                <button onClick={() => orderOnWhatsApp(product)} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-peacock">Enquire to order <ArrowRight size={14} /></button>
              </article>)}
            </div>
            <p className="mt-10 text-center text-xs text-ink/45">Sample catalogue content — replace with actual product photos, details and prices before launch.</p>
          </div>
        </section>

        <section id="story" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center lg:px-8">
          <div className="overflow-hidden rounded-[32px] bg-[#e9dfce]"><img src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1000&q=85" alt="Creative handmade workspace" loading="lazy" className="aspect-[5/4] w-full object-cover" /></div>
          <div className="max-w-lg"><p className="mb-3 text-xs uppercase tracking-[0.22em] text-rosewood">A story in every stitch</p><h2 className="font-display text-4xl leading-tight md:text-5xl">Made with patience. Shared with love.</h2><p className="mt-6 text-sm leading-7 text-ink/65">Krishna Dor celebrates the beauty of handmade work. From devotional outfits to thoughtful everyday creations, every piece is crafted with care, detail and a little bit of magic.</p><a href="#custom" className="mt-8 inline-flex items-center gap-2 border-b border-peacock pb-2 text-sm text-peacock">Get to know us <ArrowRight size={15} /></a></div>
        </section>

        <section id="custom" className="bg-[#e9e3d6] px-5 py-16 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.22em] text-rosewood">Have something special in mind?</p>
          <h2 className="mx-auto max-w-2xl font-display text-4xl leading-tight md:text-5xl">Let's make something just for you.</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-ink/60">Tell us about the colours, size or occasion. We'll discuss a made-to-order creation with you.</p>
          <a href="https://wa.me/?text=Hello%20Krishna%20Dor!%20I%27d%20like%20to%20discuss%20a%20custom%20order." target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm text-white hover:bg-peacock"><MessageCircle size={17} /> Discuss a custom order</a>
        </section>
      </main>

      <footer className="bg-ink px-5 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div><p className="font-display text-2xl">Krishna <span className="text-[#d7a65c]">Dor</span></p><p className="mt-2 text-xs text-white/50">Handmade with devotion.</p></div>
          <div className="flex gap-5 text-xs text-white/65"><a href="#shop" className="hover:text-white">Shop</a><a href="#story" className="hover:text-white">Our story</a><a href="#custom" className="hover:text-white">Contact</a></div>
          <p className="text-[10px] text-white/40">© {new Date().getFullYear()} Krishna Dor. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
