import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Heart, Menu, MessageCircle, X, Instagram, Sparkles } from 'lucide-react'
import { categories, products } from './data/products'

const WHATSAPP = '917310606676'
const LOGO = '/images/brand/0E6BBD3F-099E-4425-B452-C7D647A1C82B_1_105_c.jpeg'
const WA_URL = `https://wa.me/${WHATSAPP}`

function WhatsAppButton({ product, className = '' }) {
  const message = product
    ? `Radhe Radhe! I am interested in ${product.name} from Krishna Dor. Please share the price, size options, available colours and ordering details.`
    : 'Radhe Radhe! I would like to enquire about Krishna Dor handmade poshaks.'
  return <a href={`${WA_URL}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className={className}><MessageCircle size={16}/> WhatsApp us</a>
}

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="sticky top-0 z-40 border-b border-[#6f5030]/15 bg-[#f8f0e3]/95 backdrop-blur-md">
    <div className="mx-auto flex h-[68px] max-w-[1380px] items-center justify-between px-4 sm:h-[78px] sm:px-7 lg:px-10">
      <button onClick={() => setOpen(!open)} className="rounded-full p-2 text-[#174f4b] md:hidden" aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      <Link to="/" className="flex items-center gap-2.5"><img src={LOGO} alt="" className="h-10 w-10 rounded-full object-cover sm:h-12 sm:w-12"/><span className="font-serif text-[26px] leading-none text-[#174f4b] sm:text-[31px]">Krishna <i className="text-[#b47b39]">Dor</i></span></Link>
      <nav className="hidden items-center gap-8 text-[13px] font-medium text-[#4f5148] md:flex"><a href="/#shop" className="hover:text-[#b47b39]">Collection</a><a href="/#story" className="hover:text-[#b47b39]">Our story</a><a href="/#how-to-order" className="hover:text-[#b47b39]">How to order</a></nav>
      <WhatsAppButton className="hidden items-center gap-2 rounded-full bg-[#174f4b] px-5 py-3 text-xs font-semibold text-white hover:bg-[#103b38] sm:inline-flex"/>
    </div>
    {open && <nav className="flex flex-col border-t border-[#174f4b]/10 bg-[#f8f0e3] px-5 py-3 text-sm md:hidden"><a className="py-3" href="/#shop" onClick={()=>setOpen(false)}>Collection</a><a className="py-3" href="/#story" onClick={()=>setOpen(false)}>Our story</a><a className="py-3" href="/#how-to-order" onClick={()=>setOpen(false)}>How to order</a><WhatsAppButton className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#174f4b] px-4 py-3 font-semibold text-white"/></nav>}
  </header>
}

function ProductCard({ product, index = 0 }) {
  return <article className="group relative min-w-0">
    <Link to={`/product/${product.id}`} className="block">
      <div className="relative overflow-hidden rounded-[5px] bg-[#e9dfcf]">
        <img src={product.images[0]} alt={product.name} loading={index > 7 ? 'lazy' : 'eager'} className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.035]"/>
        {product.images.length > 1 && <span className="absolute bottom-3 right-3 rounded-full bg-[#f8f0e3]/90 px-2.5 py-1 text-[10px] font-medium text-[#174f4b]">{product.images.length} views</span>}
      </div>
      <div className="pt-3">
        <p className="font-serif text-[19px] leading-tight text-[#174f4b] sm:text-[21px]">{product.name}</p>
        <p className="mt-1.5 text-[11px] text-[#756b5d]">Handmade crochet · Made to order</p>
        <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold text-[#9a6530]">View design <ArrowRight size={13}/></span>
      </div>
    </Link>
  </article>
}

function HomePage() {
  const [filter, setFilter] = useState('all')
  const [slide, setSlide] = useState(0)
  const visible = useMemo(() => filter === 'all' ? products : products.filter(p => p.category === filter), [filter])
  const featured = [products[0], products[35], products[46], products[48]].filter(Boolean)
  const hero = [products[0], products[35], products[46]][slide] || products[0]
  return <>
    <main>
      <section className="relative isolate overflow-hidden bg-[#f3e7d5]">
        <div className="pointer-events-none absolute -left-40 top-10 h-[480px] w-[480px] rounded-full border border-[#b88b50]/25 sm:h-[650px] sm:w-[650px]"/>
        <div className="mx-auto grid min-h-[590px] max-w-[1380px] items-center gap-5 px-5 py-10 sm:px-8 md:grid-cols-[.9fr_1.1fr] md:py-14 lg:px-12">
          <div className="relative z-10 max-w-[520px] py-5 md:py-12">
            <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.22em] text-[#a16c37]"><span className="h-px w-9 bg-[#a16c37]"/> Radhe Radhe</p>
            <h1 className="font-serif text-[clamp(52px,6.3vw,88px)] leading-[.96] tracking-[-.045em] text-[#174f4b]">Devotion in<br/><em className="font-normal text-[#b47b39]">every stitch.</em></h1>
            <p className="mt-6 max-w-[430px] text-[15px] leading-7 text-[#62594d]">Hand-crocheted poshaks for Laddu Gopal Ji, Mata Ji, Jugal Jodi and Tulsi Maa, made with care in the colours you love.</p>
            <a href="#shop" className="mt-8 inline-flex items-center gap-5 rounded-full bg-[#174f4b] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#103b38]">Explore collection <ArrowRight size={17}/></a>
            <div className="mt-9 flex items-center gap-5 text-[11px] text-[#6f665a]"><span className="inline-flex items-center gap-2"><Heart size={15}/> Made by hand</span><span className="inline-flex items-center gap-2"><Sparkles size={15}/> Made with bhakti</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-[690px]">
            <div className="grid grid-cols-[1.08fr_.92fr] items-center gap-3 sm:gap-5">
              <Link to={`/product/${hero.id}`} className="overflow-hidden rounded-t-[48%] rounded-b-md border-[7px] border-[#faf4e9] shadow-xl"><img src={hero.images[0]} alt={hero.name} className="aspect-[4/5] w-full object-cover"/></Link>
              <Link to={`/product/${(hero.images[1] ? hero : featured[(slide+1)%featured.length]).id}`} className="mt-14 overflow-hidden rounded-t-md rounded-b-[48%] border-[7px] border-[#faf4e9] shadow-xl"><img src={hero.images[1] || featured[(slide+1)%featured.length].images[0]} alt="Another Krishna Dor handmade design" className="aspect-[4/5] w-full object-cover"/></Link>
            </div>
            <div className="mt-5 flex items-center justify-center gap-2.5"><button onClick={()=>setSlide((slide+2)%3)} aria-label="Previous featured design" className="rounded-full border border-[#174f4b]/25 p-2 text-[#174f4b]"><ChevronLeft size={16}/></button>{[0,1,2].map(i=><button key={i} onClick={()=>setSlide(i)} aria-label={`Show featured design ${i+1}`} className={`h-2 rounded-full transition-all ${slide===i?'w-7 bg-[#174f4b]':'w-2 bg-[#174f4b]/30'}`}/>)}<button onClick={()=>setSlide((slide+1)%3)} aria-label="Next featured design" className="rounded-full border border-[#174f4b]/25 p-2 text-[#174f4b]"><ChevronRight size={16}/></button></div>
          </div>
        </div>
      </section>
      <div className="h-3 border-y border-[#b88b50]/25 bg-[#e9d8bd]"/>
      <section id="shop" className="scroll-mt-24 bg-[#f8f0e3] px-4 py-14 sm:px-7 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-8 flex flex-col gap-5 lg:mb-11 lg:flex-row lg:items-end lg:justify-between"><div><p className="mb-3 text-[10px] font-semibold uppercase tracking-[.22em] text-[#a16c37]">Handmade with devotion</p><h2 className="font-serif text-4xl text-[#174f4b] sm:text-5xl">Our collection</h2></div>
            <div className="flex gap-2 overflow-x-auto pb-1">{categories.map(c=><button key={c.id} onClick={()=>setFilter(c.id)} aria-pressed={filter===c.id} className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-[11px] font-semibold transition ${filter===c.id?'border-[#174f4b] bg-[#174f4b] text-white':'border-[#174f4b]/25 text-[#174f4b] hover:bg-[#eae0d0]'}`}>{c.label}</button>)}</div>
          </div>
          <div className="mb-5 flex items-center justify-between border-b border-[#174f4b]/15 pb-3 text-[10px] text-[#827667]"><span>{filter==='all'?'All handmade designs':categories.find(c=>c.id===filter)?.label}</span><span>{visible.length} designs</span></div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4 xl:grid-cols-5">{visible.map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)}</div>
        </div>
      </section>
      <section id="story" className="bg-[#e9ddc9] px-5 py-14 sm:px-8 sm:py-20"><div className="mx-auto grid max-w-[1120px] items-center gap-8 md:grid-cols-[1fr_1fr] md:gap-16">
        <div className="overflow-hidden rounded-sm border-[9px] border-[#f8f0e3] shadow-lg"><img src={products[0].images[1] || products[0].images[0]} alt="Handmade crochet detail from Krishna Dor" className="aspect-[5/4] w-full object-cover"/></div>
        <div><p className="mb-3 text-[10px] font-semibold uppercase tracking-[.22em] text-[#a16c37]">Our story</p><h2 className="font-serif text-4xl leading-tight text-[#174f4b] sm:text-5xl">A little thread,<br/><em className="font-normal text-[#b47b39]">a little bhakti.</em></h2><p className="mt-6 text-[14px] leading-7 text-[#62594d]">At Krishna Dor, each poshak is crocheted with patience and devotion. From choosing the yarn to finishing every little detail, we put care into every stitch.</p><p className="mt-4 text-[14px] leading-7 text-[#62594d]">Have a size or colour in mind? Tell us what you’re looking for and we’ll discuss your made-to-order poshak personally on WhatsApp.</p><a href="#how-to-order" className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[#174f4b]">How to order <ArrowRight size={16}/></a></div>
      </div></section>
      <section id="how-to-order" className="bg-[#174f4b] px-5 py-14 text-center text-white sm:py-20"><div className="mx-auto max-w-2xl"><p className="mb-3 text-[10px] font-semibold uppercase tracking-[.22em] text-[#e6c38e]">A personal conversation</p><h2 className="font-serif text-4xl sm:text-5xl">How to order</h2><p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">Choose a design, open its details and message us on WhatsApp. We’ll confirm size, colour, price and availability with you directly.</p><WhatsAppButton className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#e6c38e] px-6 py-4 text-sm font-semibold text-[#174f4b] hover:bg-white"/></div></section>
    </main>
    <footer className="bg-[#102d2c] px-5 py-8 text-white"><div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-5 sm:flex-row"><Link to="/" className="flex items-center gap-3"><img src={LOGO} alt="" className="h-10 w-10 rounded-full object-cover"/><span className="font-serif text-2xl">Krishna <i className="text-[#e6c38e]">Dor</i></span></Link><div className="flex items-center gap-5 text-xs text-white/70"><a href="https://www.instagram.com/krishna_dor_/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2"><Instagram size={15}/> Instagram</a><WhatsAppButton className="inline-flex items-center gap-2"/></div><p className="text-[10px] text-white/40">© {new Date().getFullYear()} Krishna Dor</p></div></footer>
    <a href={WA_URL} target="_blank" rel="noreferrer" className="fixed bottom-0 left-0 right-0 z-30 flex min-h-12 items-center justify-center gap-2 bg-[#174f4b] px-4 py-3 text-xs font-semibold text-white sm:hidden"><MessageCircle size={16}/> WhatsApp us</a>
  </>
}

function ProductPage() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const product = products.find(p=>p.id===productId)
  const [selected,setSelected] = useState(0)
  useEffect(()=>{window.scrollTo({top:0,left:0,behavior:'auto'});setSelected(0)},[productId])
  if(!product) return <main className="mx-auto max-w-3xl px-5 py-24 text-center"><h1 className="font-serif text-3xl text-[#174f4b]">Design not found</h1><Link to="/#shop" className="mt-5 inline-flex items-center gap-2 text-sm text-[#174f4b]"><ArrowLeft size={16}/> Back to collection</Link></main>
  const change=(n)=>setSelected(i=>(i+n+product.images.length)%product.images.length)
  return <><main className="mx-auto max-w-[1280px] px-4 pb-16 pt-6 sm:px-7 sm:pt-10 lg:px-10"><button onClick={()=>navigate(-1)} className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-[#6f6658]"><ArrowLeft size={15}/> Back to collection</button>
    <div className="grid gap-8 md:grid-cols-[1.08fr_.92fr] md:gap-14">
      <section><div className="relative overflow-hidden rounded-sm bg-[#e9dfcf]"><img src={product.images[selected]} alt={product.name} className="aspect-[4/5] max-h-[720px] w-full object-cover"/>{product.images.length>1&&<><button onClick={()=>change(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#f8f0e3]/90 p-2.5 text-[#174f4b]"><ChevronLeft/></button><button onClick={()=>change(1)} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#f8f0e3]/90 p-2.5 text-[#174f4b]"><ChevronRight/></button></>}</div>{product.images.length>1&&<div className="mt-3 flex gap-2 overflow-x-auto">{product.images.map((src,i)=><button key={src} onClick={()=>setSelected(i)} className={`overflow-hidden border-2 ${selected===i?'border-[#174f4b]':'border-transparent opacity-65'}`}><img src={src} alt="" className="h-20 w-16 object-cover"/></button>)}</div>}</section>
      <section className="md:sticky md:top-28 md:h-fit"><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#a16c37]">{categories.find(c=>c.id===product.category)?.label}</p><h1 className="mt-3 font-serif text-4xl leading-tight text-[#174f4b] sm:text-5xl">{product.name}</h1><p className="mt-5 text-sm leading-7 text-[#62594d]">{product.description}</p><div className="mt-7 border-y border-[#174f4b]/15 py-5 text-xs leading-6 text-[#62594d]"><p><b className="text-[#174f4b]">Made to order</b> — size and colour preferences are discussed personally.</p><p className="mt-2"><b className="text-[#174f4b]">Need help with sizing?</b> Share your deity’s measurements and we’ll guide you.</p></div><WhatsAppButton product={product} className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#174f4b] px-5 py-4 text-sm font-semibold text-white hover:bg-[#103b38]"/><p className="mt-3 text-center text-[10px] text-[#81796d]">No online checkout. Orders are placed through WhatsApp.</p></section>
    </div>
    <section className="mt-16 border-t border-[#174f4b]/15 pt-8"><h2 className="mb-5 font-serif text-3xl text-[#174f4b]">You may also like</h2><div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{products.filter(p=>p.category===product.category&&p.id!==product.id).slice(0,4).map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)}</div></section>
  </main><a href={`${WA_URL}?text=${encodeURIComponent(`Radhe Radhe! I am interested in ${product.name}. Please share the price and details.`)}`} target="_blank" rel="noreferrer" className="fixed bottom-0 left-0 right-0 z-30 flex min-h-12 items-center justify-center gap-2 bg-[#174f4b] px-4 py-3 text-xs font-semibold text-white sm:hidden"><MessageCircle size={16}/> Enquire on WhatsApp</a></>
}

export default function App() {
  return <div className="min-h-screen bg-[#f8f0e3] text-[#29251f]"><Header/><Routes><Route path="/" element={<HomePage/>}/><Route path="/product/:productId" element={<ProductPage/>}/><Route path="*" element={<HomePage/>}/></Routes></div>
}
