import { useMemo, useState } from 'react'
import { ArrowRight, Heart, Menu, MessageCircle, X, Instagram, Flower2, Scissors, Sparkles, Gift, Send } from 'lucide-react'
import { categories, products } from './data/products'

const WHATSAPP = '917310606676'

function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [menuOpen, setMenuOpen] = useState(false)
  const visibleProducts = useMemo(() => activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory), [activeCategory])

  const orderOnWhatsApp = (product) => {
    const message = `Radhe Radhe! I am interested in ${product.name} from Krishna Dor. Please share the price, available colours/sizes and ordering details.`
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#fbf7ef] text-[#29251f]">
      <div className="bg-[#174f4b] px-4 py-2 text-center text-[10px] font-semibold tracking-[0.2em] text-white sm:text-xs">RADHE RADHE · HAND CROCHETED WITH LOVE · MADE TO ORDER</div>
      <header className="sticky top-0 z-30 border-b border-[#174f4b]/10 bg-[#fbf7ef]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="font-display text-2xl leading-none text-[#174f4b]">Krishna <span className="text-[#bd873d]">Dor</span><span className="mt-1 block text-[9px] tracking-[0.24em] text-[#6d665b]">THE ART OF HAND CROCHET</span></a>
          <nav className="hidden items-center gap-7 text-sm md:flex"><a className="hover:text-[#bd873d]" href="#bhakti">Bhakti crochet</a><a className="hover:text-[#bd873d]" href="#shop">All creations</a><a className="hover:text-[#bd873d]" href="#story">Our story</a><a className="hover:text-[#bd873d]" href="#contact">Contact</a></nav>
          <div className="flex items-center gap-2"><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-[#174f4b] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#103b38] sm:inline-flex"><MessageCircle size={15}/> WhatsApp</a><button className="rounded-full border border-[#174f4b]/20 p-2.5 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={18}/> : <Menu size={18}/>}</button></div>
        </div>
        {menuOpen && <nav className="flex flex-col gap-4 border-t border-[#174f4b]/10 px-6 py-5 text-sm md:hidden"><a href="#bhakti" onClick={() => setMenuOpen(false)}>Bhakti crochet</a><a href="#shop" onClick={() => setMenuOpen(false)}>All creations</a><a href="#story" onClick={() => setMenuOpen(false)}>Our story</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></nav>}
      </header>

      <main>
        <section className="relative bg-[#eee8d9]">
          <div className="pointer-events-none absolute -right-20 top-0 h-[460px] w-[460px] rounded-full border-[1px] border-[#bd873d]/25"/><div className="pointer-events-none absolute -right-8 top-12 h-[340px] w-[340px] rounded-full border border-[#174f4b]/15"/>
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 md:grid-cols-[1fr_1fr] md:py-20 lg:px-8">
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#bd873d]/40 bg-white/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#174f4b]"><Scissors size={14}/> Loops of love · Stitches of devotion</div>
              <h1 className="max-w-2xl font-display text-5xl leading-[1.08] text-[#174f4b] md:text-7xl">A little yarn. <em className="text-[#bd873d]">A lot</em> of love.</h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-[#514b42]">Beautifully hand-crocheted creations — from woollen poshak for Laddu Gopal Ji to charming accessories, home accents and thoughtful gifts.</p>
              <div className="mt-9 flex flex-wrap gap-3"><a href="#shop" className="inline-flex items-center gap-3 rounded-full bg-[#174f4b] px-7 py-4 text-sm text-white transition hover:bg-[#102f2d]">Explore crochet creations <ArrowRight size={16}/></a><a href="#bhakti" className="rounded-full border border-[#174f4b]/25 bg-white/50 px-7 py-4 text-sm text-[#174f4b] hover:bg-white">Discover bhakti collection</a></div>
              <div className="mt-12 flex items-center gap-3 text-xs text-[#655e52]"><Heart size={16} className="text-[#a65d50]"/> Each loop made patiently, each piece made with care.</div>
            </div>
            <div className="relative mx-auto w-full max-w-xl">
              <div className="grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-t-[48%] bg-[#d9e0d1] p-2"><img className="aspect-[4/5] w-full rounded-t-[48%] object-cover" src="https://images.unsplash.com/photo-1604881988758-f76ad2f7add1?auto=format&fit=crop&w=750&q=85" alt="Handmade textile inspiration — replace with Krishna Dor crochet photo"/></div>
                <div className="mt-12 overflow-hidden rounded-b-[48%] bg-[#d9e0d1] p-2"><img className="aspect-[4/5] w-full rounded-b-[48%] object-cover" src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=750&q=85" alt="Floral handmade inspiration — replace with Krishna Dor crochet photo"/></div>
              </div>
              <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#bd873d]/30 bg-[#fbf7ef] px-5 py-3 shadow-lg"><span className="text-[#bd873d]">✿</span><span className="font-display text-lg text-[#174f4b]">Made stitch by stitch</span><span className="text-[#bd873d]">✿</span></div>
            </div>
          </div>
        </section>

        <section className="bg-[#174f4b] px-5 py-8 text-center text-white"><p className="font-display text-2xl md:text-3xl">“Threads that tell a story, stitches that carry love.”</p><p className="mt-2 text-[9px] tracking-[0.25em] text-white/65">KRISHNA DOR · HANDMADE CROCHET</p></section>

        <section id="bhakti" className="scroll-mt-24 px-5 py-20"><div className="mx-auto max-w-7xl lg:px-8">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a65d50]">The collection close to our heart</p><h2 className="font-display text-4xl text-[#174f4b] md:text-5xl">Crochet with bhakti</h2></div><p className="max-w-md text-sm leading-6 text-[#6d665b]">Woollen poshak and lovingly made crochet shringar for Laddu Gopal Ji — crafted with colour, detail and devotion.</p></div>
          <div className="grid gap-5 md:grid-cols-3">
            <a href="#shop" onClick={() => setActiveCategory('bhakti')} className="group relative overflow-hidden rounded-[28px] bg-[#e7dfce]"><img src="https://images.unsplash.com/photo-1604881988758-f76ad2f7add1?auto=format&fit=crop&w=900&q=85" alt="Bhakti crochet collection placeholder" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#102d2c]/85 via-transparent to-transparent"/><div className="absolute bottom-0 p-6 text-white"><p className="text-[10px] uppercase tracking-[0.2em] text-white/75">01 · Devotional wear</p><h3 className="mt-2 font-display text-3xl">Laddu Gopal Poshak</h3><span className="mt-3 inline-flex items-center gap-2 text-xs">Explore collection <ArrowRight size={14}/></span></div></a>
            <a href="#shop" onClick={() => setActiveCategory('bhakti')} className="group relative overflow-hidden rounded-[28px] bg-[#e7dfce]"><img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85" alt="Handmade crochet accessory placeholder" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#102d2c]/85 via-transparent to-transparent"/><div className="absolute bottom-0 p-6 text-white"><p className="text-[10px] uppercase tracking-[0.2em] text-white/75">02 · Little details</p><h3 className="mt-2 font-display text-3xl">Mukut, Pagdi & Shringar</h3><span className="mt-3 inline-flex items-center gap-2 text-xs">Explore collection <ArrowRight size={14}/></span></div></a>
            <a href="#shop" onClick={() => setActiveCategory('bhakti')} className="group relative overflow-hidden rounded-[28px] bg-[#e7dfce]"><img src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=85" alt="Handmade craft detail placeholder" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#102d2c]/85 via-transparent to-transparent"/><div className="absolute bottom-0 p-6 text-white"><p className="text-[10px] uppercase tracking-[0.2em] text-white/75">03 · Mandir essentials</p><h3 className="mt-2 font-display text-3xl">Aasan & Pooja Décor</h3><span className="mt-3 inline-flex items-center gap-2 text-xs">Explore collection <ArrowRight size={14}/></span></div></a>
          </div>
        </div></section>

        <section id="shop" className="scroll-mt-24 border-y border-[#174f4b]/10 bg-[#f1ecdf] px-5 py-20"><div className="mx-auto max-w-7xl lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a65d50]">Beyond the mandir</p><h2 className="font-display text-4xl text-[#174f4b] md:text-5xl">More things to crochet</h2></div><p className="max-w-sm text-sm leading-6 text-[#6d665b]">A growing collection of useful, pretty and giftable handmade pieces.</p></div>
          <div className="mb-8 flex gap-2 overflow-x-auto pb-2">{categories.map((category) => <button key={category.id} onClick={() => setActiveCategory(category.id)} className={`whitespace-nowrap rounded-full px-5 py-3 text-xs transition ${activeCategory === category.id ? 'bg-[#174f4b] text-white' : 'border border-[#174f4b]/20 bg-[#fbf7ef] text-[#174f4b] hover:bg-white'}`}>{category.label}</button>)}</div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">{visibleProducts.map((product) => <article key={product.id} className="group"><div className="relative overflow-hidden rounded-[22px] bg-[#e2dacb] p-1"><img src={product.image} alt={product.name} loading="lazy" className="aspect-[4/5] w-full rounded-[18px] object-cover transition duration-500 group-hover:scale-[1.025]"/><span className="absolute left-3 top-3 rounded-full bg-[#fbf7ef]/95 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-[#174f4b]">{product.tag}</span></div><div className="pt-4"><h3 className="font-display text-xl text-[#174f4b]">{product.name}</h3><p className="mt-1 text-xs leading-5 text-[#6d665b]">{product.description}</p><button onClick={() => orderOnWhatsApp(product)} className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#174f4b]/25 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#174f4b] transition hover:bg-[#174f4b] hover:text-white"><MessageCircle size={14}/> Enquire on WhatsApp</button></div></article>)}</div>
          <p className="mt-10 text-center text-xs text-[#81796d]">Catalogue concepts for the website layout. Product photos, availability and prices will be confirmed with Krishna Dor.</p>
        </div></section>

        <section id="story" className="px-5 py-20"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center lg:px-8"><div className="relative rounded-[30px] bg-[#e7dfce] p-5"><div className="grid grid-cols-2 gap-3"><div className="rounded-t-full bg-[#d6e0d1] p-4 text-center"><Flower2 className="mx-auto mt-8 h-9 w-9 text-[#174f4b]"/><p className="mb-8 mt-3 font-display text-xl text-[#174f4b]">Soft yarn</p></div><div className="mt-8 rounded-b-full bg-[#ead8b5] p-4 text-center"><Heart className="mx-auto mt-8 h-9 w-9 text-[#a65d50]"/><p className="mb-8 mt-3 font-display text-xl text-[#174f4b]">Patient hands</p></div></div><div className="mt-4 flex items-center justify-center gap-2 text-xs tracking-wide text-[#6d665b]"><Sparkles size={14}/> The little details make it special</div></div><div className="max-w-lg"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a65d50]">A story in every stitch</p><h2 className="font-display text-4xl leading-tight text-[#174f4b] md:text-5xl">From Laddu Gopal poshak to everyday crochet joy.</h2><p className="mt-6 text-sm leading-7 text-[#6d665b]">Krishna Dor grew from the joy of making woollen crochet dresses for Laddu Gopal Ji. Now, the same love for yarn, colour and handmade detail is finding its way into accessories, home décor and thoughtful gifts too.</p><p className="mt-4 text-sm leading-7 text-[#6d665b]">Every piece is made by hand, not mass-produced. If you have a colour, size or design in mind, tell us and we can discuss a custom creation.</p></div></div></section>

        <section id="contact" className="bg-[#174f4b] px-5 py-16 text-center text-white"><div className="mx-auto max-w-2xl"><div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/30"><Send size={20}/></div><p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e5c58e]">No cart. Just a personal conversation.</p><h2 className="font-display text-4xl leading-tight md:text-5xl">Found something you love?</h2><p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-white/75">Message us on WhatsApp to ask about pricing, colours, sizes, availability or a custom order. We’ll help you place it personally.</p><a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Radhe Radhe! I would like to enquire about Krishna Dor crochet products.')}`} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#e5c58e] px-7 py-4 text-sm font-semibold text-[#173e3d] hover:bg-white"><MessageCircle size={17}/> Chat with Krishna Dor</a><p className="mt-4 text-xs text-white/60">WhatsApp: +91 73106 06676</p></div></section>
      </main>
      <footer className="bg-[#102d2c] px-5 py-9 text-white"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><p className="font-display text-2xl">Krishna <span className="text-[#e5c58e]">Dor</span></p><p className="mt-2 text-xs text-white/50">Hand crocheted with love and bhakti.</p></div><div className="flex gap-5 text-xs text-white/65"><a href="#shop" className="hover:text-white">Creations</a><a href="#story" className="hover:text-white">Our story</a><a href="https://www.instagram.com/krishna_dor_/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white"><Instagram size={14}/> Instagram</a></div><p className="text-[10px] text-white/40">© {new Date().getFullYear()} Krishna Dor. All rights reserved.</p></div></footer>
    </div>
  )
}

export default App
