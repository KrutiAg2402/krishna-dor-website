import { useMemo, useState } from 'react'
import { ArrowRight, Heart, Menu, MessageCircle, ShoppingBag, Sparkles, X, Instagram, Flower2 } from 'lucide-react'
import { categories, products } from './data/products'

const WHATSAPP = '917310606676'
const money = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [menuOpen, setMenuOpen] = useState(false)
  const visibleProducts = useMemo(() => activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory), [activeCategory])

  const orderOnWhatsApp = (product) => {
    const message = `Radhe Radhe! I saw the ${product.name} on Krishna Dor's website. Please share its price, availability and ordering details.`
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="bg-peacock px-4 py-2 text-center text-[10px] font-medium tracking-[0.2em] text-white sm:text-xs">RADHE RADHE · HANDMADE WITH BHAKTI · PAN-INDIA DELIVERY</div>
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="font-display text-2xl tracking-wide text-peacock">Krishna <span className="text-marigold">Dor</span><span className="ml-2 block text-[9px] tracking-[0.24em] text-ink/55">CROCHET · DEVOTION · HANDMADE</span></a>
          <nav className="hidden items-center gap-7 text-sm md:flex"><a className="hover:text-peacock" href="#shop">Collections</a><a className="hover:text-peacock" href="#about">Our story</a><a className="hover:text-peacock" href="#custom">Custom orders</a><a className="hover:text-peacock" href="https://www.instagram.com/krishna_dor_/" target="_blank" rel="noreferrer">Instagram</a></nav>
          <div className="flex items-center gap-2"><a href="#shop" aria-label="Browse collections" className="rounded-full border border-ink/15 p-2.5 hover:bg-white"><ShoppingBag size={18}/></a><button className="rounded-full border border-ink/15 p-2.5 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={18}/> : <Menu size={18}/>}</button></div>
        </div>
        {menuOpen && <nav className="flex flex-col gap-4 border-t border-ink/10 px-6 py-5 text-sm md:hidden"><a href="#shop" onClick={() => setMenuOpen(false)}>Collections</a><a href="#about" onClick={() => setMenuOpen(false)}>Our story</a><a href="#custom" onClick={() => setMenuOpen(false)}>Custom orders</a><a href="https://www.instagram.com/krishna_dor_/" target="_blank" rel="noreferrer">Instagram</a></nav>}
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#f3ecdc]">
          <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full border border-marigold/30"/><div className="pointer-events-none absolute -right-12 -top-16 h-72 w-72 rounded-full border border-peacock/20"/>
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-[1.05fr_.95fr] md:py-24 lg:px-8">
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-marigold/40 bg-white/50 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-peacock"><Flower2 size={14}/> Bhakti in every stitch</div>
              <h1 className="max-w-2xl font-display text-5xl leading-[1.08] text-[#173e3d] md:text-7xl">Handmade with love. <em className="text-marigold">Offered</em> with devotion.</h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-ink/70">From lovingly crocheted Laddu Gopal poshak to little handmade treasures for your home and everyday moments — discover the world of Krishna Dor.</p>
              <div className="mt-9 flex flex-wrap gap-3"><a href="#shop" className="inline-flex items-center gap-3 rounded-full bg-peacock px-7 py-4 text-sm text-white transition hover:bg-ink">Explore collections <ArrowRight size={16}/></a><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="rounded-full border border-ink/20 bg-white/50 px-7 py-4 text-sm hover:bg-white">WhatsApp us</a></div>
              <div className="mt-12 flex items-center gap-3 text-xs tracking-wide text-ink/60"><Heart size={16} className="text-rosewood"/> Thoughtfully handmade, one stitch at a time.</div>
            </div>
            <div className="relative mx-auto w-full max-w-lg">
              <div className="grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-t-[100px] bg-[#dce6d9]"><img className="aspect-[4/5] w-full object-cover" src="https://images.unsplash.com/photo-1604881988758-f76ad2f7add1?auto=format&fit=crop&w=700&q=85" alt="Handmade textile detail — replace with Krishna Dor product photo"/></div>
                <div className="mt-12 overflow-hidden rounded-b-[100px] bg-[#e7d7b8]"><img className="aspect-[4/5] w-full object-cover" src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=700&q=85" alt="Floral handmade inspiration — replace with Krishna Dor product photo"/></div>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-marigold/30 bg-white px-5 py-3 text-center shadow-soft"><p className="font-display text-lg text-peacock">A little bhakti in every loop</p></div>
            </div>
          </div>
        </section>

        <section className="bg-peacock px-5 py-12 text-center text-white"><p className="font-display text-2xl md:text-3xl">“Every thread carries a little prayer.”</p><p className="mt-2 text-[10px] tracking-[0.2em] text-white/70">THE HEART OF KRISHNA DOR</p></section>

        <section id="shop" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="mb-3 text-xs uppercase tracking-[0.22em] text-rosewood">Explore handmade treasures</p><h2 className="font-display text-4xl text-peacock md:text-5xl">Our collections</h2></div><p className="max-w-sm text-sm leading-6 text-ink/60">Devotional crochet, home accents and thoughtful gifts — made slowly, with care.</p></div>
            <div className="mb-8 flex gap-2 overflow-x-auto pb-2">{categories.map((category) => <button key={category.id} onClick={() => setActiveCategory(category.id)} className={`whitespace-nowrap rounded-full px-5 py-3 text-xs transition ${activeCategory === category.id ? 'bg-peacock text-white' : 'border border-ink/15 bg-white hover:bg-[#f3ecdc]'}`}>{category.label}</button>)}</div>
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">{visibleProducts.map((product) => <article key={product.id} className="group"><div className="relative overflow-hidden rounded-2xl bg-[#e8e0d2]"><img src={product.image} alt={product.name} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"/><span className="absolute left-3 top-3 rounded-full bg-cream/95 px-3 py-1.5 text-[10px] uppercase tracking-wider">{product.tag}</span><button onClick={() => orderOnWhatsApp(product)} aria-label={`Enquire about ${product.name}`} className="absolute bottom-3 right-3 rounded-full bg-white p-3 shadow-lg transition hover:bg-peacock hover:text-white"><MessageCircle size={17}/></button></div><div className="pt-4"><h3 className="font-display text-xl">{product.name}</h3><p className="mt-1 text-xs leading-5 text-ink/55">{product.description}</p><button onClick={() => orderOnWhatsApp(product)} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-peacock">Ask on WhatsApp <ArrowRight size={14}/></button></div></article>)}</div>
            <p className="mt-10 text-center text-xs text-ink/45">Product photos and catalogue details are illustrative placeholders. Final listings will use your actual product photos and confirmed prices.</p>
          </div>
        </section>

        <section id="about" className="bg-[#f3ecdc] px-5 py-20"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center lg:px-8"><div className="grid grid-cols-2 gap-3"><div className="rounded-t-[90px] bg-[#dce6d9] p-5 text-center"><Flower2 className="mx-auto mt-8 h-10 w-10 text-peacock"/><p className="mt-4 font-display text-xl text-peacock">Made by hand</p></div><div className="mt-10 rounded-b-[90px] bg-[#e7d7b8] p-5 text-center"><Heart className="mx-auto mt-8 h-10 w-10 text-rosewood"/><p className="mt-4 font-display text-xl text-peacock">Made with bhakti</p></div></div><div className="max-w-lg"><p className="mb-3 text-xs uppercase tracking-[0.22em] text-rosewood">A story in every stitch</p><h2 className="font-display text-4xl leading-tight text-peacock md:text-5xl">More than crochet. A heartfelt creation.</h2><p className="mt-6 text-sm leading-7 text-ink/65">Krishna Dor began with the joy of creating handmade woollen poshak for Laddu Gopal Ji. That same love for colour, detail and craft now inspires a growing range of crochet creations for your mandir, your home and your everyday life.</p><a href="#custom" className="mt-8 inline-flex items-center gap-2 border-b border-peacock pb-2 text-sm text-peacock">Request a custom creation <ArrowRight size={15}/></a></div></div></section>

        <section id="custom" className="bg-[#173e3d] px-5 py-16 text-center text-white"><p className="mb-3 text-xs uppercase tracking-[0.22em] text-[#e6c58d]">Made especially for you</p><h2 className="mx-auto max-w-2xl font-display text-4xl leading-tight md:text-5xl">Have a design or colour in mind?</h2><p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-white/70">Tell us what you would love — a Laddu Gopal poshak, a crochet home accent or a thoughtful handmade gift.</p><a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Radhe Radhe! I would like to discuss a custom crochet order.')}`} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#e6c58d] px-7 py-4 text-sm font-medium text-[#173e3d] hover:bg-white"><MessageCircle size={17}/> Start a WhatsApp enquiry</a></section>
      </main>
      <footer className="bg-[#102d2c] px-5 py-10 text-white"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><p className="font-display text-2xl">Krishna <span className="text-[#e6c58d]">Dor</span></p><p className="mt-2 text-xs text-white/50">Handmade with bhakti. Shared with love.</p></div><div className="flex gap-5 text-xs text-white/65"><a href="#shop" className="hover:text-white">Collections</a><a href="#about" className="hover:text-white">Our story</a><a href="https://www.instagram.com/krishna_dor_/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white"><Instagram size={14}/> Instagram</a></div><p className="text-[10px] text-white/40">© {new Date().getFullYear()} Krishna Dor. All rights reserved.</p></div></footer>
    </div>
  )
}

export default App
