'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { toast } from 'sonner'
import { Search, Heart, ArrowRight, X, SlidersHorizontal, ArrowLeft, Send } from 'lucide-react'

const CATEGORIES = ['All', 'Rings', 'Earrings', 'Pendants', 'Necklaces', 'Bangles', 'Bracelets', "Men's"]
const PURITIES = ['All', '14K', '18K', '22K', '24K']
const STONES = ['All', 'Diamond', 'Emerald', 'Ruby', 'Sapphire', 'Onyx', 'None']
const SORTS = [
  { v: 'featured', l: 'Featured' },
  { v: 'newest', l: 'Newest' },
  { v: 'popular', l: 'Popular' },
  { v: 'price-asc', l: 'Price: Low → High' },
  { v: 'price-desc', l: 'Price: High → Low' },
]

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('All')
  const [purity, setPurity] = useState('All')
  const [stone, setStone] = useState('All')
  const [q, setQ] = useState('')
  const [price, setPrice] = useState([0, 500000])
  const [sort, setSort] = useState('featured')
  const [quick, setQuick] = useState(null)
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    const t = setTimeout(async () => {
      setLoading(true)
      const p = new URLSearchParams({
        category, purity, stone, q, sort,
        min: String(price[0]), max: String(price[1]),
      })
      try {
        const r = await fetch('/api/products?' + p.toString())
        const j = await r.json()
        setProducts(j.products || [])
      } catch { toast.error('Failed to load products') }
      setLoading(false)
    }, 250)
    return () => clearTimeout(t)
  }, [category, purity, stone, q, price, sort])

  const FilterGroup = ({ title, options, value, onChange }) => (
    <div className="mb-8">
      <div className="text-[10px] tracking-[0.4em] uppercase text-[#8D6B3F] mb-4">{title}</div>
      <div className="space-y-2">
        {options.map(o => (
          <button key={o} onClick={() => onChange(o)}
            className={`block text-left text-sm transition-colors w-full ${value === o ? 'text-[#4A0E1C] font-medium' : 'text-[#222]/60 hover:text-[#4A0E1C]'}`}>
            <span className={`inline-block w-6 border-t transition-all mr-3 align-middle ${value === o ? 'border-[#C8A44D] w-8' : 'border-transparent'}`}/>
            {o}
          </button>
        ))}
      </div>
    </div>
  )

  const Sidebar = () => (
    <div>
      <FilterGroup title="Category" options={CATEGORIES} value={category} onChange={setCategory}/>
      <FilterGroup title="Gold Purity" options={PURITIES} value={purity} onChange={setPurity}/>
      <FilterGroup title="Stone" options={STONES} value={stone} onChange={setStone}/>
      <div className="mb-8">
        <div className="text-[10px] tracking-[0.4em] uppercase text-[#8D6B3F] mb-4">Price (₹)</div>
        <Slider value={price} onValueChange={setPrice} min={0} max={500000} step={5000} className="my-4"/>
        <div className="flex justify-between text-xs text-[#8D6B3F]"><span>₹{price[0].toLocaleString()}</span><span>₹{price[1].toLocaleString()}</span></div>
      </div>
      <button onClick={() => { setCategory('All'); setPurity('All'); setStone('All'); setPrice([0, 500000]); setQ('') }}
        className="text-[10px] tracking-[0.4em] uppercase text-[#4A0E1C] border-b border-[#C8A44D] pb-1 hover:text-[#C8A44D] transition-colors">
        Reset filters
      </button>
    </div>
  )

  return (
    <main className="min-h-screen bg-[#FAF7F2]">
      {/* Sub navbar */}
      <div className="bg-[#4A0E1C] text-white py-4">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-[#C8A44D] text-xs tracking-[0.3em] uppercase hover:text-white transition-colors">
            <ArrowLeft size={14}/> Home
          </Link>
          <div className="font-serif text-2xl tracking-widest">CCH</div>
          <Link href="/admin" className="text-white/60 text-[10px] tracking-[0.3em] uppercase hover:text-[#C8A44D]">Admin</Link>
        </div>
      </div>

      {/* Hero */}
      <section className="relative py-24 md:py-32 px-6 md:px-10 bg-[#FAF7F2] overflow-hidden">
        <div className="max-w-[1400px] mx-auto text-center">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.9}}>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-10 h-[1px] bg-[#C8A44D]"/>
              <span className="text-[#8D6B3F] tracking-[0.4em] text-xs uppercase">The Atelier Collection</span>
              <div className="w-10 h-[1px] bg-[#C8A44D]"/>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] text-[#222]">All <em className="gold-gradient-text not-italic">Creations</em></h1>
            <p className="mt-6 text-[#8D6B3F] max-w-xl mx-auto">Individually crafted pieces from our design studio and manufacturing atelier. Every code is traceable.</p>
          </motion.div>

          <div className="mt-12 max-w-md mx-auto relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8D6B3F]"/>
            <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name, code, or description…"
              className="pl-11 h-12 bg-white border-[#C8A44D]/30 rounded-none tracking-wide"/>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-24 grid lg:grid-cols-[260px,1fr] gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block sticky top-6 self-start"><Sidebar/></aside>

        <div>
          {/* Mobile + sort bar */}
          <div className="flex items-center justify-between mb-8 border-b border-[#C8A44D]/20 pb-4">
            <button onClick={() => setFiltersOpen(true)} className="lg:hidden flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-[#4A0E1C]">
              <SlidersHorizontal size={14}/> Filters
            </button>
            <div className="text-xs text-[#8D6B3F]">{loading ? 'Loading…' : `${products.length} pieces`}</div>
            <select value={sort} onChange={e => setSort(e.target.value)} className="bg-transparent text-xs tracking-[0.2em] uppercase text-[#4A0E1C] border-b border-[#C8A44D]/30 py-1 focus:outline-none">
              {SORTS.map(s => <option key={s.v} value={s.v}>{s.l}</option>)}
            </select>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_,i) => <div key={i} className="aspect-[3/4] bg-white/60 animate-pulse"/>)}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-32 text-[#8D6B3F]">
              <div className="font-serif text-4xl text-[#4A0E1C] mb-3">No pieces match</div>
              <p>Try relaxing your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {products.map((p) => (
                  <motion.div key={p.id}
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }} className="luxury-card group">
                    <div className="relative overflow-hidden aspect-[4/5] bg-[#FAF7F2]">
                      <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"/>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#4A0E1C]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"/>
                      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                        <button onClick={() => toast.success(`${p.name} saved to wishlist`)} className="w-10 h-10 rounded-full bg-white/95 text-[#4A0E1C] flex items-center justify-center hover:bg-[#C8A44D] transition-colors"><Heart size={14}/></button>
                      </div>
                      {p.featured && <div className="absolute top-4 left-4 bg-[#C8A44D] text-[#4A0E1C] text-[9px] tracking-[0.3em] uppercase px-2 py-1">Featured</div>}
                      <div className="absolute bottom-4 left-4 text-[10px] tracking-[0.3em] text-white/90 uppercase">{p.code}</div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-serif text-2xl text-[#222]">{p.name}</h3>
                        <div className="font-serif text-xl gold-gradient-text">₹{p.price?.toLocaleString()}</div>
                      </div>
                      <div className="text-[#8D6B3F] text-xs tracking-[0.15em] uppercase mb-4">{p.metal} · {p.weight}g</div>
                      <button onClick={() => setQuick(p)}
                        className="w-full flex items-center justify-center gap-2 border border-[#4A0E1C] text-[#4A0E1C] hover:bg-[#4A0E1C] hover:text-white py-3 text-[10px] tracking-[0.35em] uppercase transition-all">
                        Quick View <ArrowRight size={12}/>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filters drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div initial={{x:'-100%'}} animate={{x:0}} exit={{x:'-100%'}} transition={{duration:0.4}}
            className="fixed inset-y-0 left-0 z-50 w-80 bg-[#FAF7F2] p-8 overflow-y-auto lg:hidden shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <div className="font-serif text-2xl text-[#4A0E1C]">Filters</div>
              <button onClick={() => setFiltersOpen(false)}><X size={22}/></button>
            </div>
            <Sidebar/>
          </motion.div>
        )}
      </AnimatePresence>

      <QuickView product={quick} onClose={() => setQuick(null)}/>
    </main>
  )
}

