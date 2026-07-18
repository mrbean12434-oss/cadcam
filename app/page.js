'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { toast } from 'sonner'
import {
  Search, Heart, User, ShoppingBag, Menu, X, ChevronRight, ChevronLeft,
  Phone, Mail, MapPin, MessageCircle, Instagram, Facebook, Twitter,
  Sparkles, Gem, Cog, Users, Globe, ArrowRight,
  Diamond, Layers, Scan, Hammer, Wrench, ShieldCheck, Package,
  Star, Quote, ArrowUpRight
} from 'lucide-react'

const IMG = {
  hero: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0',
  rings: 'https://images.unsplash.com/photo-1604327538336-03d8a52d76bb',
  earrings: 'https://images.unsplash.com/photo-1638854254875-a2416fe0fec2',
  pendants: 'https://images.unsplash.com/photo-1601121141412-75c39efebac9',
  necklaces: 'https://images.unsplash.com/photo-1569397288884-4d43d6738fbd',
  bangles: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed',
  bracelets: 'https://images.unsplash.com/photo-1651160670627-2896ddf7822f',
  mens: 'https://images.unsplash.com/photo-1716511956048-e0532bd9746e',
  p1: 'https://images.unsplash.com/photo-1538358485551-54c9925eb500',
  p2: 'https://images.unsplash.com/photo-1652434329242-645c771240ae',
  p3: 'https://images.unsplash.com/photo-1612011213731-4d7a4423b783',
  p4: 'https://images.unsplash.com/photo-1613945408510-0be25b4ebe40',
  p5: 'https://images.unsplash.com/photo-1565817292726-56c96f34355b',
  p6: 'https://images.unsplash.com/photo-1601121141418-c1caa10a2a0b',
  craft1: 'https://images.unsplash.com/photo-1599071338288-49173359e0fd',
  craft2: 'https://images.unsplash.com/photo-1526907279934-3c9d2e53170f',
  craft3: 'https://images.unsplash.com/photo-1582043568452-86590c15107d',
  craft4: 'https://images.unsplash.com/photo-1582043568328-69ce6fea1a7b',
}

const collections = [
  { title: 'Rings', tagline: 'Timeless Circles', img: IMG.rings },
  { title: 'Earrings', tagline: 'Whispers of Gold', img: IMG.earrings },
  { title: 'Pendants', tagline: 'Signature Motifs', img: IMG.pendants },
  { title: 'Necklaces', tagline: 'Regal Statements', img: IMG.necklaces },
  { title: 'Bangles', tagline: 'Heritage Reimagined', img: IMG.bangles },
  { title: 'Bracelets', tagline: 'Modern Elegance', img: IMG.bracelets },
  { title: "Men's", tagline: 'Refined Character', img: IMG.mens },
]

const processSteps = [
  { title: 'Concept', desc: 'Vision translated to design brief', icon: Sparkles },
  { title: 'CAD Design', desc: 'Precision 3D modelling', icon: Layers },
  { title: '3D Rendering', desc: 'Photoreal previews', icon: Scan },
  { title: 'Prototype', desc: 'Wax printed masters', icon: Cog },
  { title: 'Casting', desc: 'Molten gold, mastered', icon: Hammer },
  { title: 'Gold Finishing', desc: 'Hand refined surface', icon: Wrench },
  { title: 'Stone Setting', desc: 'Artisan set brilliance', icon: Diamond },
  { title: 'Polishing', desc: 'Mirror grade lustre', icon: Sparkles },
  { title: 'Quality Inspection', desc: 'Certified perfection', icon: ShieldCheck },
  { title: 'Packaging', desc: 'Presented with reverence', icon: Package },
]

const products = [
  { code: 'CCH-R201', name: 'Éclat Solitaire', metal: '18K Rose Gold', purity: '750', weight: '4.2 g', stone: 'VVS Diamond', img: IMG.p1 },
  { code: 'CCH-E118', name: 'Aurora Drop', metal: '22K Yellow Gold', purity: '916', weight: '6.8 g', stone: 'Emerald', img: IMG.p2 },
  { code: 'CCH-N305', name: 'Reverie Chain', metal: '18K White Gold', purity: '750', weight: '9.1 g', stone: 'Sapphire', img: IMG.p3 },
  { code: 'CCH-B412', name: 'Maison Bangle', metal: '22K Yellow Gold', purity: '916', weight: '18.4 g', stone: '—', img: IMG.p4 },
  { code: 'CCH-P527', name: 'Étoile Pendant', metal: '18K Rose Gold', purity: '750', weight: '3.6 g', stone: 'Ruby', img: IMG.p5 },
  { code: 'CCH-R608', name: 'Sonnet Halo', metal: '18K Yellow Gold', purity: '750', weight: '5.0 g', stone: 'VVS Diamond', img: IMG.p6 },
]

