import { useMemo, useState } from 'react'
import { ArrowRight, Heart, Menu, MessageCircle, X, Instagram, Scissors, Send, Sparkles } from 'lucide-react'
import { categories, products } from './data/products'

const WHATSAPP = '917310606676'
const LOGO = '/images/brand/0E6BBD3F-099E-4425-B452-C7D647A1C82B_1_105_c.jpeg'

function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [menuOpen, setMenuOpen] = useState(false)
  const visibleProducts = useMemo(() => activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory), [activeCategory])

  const orderOnWhatsApp = (product) => {
    const message = `Radhe Radhe! I am interested in ${product.name} from Krishna Dor. Please share the price, available options and ordering details.`
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#fbf7ef] text-[#29251f]">
      <div className="bg-[#123f3c] px-3 py-2 text-center text-[9px] font-semibold tracking-[0.13em] text-white sm:text-xs sm:tracking-[0.2em]">RADHE RADHE · HANDMADE WITH LOVE · MADE TO ORDER</div>
      <header className="sticky top-0 z-30 border-b border-[#174f4b]/10 bg-[#fbf7ef]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <a href="#" aria-label="Krishna Dor home" className="flex min-w-0 items-center gap-2.5">
            <img src={LOGO} alt="Krishna Dor logo" className="h-12 w-12 rounded-full border border-[#bd873d]/30 object-cover sm:h-14 sm:w-14"/>
            <span className="min-w-0"><span className="block font-display text-xl leading-none text-[#174f4b] sm:text-2xl">Krishna <span className="text-[#bd873d]">Dor</span></span><span className="mt-1 block text-[8px] tracking-[0.12em] text-[#6d665b] sm:text-[9px] sm:tracking-[0.2em]">HANDMADE CROCHET & DEVOTION</span></span>
          </a>
          <nav className="hidden items-center gap-7 text-sm md:flex"><a className="hover:text-[#bd873d]" href="#collections">Collections</a><a className="hover:text-[#bd873d]" href="#shop">Our dresses</a><a className="hover:text-[#bd873d]" href="#story">Our story</a><a className="hover:text-[#bd873d]" href="#contact">Contact</a></nav>
          <div className="flex shrink-0 items-center gap-2"><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-[#174f4b] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#103b38] sm:inline-flex"><MessageCircle size={15}/> WhatsApp</a><button className="rounded-full border border-[#174f4b]/20 p-2.5 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button></div>
        </div>
        {menuOpen && <nav className="flex flex-col gap-1 border-t border-[#174f4b]/10 bg-[#fbf7ef] px-5 py-3 text-sm shadow-lg md:hidden"><a className="rounded-lg px-3 py-3" href="#collections" onClick={() => setMenuOpen(false)}>Collections</a><a className="rounded-lg px-3 py-3" href="#shop" onClick={() => setMenuOpen(false)}>Our dresses</a><a className="rounded-lg px-3 py-3" href="#story" onClick={() => setMenuOpen(false)}>Our story</a><a className="rounded-lg px-3 py-3" href="#contact" onClick={() => setMenuOpen(false)}>Contact</a><a className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#174f4b] px-4 py-3 text-white" href={`https://wa.me/${WHATSAPP}`}><MessageCircle size={16}/> Chat on WhatsApp</a></nav>}
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#eee8d9]">
          <div className="pointer-events-none absolute -right-32 -top-20 h-[420px] w-[420px] rounded-full border border-[#bd873d]/25 sm:h-[600px] sm:w-[600px]"/>
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-[0.95fr_1.05fr] md:gap-10 md:py-20 lg:px-8">
            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#bd873d]/40 bg-white/60 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#174f4b] sm:mb-6 sm:px-4 sm:text-[10px] sm:tracking-[0.18em]"><Scissors size={13}/> Loops of love · Stitches of devotion</div>
              <h1 className="font-display text-[2.75rem] leading-[1.06] text-[#174f4b] sm:text-6xl md:text-6xl lg:text-7xl">Every stitch, <em className="text-[#bd873d]">made</em> with love.</h1>
              <p className="mt-5 max-w-lg text-sm leading-6 text-[#514b42] sm:mt-6 sm:text-base sm:leading-7">Hand-crocheted dresses for Laddu Gopal Ji and Mata Rani — lovingly made in soft yarn, joyful colours and beautiful details.</p>
              <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-9"><a href="#shop" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#174f4b] px-6 py-3.5 text-sm text-white transition hover:bg-[#102f2d]">Explore dresses <ArrowRight size={16}/></a><a href="#collections" className="inline-flex items-center justify-center rounded-full border border-[#174f4b]/25 bg-white/50 px-6 py-3.5 text-sm text-[#174f4b] hover:bg-white">View collections</a></div>
              <div className="mt-7 flex items-center gap-2.5 text-[11px] text-[#655e52] sm:mt-10 sm:text-xs"><Heart size={15} className="shrink-0 text-[#a65d50]"/> Handmade slowly, with care in every loop.</div>
            </div>
            <div className="relative mx-auto w-full max-w-xl">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="overflow-hidden rounded-t-[48%] bg-[#d9e0d1] p-1.5 sm:p-2"><img className="aspect-[4/5] w-full rounded-t-[48%] object-cover" src="/images/laddu-gopal-poshak/6678ACD9-ED93-42ED-BE51-9C5881D68DC6_4_5005_c.jpeg" alt="Green and cream handmade crochet Laddu Gopal poshak"/></div>
                <div className="mt-9 overflow-hidden rounded-b-[48%] bg-[#d9e0d1] p-1.5 sm:mt-12 sm:p-2"><img className="aspect-[4/5] w-full rounded-b-[48%] object-cover" src="/images/laddu-gopal-poshak/81AA5557-FA12-45F6-A8C8-E0E60FECDE32_1_105_c.jpeg" alt="Pink and cream handmade crochet poshak" /></div>
              </div>
              <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#bd873d]/30 bg-[#fbf7ef] px-3 py-2.5 shadow-lg sm:gap-2 sm:px-5 sm:py-3"><span className="text-[#bd873d]">✿</span><span className="font-display text-sm text-[#174f4b] sm:text-lg">Made stitch by stitch</span><span className="text-[#bd873d]">✿</span></div>
            </div>
          </div>
        </section>

        <section className="bg-[#174f4b] px-4 py-7 text-center text-white sm:px-5 sm:py-8"><p className="font-display text-xl sm:text-2xl md:text-3xl">“A little thread, a little devotion, a lot of love.”</p><p className="mt-2 text-[8px] tracking-[0.2em] text-white/65 sm:text-[9px] sm:tracking-[0.25em]">KRISHNA DOR · HANDMADE CROCHET</p></section>

        <section id="collections" className="scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20"><div className="mx-auto max-w-7xl lg:px-8">
          <div className="mb-7 sm:mb-9"><p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a65d50] sm:text-xs">Made for your beloved deities</p><h2 className="font-display text-3xl text-[#174f4b] sm:text-4xl md:text-5xl">Our devotional collections</h2><p className="mt-3 max-w-xl text-xs leading-6 text-[#6d665b] sm:text-sm">Explore handmade crochet and woollen dresses, crafted with devotion for special moments and everyday darshan.</p></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <a href="#shop" onClick={() => setActiveCategory('laddu')} className="group relative overflow-hidden rounded-2xl bg-[#e7dfce] sm:rounded-[28px]"><img src="/images/laddu-gopal-poshak/6678ACD9-ED93-42ED-BE51-9C5881D68DC6_4_5005_c.jpeg" alt="Crochet dresses for Laddu Gopal Ji" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#102d2c]/90 via-[#102d2c]/5 to-transparent"/><div className="absolute bottom-0 p-3 text-white sm:p-6"><p className="text-[8px] uppercase tracking-[0.14em] text-white/75 sm:text-[10px] sm:tracking-[0.2em]">01 · Bhakti collection</p><h3 className="mt-1 font-display text-lg leading-tight sm:mt-2 sm:text-3xl">Laddu Gopal Ji</h3><span className="mt-2 inline-flex items-center gap-1 text-[10px] sm:mt-3 sm:gap-2 sm:text-xs">Explore dresses <ArrowRight size={13}/></span></div></a>
            <a href="#shop" onClick={() => setActiveCategory('mata')} className="group relative overflow-hidden rounded-2xl bg-[#e7dfce] sm:rounded-[28px]"><img src="/images/laddu-gopal-poshak/DFEC483F-411B-48EC-A776-BC9943B09778.jpeg" alt="Decorative Mata Ji dress" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#102d2c]/90 via-[#102d2c]/5 to-transparent"/><div className="absolute bottom-0 p-3 text-white sm:p-6"><p className="text-[8px] uppercase tracking-[0.14em] text-white/75 sm:text-[10px] sm:tracking-[0.2em]">02 · Devi collection</p><h3 className="mt-1 font-display text-lg leading-tight sm:mt-2 sm:text-3xl">Mata Ji Dresses</h3><span className="mt-2 inline-flex items-center gap-1 text-[10px] sm:mt-3 sm:gap-2 sm:text-xs">Explore dresses <ArrowRight size={13}/></span></div></a>
          </div>
        </div></section>

        <section id="shop" className="scroll-mt-20 border-y border-[#174f4b]/10 bg-[#f1ecdf] px-4 py-14 sm:px-6 sm:py-20"><div className="mx-auto max-w-7xl lg:px-8">
          <div className="mb-7 sm:mb-10"><p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a65d50] sm:text-xs">The handmade dress collection</p><h2 className="font-display text-3xl text-[#174f4b] sm:text-4xl md:text-5xl">Find a favourite</h2><p className="mt-3 max-w-lg text-xs leading-6 text-[#6d665b] sm:text-sm">Every design is handmade. Ask us about colours, sizes, availability and custom options.</p></div>
          <div className="-mx-4 mb-7 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mb-8 sm:px-0">{categories.map((category) => <button key={category.id} onClick={() => setActiveCategory(category.id)} className={`min-h-10 whitespace-nowrap rounded-full px-4 py-2.5 text-[11px] transition sm:px-5 sm:text-xs ${activeCategory === category.id ? 'bg-[#174f4b] text-white' : 'border border-[#174f4b]/20 bg-[#fbf7ef] text-[#174f4b] hover:bg-white'}`}>{category.label}</button>)}</div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">{visibleProducts.map((product) => <article key={product.id} className="group min-w-0"><div className="relative overflow-hidden rounded-xl bg-[#e2dacb] p-0.5 sm:rounded-[22px] sm:p-1"><img src={product.image} alt={product.name} loading="lazy" className="aspect-[4/5] w-full rounded-[10px] object-cover sm:rounded-[18px]"/><span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] rounded-full bg-[#fbf7ef]/95 px-2 py-1 text-[8px] font-semibold uppercase tracking-wide text-[#174f4b] sm:left-3 sm:top-3 sm:px-3 sm:py-1.5 sm:text-[9px]">{product.tag}</span></div><div className="pt-3 sm:pt-4"><h3 className="font-display text-base leading-tight text-[#174f4b] sm:text-xl">{product.name}</h3><p className="mt-1.5 text-[10px] leading-4 text-[#6d665b] sm:text-xs sm:leading-5">{product.description}</p><button onClick={() => orderOnWhatsApp(product)} className="mt-3 inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full border border-[#174f4b]/25 px-2 py-2 text-[9px] font-semibold uppercase tracking-wide text-[#174f4b] transition hover:bg-[#174f4b] hover:text-white sm:mt-4 sm:w-auto sm:gap-2 sm:px-4 sm:text-[10px]"><MessageCircle size={13}/> Enquire on WhatsApp</button></div></article>)}</div>
          <p className="mt-9 text-center text-[10px] leading-5 text-[#81796d] sm:mt-10 sm:text-xs">For current availability and pricing, please enquire directly on WhatsApp.</p>
        </div></section>

        <section id="story" className="px-4 py-14 sm:px-6 sm:py-20"><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:items-center lg:px-8"><div className="relative overflow-hidden rounded-[24px] bg-[#e7dfce] p-3 sm:rounded-[30px] sm:p-5"><img src={LOGO} alt="Krishna Dor brand artwork" className="mx-auto max-h-[340px] w-full rounded-2xl object-contain sm:max-h-[420px]"/><div className="mt-3 flex items-center justify-center gap-2 text-[10px] tracking-wide text-[#6d665b] sm:text-xs"><Sparkles size={14}/> The little details make it special</div></div><div className="max-w-lg"><p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a65d50] sm:text-xs">A story in every stitch</p><h2 className="font-display text-3xl leading-tight text-[#174f4b] sm:text-4xl md:text-5xl">Made by hand. Shared with devotion.</h2><p className="mt-5 text-xs leading-6 text-[#6d665b] sm:mt-6 sm:text-sm sm:leading-7">Krishna Dor celebrates the joy of handmade crochet and devotional dressing. Each Laddu Gopal Ji and Mata Ji dress is made with patience, care and love for the little details.</p><p className="mt-3 text-xs leading-6 text-[#6d665b] sm:text-sm sm:leading-7">Have a colour or design in mind? Get in touch and we can discuss a custom dress made especially for your deity.</p></div></div></section>

        <section id="contact" className="bg-[#174f4b] px-4 py-12 text-center text-white sm:px-5 sm:py-16"><div className="mx-auto max-w-2xl"><div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/30"><Send size={19}/></div><p className="mb-2.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#e5c58e] sm:text-[10px] sm:tracking-[0.22em]">A personal conversation, not a checkout</p><h2 className="font-display text-3xl leading-tight sm:text-4xl md:text-5xl">Found a dress you love?</h2><p className="mx-auto mt-3 max-w-lg text-xs leading-6 text-white/75 sm:mt-4 sm:text-sm">Message us on WhatsApp to ask about pricing, colours, sizes, availability or a custom order. We’ll help you personally.</p><a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Radhe Radhe! I would like to enquire about Krishna Dor dresses.')}`} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#e5c58e] px-6 py-3.5 text-sm font-semibold text-[#173e3d] hover:bg-white sm:mt-8 sm:px-7"><MessageCircle size={17}/> Chat with Krishna Dor</a><p className="mt-3 text-[10px] text-white/60 sm:text-xs">WhatsApp: +91 73106 06676</p></div></section>
      </main>
      <footer className="bg-[#102d2c] px-4 py-7 text-white sm:px-5 sm:py-9"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center"><div className="flex items-center gap-3"><img src={LOGO} alt="" className="h-10 w-10 rounded-full object-cover"/><div><p className="font-display text-xl">Krishna <span className="text-[#e5c58e]">Dor</span></p><p className="mt-1 text-[10px] text-white/50">Hand crocheted with love and bhakti.</p></div></div><div className="flex gap-5 text-[11px] text-white/65 sm:text-xs"><a href="#shop" className="hover:text-white">Dresses</a><a href="#story" className="hover:text-white">Our story</a><a href="https://www.instagram.com/krishna_dor_/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white"><Instagram size={14}/> Instagram</a></div><p className="text-[9px] text-white/40 sm:text-[10px]">© {new Date().getFullYear()} Krishna Dor. All rights reserved.</p></div></footer>
    </div>
  )
}

export default App