function QuickView({ product, onClose }) {
  const [showEnq, setShowEnq] = useState(false)
  const [sending, setSending] = useState(false)
  useEffect(() => { if (!product) setShowEnq(false) }, [product])
  return (
    <Dialog open={!!product} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-4xl bg-[#FAF7F2] border-[#C8A44D]/30 p-0 overflow-hidden">
        {product && (
          <div className="grid md:grid-cols-2">
            <div className="aspect-square bg-[#0D0405]">
              <img src={product.img} className="w-full h-full object-cover" alt={product.name}/>
            </div>
            <div className="p-8 md:p-10">
              <DialogHeader>
                <div className="text-[10px] tracking-[0.4em] uppercase text-[#8D6B3F] mb-2">{product.code}</div>
                <DialogTitle className="font-serif text-4xl text-[#4A0E1C]">{product.name}</DialogTitle>
              </DialogHeader>
              <div className="font-serif text-3xl gold-gradient-text mt-4">₹{product.price?.toLocaleString()}</div>
              <p className="text-[#8D6B3F] leading-relaxed mt-6 text-sm">{product.description}</p>
              <div className="mt-8 grid grid-cols-2 gap-4 text-sm border-t border-[#C8A44D]/20 pt-6">
                <div><div className="text-[10px] tracking-[0.3em] uppercase text-[#8D6B3F] mb-1">Category</div>{product.category}</div>
                <div><div className="text-[10px] tracking-[0.3em] uppercase text-[#8D6B3F] mb-1">Metal</div>{product.metal}</div>
                <div><div className="text-[10px] tracking-[0.3em] uppercase text-[#8D6B3F] mb-1">Purity</div>{product.purity}</div>
                <div><div className="text-[10px] tracking-[0.3em] uppercase text-[#8D6B3F] mb-1">Weight</div>{product.weight} g</div>
                <div><div className="text-[10px] tracking-[0.3em] uppercase text-[#8D6B3F] mb-1">Stone</div>{product.stone}</div>
                <div><div className="text-[10px] tracking-[0.3em] uppercase text-[#8D6B3F] mb-1">Availability</div>Made to order</div>
              </div>
              {!showEnq ? (
                <div className="mt-8 flex gap-3">
                  <Button onClick={() => setShowEnq(true)} className="flex-1 bg-[#4A0E1C] hover:bg-[#C8A44D] hover:text-[#4A0E1C] text-white rounded-none tracking-[0.35em] text-xs uppercase h-12 luxury-btn">
                    Enquire
                  </Button>
                  <Button onClick={() => toast.success(`${product.name} saved to wishlist`)} variant="outline" className="border-[#4A0E1C] text-[#4A0E1C] rounded-none tracking-[0.35em] text-xs uppercase h-12">
                    <Heart size={14}/>
                  </Button>
                </div>
              ) : (
                <form className="mt-6 space-y-3" onSubmit={async (e) => {
                  e.preventDefault(); setSending(true)
                  const fd = new FormData(e.currentTarget)
                  const body = Object.fromEntries(fd.entries())
                  body.productCode = product.code
                  body.type = 'product-enquiry'
                  try {
                    const r = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
                    if (r.ok) { toast.success('Enquiry sent — our team will respond within 24 hours.'); onClose() }
                    else toast.error('Failed to send.')
                  } catch { toast.error('Network error.') }
                  setSending(false)
                }}>
                  <Input name="name" placeholder="Full name" required className="bg-white rounded-none"/>
                  <Input name="email" type="email" placeholder="Email" required className="bg-white rounded-none"/>
                  <Input name="phone" placeholder="Phone" className="bg-white rounded-none"/>
                  <Button type="submit" disabled={sending} className="w-full bg-[#4A0E1C] hover:bg-[#C8A44D] hover:text-[#4A0E1C] text-white rounded-none tracking-[0.35em] text-xs uppercase h-12 luxury-btn">
                    <Send size={14} className="mr-2"/> {sending ? 'Sending…' : 'Send Enquiry'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