const whyChoose = [
  { icon: Layers, title: 'Precision CAD', desc: 'Micron-accurate 3D modelling delivered by senior designers.' },
  { icon: Cog, title: 'Modern Technology', desc: 'Wax 3D printing, CNC milling, and lost-wax casting under one roof.' },
  { icon: Users, title: 'Experienced Designers', desc: 'Decades of collective craftsmanship across global markets.' },
  { icon: Sparkles, title: 'Luxury Finish', desc: 'Hand-polished surfaces with mirror-grade lustre.' },
  { icon: Package, title: 'Bulk Manufacturing', desc: 'Wholesale capacity without sacrificing detail.' },
  { icon: Globe, title: 'Worldwide Standards', desc: 'Certified purity, ethical sourcing, export ready.' },
]

const testimonials = [
  { name: 'Ananya Rathore', role: 'Retailer, Jaipur', text: 'Their CAD accuracy is unmatched. Every piece feels editorial.', stars: 5 },
  { name: 'Marc Beaumont', role: 'Designer, Paris', text: 'From render to gold, the fidelity is genuinely astonishing.', stars: 5 },
  { name: 'Priya Sundaram', role: 'Wholesaler, Chennai', text: 'Delivery on schedule, finishing beyond expectation.', stars: 5 },
  { name: 'David Yun', role: 'Boutique Owner, Singapore', text: 'The CAD to gold consistency is what keeps us returning.', stars: 5 },
]

const stats = [
  { value: 12, suffix: '+', label: 'Years of Craft' },
  { value: 48000, suffix: '+', label: 'Pieces Manufactured' },
  { value: 320, suffix: '+', label: 'Global Clients' },
  { value: 96, suffix: '%', label: 'Repeat Business' },
]

function Cursor() {
  const [pos, setPos] = useState({ x: -500, y: -500 })
  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])
  return <div className="cursor-glow hidden md:block" style={{ left: pos.x, top: pos.y }} />
}

function Particles() {
  const [parts, setParts] = useState([])
  useEffect(() => {
    const arr = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 12 + Math.random() * 16,
      delay: Math.random() * 10,
      size: 2 + Math.random() * 4,
    }))
    setParts(arr)
  }, [])
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {parts.map((p) => (
        <span key={p.id} className="gold-particle" style={{
          left: `${p.left}%`,
          animationDuration: `${p.duration}s`,
          animationDelay: `${p.delay}s`,
          width: `${p.size}px`, height: `${p.size}px`,
        }}/>
      ))}
    </div>
  )
}

function LoadingScreen({ done }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#4A0E1C] flex items-center justify-center"
        >
          <div className="text-center">
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2 }} className="mb-6">
              <div className="font-serif text-5xl md:text-7xl gold-gradient-text tracking-widest">CCH</div>
              <div className="mt-4 text-[#C8A44D] tracking-[0.5em] text-xs">CAD · CAM · HOUSE</div>
            </motion.div>
            <div className="w-48 h-[1px] bg-white/10 mx-auto overflow-hidden mt-8">
              <motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 1.6, ease: 'easeInOut' }} className="w-full h-full gold-shimmer" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const links = [
    { l: 'Collections', href: '#collections' },
    { l: 'Products', href: '/products' },
    { l: 'Manufacturing', href: '#manufacturing' },
    { l: 'CAD Services', href: '#custom' },
    { l: 'About', href: '#custom' },
    { l: 'Contact', href: '#contact' },
  ]
  return (
    <>
      <motion.header initial={{ y: -80 }} animate={{ y: 0 }} transition={{ delay: 1.4, duration: 0.8 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#FAF7F2]/95 backdrop-blur-xl shadow-[0_2px_24px_rgba(74,14,28,0.06)]' : 'bg-transparent'}`}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-3">
            <div className={`font-serif text-2xl md:text-3xl tracking-widest ${scrolled ? 'text-[#4A0E1C]' : 'text-white'}`}>CCH</div>
            <div className={`hidden md:block text-[10px] tracking-[0.4em] ${scrolled ? 'text-[#8D6B3F]' : 'text-white/80'}`}>CAD · CAM · HOUSE</div>
          </a>
          <nav className="hidden lg:flex items-center gap-9">
            {links.map((l) => (
              <a key={l.l} href={l.href}
                className={`text-xs tracking-[0.25em] uppercase transition-colors relative group ${scrolled ? 'text-[#222]' : 'text-white'}`}>
                {l.l}
                <span className="absolute left-0 -bottom-2 w-0 group-hover:w-full h-[1px] bg-[#C8A44D] transition-all duration-500"/>
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4 md:gap-5">
            {[Search, Heart, User, ShoppingBag].map((Icon, i) => (
              <button key={i} className={`transition-colors hover:text-[#C8A44D] ${scrolled ? 'text-[#222]' : 'text-white'}`}><Icon size={18}/></button>
            ))}
            <button onClick={() => setOpen(true)} className={`lg:hidden ${scrolled ? 'text-[#222]' : 'text-white'}`}><Menu size={22}/></button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] bg-[#4A0E1C] lg:hidden">
            <div className="p-8 flex justify-end"><button onClick={() => setOpen(false)} className="text-white"><X size={26}/></button></div>
            <div className="px-10 pt-12 flex flex-col gap-8">
              {links.map((l, i) => (
                <motion.a key={l.l} href={l.href}
                  initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * i, duration: 0.6 }}
                  onClick={() => setOpen(false)} className="font-serif text-4xl text-white hover:text-[#C8A44D]">{l.l}</motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden bg-[#0D0405]">
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="absolute inset-0 bg-cover bg-center scale-110" style={{ backgroundImage: `url(${IMG.hero})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0405]/60 via-[#0D0405]/40 to-[#0D0405]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4A0E1C]/40 to-transparent" />
      </motion.div>
      <motion.div style={{ opacity }} className="relative z-10 h-full flex flex-col justify-center px-6 md:px-16 max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 1 }} className="flex items-center gap-4 mb-8">
          <div className="w-12 h-[1px] bg-[#C8A44D]"/>
          <span className="text-[#C8A44D] tracking-[0.4em] text-xs uppercase">Est. Premium Atelier</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.0, duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-serif text-white text-5xl md:text-7xl lg:text-[7.5rem] leading-[1.05] tracking-tight max-w-5xl">
          Designed with <em className="gold-gradient-text not-italic">Precision.</em><br/>
          Crafted in <em className="gold-gradient-text not-italic">Gold.</em>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, duration: 1 }}
          className="mt-10 text-white/70 max-w-xl leading-relaxed text-base md:text-lg">
          CAD CAM House pairs uncompromising digital precision with heritage goldsmithing — a modern atelier engineered for retailers, designers and discerning individuals.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.7, duration: 1 }} className="mt-12 flex flex-wrap gap-5">
          <a href="#products" className="luxury-btn group inline-flex items-center gap-3 bg-[#C8A44D] text-[#4A0E1C] px-9 py-4 text-xs tracking-[0.3em] uppercase font-medium">
            Explore Collection <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
          </a>
          <a href="#custom" className="group inline-flex items-center gap-3 border border-white/40 text-white hover:border-[#C8A44D] hover:text-[#C8A44D] px-9 py-4 text-xs tracking-[0.3em] uppercase font-medium transition-all">
            Request Custom Design <ArrowUpRight size={16}/>
          </a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.4, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="text-white/60 text-[10px] tracking-[0.4em] uppercase">Scroll</span>
          <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
            <div className="scroll-indicator absolute inset-x-0 top-0 w-full h-6 bg-[#C8A44D]"/>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

function AnnouncementBar() {
  const items = ['22K & 18K Gold', 'BIS Hallmarked', 'Global Shipping', 'Certified Diamonds', 'Bespoke CAD Studios', 'ISO 9001 Manufacturing']
  return (
    <div className="bg-[#4A0E1C] text-[#C8A44D] py-3 overflow-hidden">
      <div className="marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="mx-10 text-[10px] tracking-[0.4em] uppercase">✦ {t}</span>
        ))}
      </div>
    </div>
  )
}

function SectionTitle({ eyebrow, title, description, light = false }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }} className="text-center max-w-3xl mx-auto">
      <div className="flex items-center justify-center gap-4 mb-6">
        <div className="w-10 h-[1px] bg-[#C8A44D]"/>
        <span className={`text-xs tracking-[0.4em] uppercase ${light ? 'text-[#C8A44D]' : 'text-[#8D6B3F]'}`}>{eyebrow}</span>
        <div className="w-10 h-[1px] bg-[#C8A44D]"/>
      </div>
      <h2 className={`font-serif text-4xl md:text-6xl leading-[1.1] ${light ? 'text-white' : 'text-[#222]'}`}>{title}</h2>
      {description && <p className={`mt-8 leading-relaxed text-base md:text-lg ${light ? 'text-white/70' : 'text-[#8D6B3F]'}`}>{description}</p>}
    </motion.div>
  )
}

function Collections() {
  return (
    <section id="collections" className="py-28 md:py-40 px-6 md:px-10 bg-[#FAF7F2] relative">
      <div className="max-w-[1400px] mx-auto">
        <SectionTitle eyebrow="Featured Collections" title="Curated Universes of Gold" description="Seven signature collections — each a study in proportion, weight and light."/>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {collections.map((c, i) => (
            <motion.a key={c.title} href="#products"
              initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.08 }}
              className={`group relative overflow-hidden luxury-card block ${i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''}`}>
              <div className={`image-reveal relative ${i === 0 ? 'aspect-[4/5] lg:aspect-auto lg:h-full' : 'aspect-[4/5]'}`}>
                <img src={c.img} alt={c.title} className="absolute inset-0 w-full h-full object-cover"/>
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A0E1C]/85 via-[#4A0E1C]/10 to-transparent"/>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="text-[#C8A44D] tracking-[0.35em] text-[10px] uppercase mb-2">{c.tagline}</div>
                  <div className="flex items-end justify-between">
                    <h3 className={`font-serif text-white ${i === 0 ? 'text-5xl md:text-6xl' : 'text-3xl md:text-4xl'}`}>{c.title}</h3>
                    <div className="w-10 h-10 rounded-full border border-[#C8A44D] text-[#C8A44D] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                      <ArrowRight size={16}/>
                    </div>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="manufacturing" className="py-28 md:py-40 px-6 md:px-10 bg-[#4A0E1C] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `url(${IMG.craft1})`, backgroundSize: 'cover' }}/>
      <div className="max-w-[1400px] mx-auto relative">
        <SectionTitle eyebrow="Our Process" title="From Concept to Cabinet" description="Ten deliberate stages. Zero shortcuts. Each piece traceable, certified and finished by hand." light/>
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-16">
          {processSteps.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div key={s.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.06 }} className="relative group">
                <div className="absolute -top-6 -left-2 font-serif text-6xl text-[#C8A44D]/20 group-hover:text-[#C8A44D]/40 transition-colors">{String(i+1).padStart(2, '0')}</div>
                <div className="relative">
                  <div className="w-14 h-14 rounded-full border border-[#C8A44D]/40 flex items-center justify-center text-[#C8A44D] mb-5 group-hover:bg-[#C8A44D]/10 group-hover:border-[#C8A44D] transition-all"><Icon size={22}/></div>
                  <h4 className="font-serif text-white text-2xl mb-2">{s.title}</h4>
                  <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function BeforeAfter() {
  const [pos, setPos] = useState(50)
  const ref = useRef(null)
  const dragging = useRef(false)
  const handle = (clientX) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const p = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(95, Math.max(5, p)))
  }
  useEffect(() => {
    const move = (e) => { if (dragging.current) handle(e.touches ? e.touches[0].clientX : e.clientX) }
    const up = () => { dragging.current = false }
    window.addEventListener('mousemove', move); window.addEventListener('mouseup', up)
    window.addEventListener('touchmove', move); window.addEventListener('touchend', up)
    return () => {
      window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up)
      window.removeEventListener('touchmove', move); window.removeEventListener('touchend', up)
    }
  }, [])
  return (
    <section className="py-28 md:py-40 px-6 md:px-10 bg-[#FAF7F2]">
      <div className="max-w-[1400px] mx-auto">
        <SectionTitle eyebrow="CAD to Gold" title="Where Precision Becomes Poetry" description="Drag to reveal the transformation — from mathematically perfect CAD render to hand-finished gold masterpiece."/>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}
          ref={ref} className="relative mt-16 aspect-[16/9] w-full max-w-5xl mx-auto overflow-hidden select-none cursor-ew-resize shadow-2xl">
          <img src={IMG.craft2} alt="CAD" className="absolute inset-0 w-full h-full object-cover" style={{ filter: 'grayscale(0.3) sepia(0.15)' }}/>
          <div className="absolute top-6 left-6 bg-black/50 backdrop-blur-md text-white px-4 py-2 text-[10px] tracking-[0.4em] uppercase">CAD Model</div>
          <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
            <img src={IMG.p1} alt="Gold" className="absolute inset-0 w-full h-full object-cover"/>
            <div className="absolute top-6 right-6 bg-[#C8A44D] text-[#4A0E1C] px-4 py-2 text-[10px] tracking-[0.4em] uppercase">Finished Gold</div>
          </div>
          <div className="absolute inset-y-0 w-[2px] bg-[#C8A44D] shadow-[0_0_20px_rgba(200,164,77,0.8)]" style={{ left: `${pos}%` }}>
            <div onMouseDown={() => (dragging.current = true)} onTouchStart={() => (dragging.current = true)}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#C8A44D] flex items-center justify-center shadow-2xl cursor-grab active:cursor-grabbing">
              <ChevronLeft size={16} className="text-[#4A0E1C]"/><ChevronRight size={16} className="text-[#4A0E1C]"/>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ProductCard({ p, onEnquire }) {
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="luxury-card group">
      <div className="relative overflow-hidden aspect-square bg-[#FAF7F2]">
        <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#4A0E1C]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"/>
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
          <button className="w-10 h-10 rounded-full bg-white/95 text-[#4A0E1C] flex items-center justify-center hover:bg-[#C8A44D] transition-colors"><Heart size={14}/></button>
          <button className="w-10 h-10 rounded-full bg-white/95 text-[#4A0E1C] flex items-center justify-center hover:bg-[#C8A44D] transition-colors"><Search size={14}/></button>
        </div>
        <div className="absolute bottom-4 left-4 text-[10px] tracking-[0.3em] text-white/90 uppercase">{p.code}</div>
      </div>
      <div className="p-6">
        <h3 className="font-serif text-2xl text-[#222] mb-1">{p.name}</h3>
        <div className="text-[#8D6B3F] text-xs tracking-[0.15em] uppercase mb-4">{p.metal}</div>
        <div className="grid grid-cols-3 gap-2 text-[11px] text-[#222]/70 border-t border-[#C8A44D]/20 pt-4">
          <div><div className="text-[#8D6B3F] uppercase tracking-wider mb-1">Purity</div>{p.purity}</div>
          <div><div className="text-[#8D6B3F] uppercase tracking-wider mb-1">Weight</div>{p.weight}</div>
          <div><div className="text-[#8D6B3F] uppercase tracking-wider mb-1">Stone</div>{p.stone}</div>
        </div>
        <button onClick={() => onEnquire(p)} className="mt-5 w-full flex items-center justify-center gap-2 bg-[#4A0E1C] text-white hover:bg-[#C8A44D] hover:text-[#4A0E1C] py-3 text-[10px] tracking-[0.35em] uppercase transition-all luxury-btn">
          Enquire <ArrowRight size={12}/>
        </button>
      </div>
    </motion.div>
  )
}

function EnquireDialog({ product, onClose }) {
  const [sending, setSending] = useState(false)
  return (
    <Dialog open={!!product} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md bg-[#FAF7F2] border-[#C8A44D]/30">
        <DialogHeader><DialogTitle className="font-serif text-3xl text-[#4A0E1C]">Enquire</DialogTitle></DialogHeader>
        {product && (<div className="text-sm text-[#8D6B3F] mb-2">{product.code} · {product.name}</div>)}
        <form onSubmit={async (e) => {
          e.preventDefault(); setSending(true)
          const fd = new FormData(e.currentTarget)
          const body = Object.fromEntries(fd.entries())
          body.productCode = product?.code
          try {
            const r = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
            if (r.ok) { toast.success('Enquiry sent. We will respond within 24 hours.'); onClose() }
            else toast.error('Failed to send. Try again.')
          } catch { toast.error('Network error.') }
          setSending(false)
        }} className="space-y-3">
          <Input name="name" placeholder="Full name" required className="bg-white"/>
          <Input name="email" type="email" placeholder="Email" required className="bg-white"/>
          <Input name="phone" placeholder="Phone (WhatsApp)" className="bg-white"/>
          <Textarea name="message" placeholder="Tell us more…" rows={3} className="bg-white"/>
          <Button type="submit" disabled={sending} className="w-full bg-[#4A0E1C] hover:bg-[#C8A44D] hover:text-[#4A0E1C] text-white rounded-none tracking-[0.3em] text-xs uppercase h-12 luxury-btn">
            {sending ? 'Sending…' : 'Send Enquiry'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function Products() {
  const [enq, setEnq] = useState(null)
  return (
    <section id="products" className="py-28 md:py-40 px-6 md:px-10 bg-[#FAF7F2]">
      <div className="max-w-[1400px] mx-auto">
        <SectionTitle eyebrow="Featured Pieces" title="A Selection Worth Coveting" description="Individually numbered creations from our latest atelier releases."/>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
          {products.map((p) => <ProductCard key={p.code} p={p} onEnquire={setEnq}/>)}
        </div>
      </div>
      <EnquireDialog product={enq} onClose={() => setEnq(null)}/>
    </section>
  )
}

function CustomDesign() {
  const [sending, setSending] = useState(false)
  return (
    <section id="custom" className="py-28 md:py-40 px-6 md:px-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-fixed" style={{ backgroundImage: `url(${IMG.craft3})` }}/>
      <div className="absolute inset-0 bg-[#4A0E1C]/85"/>
      <div className="max-w-[1400px] mx-auto relative grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-[1px] bg-[#C8A44D]"/>
            <span className="text-[#C8A44D] tracking-[0.4em] text-xs uppercase">Bespoke Atelier</span>
          </div>
          <h2 className="font-serif text-white text-5xl md:text-6xl leading-[1.1]">Commission a piece <em className="gold-gradient-text not-italic">of your own.</em></h2>
          <p className="mt-8 text-white/70 leading-relaxed max-w-lg">Upload inspiration, describe the vision, and our senior designers will translate it into a precision CAD model — then craft it in gold. Every commission is treated as an heirloom.</p>
          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[{n: '48h', l: 'CAD Preview'}, {n: '14d', l: 'Prototype'}, {n: '30d', l: 'Delivery'}].map((s) => (
              <div key={s.l}>
                <div className="font-serif text-4xl gold-gradient-text">{s.n}</div>
                <div className="text-white/60 text-[10px] tracking-[0.3em] uppercase mt-2">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <motion.form initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}
          onSubmit={async (e) => {
            e.preventDefault(); setSending(true)
            const form = e.currentTarget
            const fd = new FormData(form)
            const body = Object.fromEntries(fd.entries())
            try {
              const r = await fetch('/api/custom-design', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
              if (r.ok) { toast.success('Your commission has been received. Our design lead will be in touch shortly.'); form.reset() }
              else toast.error('Something went wrong.')
            } catch { toast.error('Network error.') }
            setSending(false)
          }} className="bg-[#FAF7F2] p-8 md:p-10 shadow-[0_40px_80px_rgba(0,0,0,0.4)]">
          <h3 className="font-serif text-3xl text-[#4A0E1C] mb-2">Custom Design Enquiry</h3>
          <p className="text-sm text-[#8D6B3F] mb-8">Fields marked * are required.</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 md:col-span-1"><Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Name *</Label><Input name="name" required className="mt-2 bg-white border-[#C8A44D]/30 rounded-none"/></div>
            <div className="col-span-2 md:col-span-1"><Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Email *</Label><Input name="email" type="email" required className="mt-2 bg-white border-[#C8A44D]/30 rounded-none"/></div>
            <div className="col-span-2 md:col-span-1"><Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Phone</Label><Input name="phone" className="mt-2 bg-white border-[#C8A44D]/30 rounded-none"/></div>
            <div className="col-span-2 md:col-span-1"><Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Inspiration URL</Label><Input name="inspirationUrl" placeholder="https://…" className="mt-2 bg-white border-[#C8A44D]/30 rounded-none"/></div>
            <div><Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Metal</Label>
              <Select name="metal"><SelectTrigger className="mt-2 bg-white border-[#C8A44D]/30 rounded-none"><SelectValue placeholder="Select"/></SelectTrigger>
                <SelectContent><SelectItem value="Yellow Gold">Yellow Gold</SelectItem><SelectItem value="Rose Gold">Rose Gold</SelectItem><SelectItem value="White Gold">White Gold</SelectItem><SelectItem value="Platinum">Platinum</SelectItem></SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Purity</Label>
              <Select name="purity"><SelectTrigger className="mt-2 bg-white border-[#C8A44D]/30 rounded-none"><SelectValue placeholder="Select"/></SelectTrigger>
                <SelectContent><SelectItem value="14K">14K</SelectItem><SelectItem value="18K">18K</SelectItem><SelectItem value="22K">22K</SelectItem><SelectItem value="24K">24K</SelectItem></SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Stone</Label><Input name="stone" className="mt-2 bg-white border-[#C8A44D]/30 rounded-none"/></div>
            <div><Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Weight</Label><Input name="weight" placeholder="approx grams" className="mt-2 bg-white border-[#C8A44D]/30 rounded-none"/></div>
            <div><Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Budget</Label><Input name="budget" className="mt-2 bg-white border-[#C8A44D]/30 rounded-none"/></div>
            <div><Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Timeline</Label><Input name="timeline" placeholder="e.g. 30 days" className="mt-2 bg-white border-[#C8A44D]/30 rounded-none"/></div>
            <div className="col-span-2"><Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Describe your vision *</Label><Textarea name="message" required rows={4} className="mt-2 bg-white border-[#C8A44D]/30 rounded-none"/></div>
          </div>
          <Button type="submit" disabled={sending} className="mt-8 w-full bg-[#4A0E1C] hover:bg-[#C8A44D] hover:text-[#4A0E1C] text-white h-14 rounded-none tracking-[0.35em] text-xs uppercase luxury-btn">
            {sending ? 'Submitting…' : 'Submit Commission'}
          </Button>
        </motion.form>
      </div>
    </section>
  )
}

function WhyChoose() {
  return (
    <section className="py-28 md:py-40 px-6 md:px-10 bg-[#FAF7F2]">
      <div className="max-w-[1400px] mx-auto">
        <SectionTitle eyebrow="Why CAD CAM House" title="Craftsmanship Beyond Category" description="Six standards that separate a beautiful piece from a truly memorable one."/>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
          {whyChoose.map((w, i) => {
            const Icon = w.icon
            return (
              <motion.div key={w.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.06 }}
                className="luxury-card p-10 group border border-transparent hover:border-[#C8A44D]/30">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4A0E1C] to-[#8D6B3F] flex items-center justify-center text-[#C8A44D] mb-6 group-hover:scale-110 transition-transform duration-500"><Icon size={26}/></div>
                <h3 className="font-serif text-2xl text-[#222] mb-3">{w.title}</h3>
                <p className="text-[#8D6B3F] leading-relaxed text-sm">{w.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const dur = 1800
    const startT = performance.now()
    const step = (t) => {
      const p = Math.min(1, (t - startT) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.floor(eased * value))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, value])
  return <span ref={ref} className="font-serif text-5xl md:text-7xl gold-gradient-text">{n.toLocaleString()}{suffix}</span>
}

function Stats() {
  return (
    <section className="py-24 px-6 md:px-10 bg-[#4A0E1C] border-y border-[#C8A44D]/20">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <Counter value={s.value} suffix={s.suffix}/>
            <div className="text-white/60 text-[10px] tracking-[0.4em] uppercase mt-4">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Testimonials() {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 5500)
    return () => clearInterval(t)
  }, [])
  const t = testimonials[idx]
  return (
    <section className="py-28 md:py-40 px-6 md:px-10 bg-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <SectionTitle eyebrow="Testimonials" title="Voices from Our Atelier"/>
        <div className="mt-20 max-w-3xl mx-auto text-center min-h-[280px]">
          <Quote size={40} className="text-[#C8A44D] mx-auto mb-8" />
          <AnimatePresence mode="wait">
            <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.6 }}>
              <p className="font-serif text-3xl md:text-4xl text-[#222] leading-snug italic">“{t.text}”</p>
              <div className="mt-10">
                <div className="flex justify-center gap-1 mb-3">{[...Array(t.stars)].map((_, i) => <Star key={i} size={14} className="text-[#C8A44D] fill-[#C8A44D]"/>)}</div>
                <div className="font-serif text-xl text-[#4A0E1C]">{t.name}</div>
                <div className="text-xs tracking-[0.3em] text-[#8D6B3F] uppercase mt-1">{t.role}</div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-2 mt-10">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)} className={`h-[2px] transition-all ${i === idx ? 'w-10 bg-[#C8A44D]' : 'w-4 bg-[#C8A44D]/30'}`}/>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function InstaGrid() {
  const grid = [IMG.p1, IMG.p2, IMG.craft1, IMG.p3, IMG.rings, IMG.craft2, IMG.p5, IMG.craft4, IMG.necklaces, IMG.p6]
  return (
    <section className="py-28 md:py-40 px-6 md:px-10 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <SectionTitle eyebrow="@cadcamhouse" title="Follow the Atelier" description="Behind-the-scenes moments from our workshop and finished pieces from around the world."/>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-16">
          {grid.map((src, i) => (
            <motion.a key={i} href="#" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`relative aspect-square overflow-hidden group ${i === 2 ? 'md:col-span-2 md:row-span-2' : ''}`}>
              <img src={src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt=""/>
              <div className="absolute inset-0 bg-[#4A0E1C]/0 group-hover:bg-[#4A0E1C]/60 transition-colors flex items-center justify-center">
                <Instagram size={22} className="text-white opacity-0 group-hover:opacity-100 transition-opacity"/>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="py-28 md:py-40 px-6 md:px-10 bg-[#FAF7F2]">
      <div className="max-w-[1400px] mx-auto">
        <SectionTitle eyebrow="Visit or Write" title="Begin a Conversation"/>
        <div className="mt-20 grid lg:grid-cols-3 gap-6">
          {[
            { icon: MapPin, title: 'Atelier', lines: ['CAD CAM House', 'Diamond Plaza, MI Road', 'Jaipur, Rajasthan 302001'] },
            { icon: Phone, title: 'Direct Line', lines: ['+91 99999 88888', 'Mon–Sat · 10:00 – 19:00'] },
            { icon: Mail, title: 'Correspondence', lines: ['atelier@cadcamhouse.com', 'commissions@cadcamhouse.com'] },
          ].map((c, i) => {
            const Icon = c.icon
            return (
              <motion.div key={c.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.08 }}
                className="luxury-card p-10 text-center">
                <div className="w-14 h-14 rounded-full bg-[#4A0E1C] text-[#C8A44D] mx-auto flex items-center justify-center mb-6"><Icon size={22}/></div>
                <h3 className="font-serif text-2xl text-[#4A0E1C] mb-4">{c.title}</h3>
                {c.lines.map((l) => <div key={l} className="text-sm text-[#8D6B3F] leading-relaxed">{l}</div>)}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#0F0405] text-white/70 pt-24 pb-10 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          <div>
            <div className="font-serif text-3xl gold-gradient-text tracking-widest">CCH</div>
            <div className="text-[10px] tracking-[0.4em] text-[#C8A44D] mt-2">CAD · CAM · HOUSE</div>
            <p className="mt-6 text-sm leading-relaxed">Designed with precision. Crafted in gold. A modern atelier for the world&apos;s most discerning jewellery houses.</p>
          </div>
          {[
            { t: 'Explore', l: ['Collections', 'Products', 'Custom Design', 'CAD Services'] },
            { t: 'Atelier', l: ['About', 'Manufacturing', 'Certifications', 'Careers'] },
            { t: 'Contact', l: ['Book Appointment', 'WhatsApp', 'Wholesale', 'Press'] },
          ].map((c) => (
            <div key={c.t}>
              <div className="text-[#C8A44D] tracking-[0.3em] text-xs uppercase mb-5">{c.t}</div>
              <ul className="space-y-3 text-sm">
                {c.l.map((i) => <li key={i}><a href="#" className="hover:text-[#C8A44D] transition-colors">{i}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-6">
          <div className="text-xs text-white/40">© {new Date().getFullYear()} CAD CAM House. All rights reserved.</div>
          <div className="flex gap-5">
            {[Instagram, Facebook, Twitter].map((I, i) => <a key={i} href="#" className="text-white/60 hover:text-[#C8A44D] transition-colors"><I size={16}/></a>)}
          </div>
        </div>
      </div>
    </footer>
  )
}

function FloatingButtons() {
  return (
    <div className="fixed bottom-8 right-6 md:right-8 z-40 flex flex-col gap-3">
      <a href="https://wa.me/919999988888" target="_blank" rel="noreferrer"
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
        <MessageCircle size={22}/>
      </a>
      <a href="#custom" className="w-14 h-14 rounded-full bg-[#4A0E1C] text-[#C8A44D] flex items-center justify-center shadow-2xl hover:scale-110 hover:bg-[#C8A44D] hover:text-[#4A0E1C] transition-all" title="Request Custom Design">
        <Gem size={20}/>
      </a>
    </div>
  )
}

export default function Home() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1600)
    return () => clearTimeout(t)
  }, [])
  return (
    <main className="min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      <LoadingScreen done={loaded}/>
      <Cursor/>
      <Particles/>
      <Navbar/>
      <Hero/>
      <AnnouncementBar/>
      <Collections/>
      <Process/>
      <BeforeAfter/>
      <Products/>
      <Stats/>
      <CustomDesign/>
      <WhyChoose/>
      <Testimonials/>
      <InstaGrid/>
      <Contact/>
      <Footer/>
      <FloatingButtons/>
    </main>
  )
}
