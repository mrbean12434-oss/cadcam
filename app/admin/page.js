'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { toast } from 'sonner'
import {
  LayoutDashboard, Package, MessageSquare, Star, LogOut, Plus, Trash2, Edit3,
  Search, ArrowLeft, Mail, Phone, Loader2, Save, X, Home
} from 'lucide-react'

const TOKEN_KEY = 'cch_admin_token'

function useAuth() {
  const [token, setToken] = useState(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setToken(localStorage.getItem(TOKEN_KEY))
    setReady(true)
  }, [])
  const login = (t) => { localStorage.setItem(TOKEN_KEY, t); setToken(t) }
  const logout = () => { localStorage.removeItem(TOKEN_KEY); setToken(null) }
  return { token, ready, login, logout }
}

async function api(path, { token, method = 'GET', body } = {}) {
  const r = await fetch('/api/' + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(j.error || 'Request failed')
  return j
}

/* =================== LOGIN =================== */
function LoginScreen({ onLogin }) {
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault(); setBusy(true)
    try {
      const j = await api('admin/login', { method: 'POST', body: { password } })
      onLogin(j.token)
      toast.success('Welcome back.')
    } catch (e) { toast.error(e.message) }
    setBusy(false)
  }
  return (
    <div className="min-h-screen bg-[#0F0405] flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06] bg-cover" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1573408301185-9146fe634ad0)` }}/>
      <motion.form initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        onSubmit={submit} className="relative bg-[#FAF7F2] p-10 w-full max-w-md shadow-2xl">
        <div className="text-center mb-8">
          <div className="font-serif text-4xl gold-gradient-text tracking-widest">CCH</div>
          <div className="text-[10px] tracking-[0.4em] text-[#8D6B3F] mt-2">ADMIN · ATELIER</div>
        </div>
        <h1 className="font-serif text-3xl text-[#4A0E1C] mb-2 text-center">Sign in</h1>
        <p className="text-sm text-[#8D6B3F] mb-8 text-center">Enter your admin passphrase to continue.</p>
        <Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Password</Label>
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
          className="mt-2 mb-6 bg-white border-[#C8A44D]/40 rounded-none h-12" required autoFocus/>
        <Button type="submit" disabled={busy}
          className="w-full bg-[#4A0E1C] hover:bg-[#C8A44D] hover:text-[#4A0E1C] text-white h-12 rounded-none tracking-[0.35em] text-xs uppercase luxury-btn">
          {busy ? <Loader2 className="animate-spin" size={16}/> : 'Enter Atelier'}
        </Button>
        <Link href="/" className="mt-6 text-xs tracking-[0.3em] uppercase text-[#8D6B3F] hover:text-[#4A0E1C] flex items-center justify-center gap-2">
          <ArrowLeft size={12}/> Return to Site
        </Link>
      </motion.form>
    </div>
  )
}

/* =================== DASHBOARD =================== */
function Dashboard({ token, onLogout }) {
  const [tab, setTab] = useState('overview')
  const [stats, setStats] = useState({ products: 0, enquiries: 0, testimonials: 0 })

  useEffect(() => {
    api('admin/stats', { token }).then(setStats).catch(() => {})
  }, [token, tab])

  const nav = [
    { k: 'overview', label: 'Overview', icon: LayoutDashboard },
    { k: 'products', label: 'Products', icon: Package },
    { k: 'enquiries', label: 'Enquiries', icon: MessageSquare },
    { k: 'testimonials', label: 'Testimonials', icon: Star },
  ]

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#4A0E1C] text-white flex flex-col min-h-screen sticky top-0">
        <div className="p-8 border-b border-white/10">
          <div className="font-serif text-3xl gold-gradient-text tracking-widest">CCH</div>
          <div className="text-[10px] tracking-[0.4em] text-[#C8A44D] mt-1">ADMIN · ATELIER</div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {nav.map(n => {
            const Icon = n.icon
            const active = tab === n.k
            return (
              <button key={n.k} onClick={() => setTab(n.k)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm tracking-widest uppercase text-xs transition-all ${active ? 'bg-[#C8A44D] text-[#4A0E1C]' : 'text-white/70 hover:text-white hover:bg-white/5'}`}>
                <Icon size={16}/> {n.label}
              </button>
            )
          })}
        </nav>
        <div className="p-4 border-t border-white/10 space-y-2">
          <Link href="/" className="w-full flex items-center gap-3 px-4 py-2 text-xs tracking-widest uppercase text-white/60 hover:text-[#C8A44D]">
            <Home size={14}/> Site
          </Link>
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2 text-xs tracking-widest uppercase text-white/60 hover:text-[#C8A44D]">
            <LogOut size={14}/> Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0">
        <header className="border-b border-[#C8A44D]/20 bg-white/60 backdrop-blur-md sticky top-0 z-10">
          <div className="px-10 py-6 flex items-center justify-between">
            <div>
              <h1 className="font-serif text-3xl text-[#4A0E1C] capitalize">{tab}</h1>
              <div className="text-xs tracking-[0.3em] uppercase text-[#8D6B3F] mt-1">CAD CAM House · Control Panel</div>
            </div>
            <div className="text-xs text-[#8D6B3F]">
              {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </div>
        </header>

        <div className="p-10">
          {tab === 'overview' && <Overview stats={stats}/>}
          {tab === 'products' && <ProductsAdmin token={token}/>}
          {tab === 'enquiries' && <EnquiriesAdmin token={token}/>}
          {tab === 'testimonials' && <TestimonialsAdmin token={token}/>}
        </div>
      </main>
    </div>
  )
}

/* =================== OVERVIEW =================== */
function Overview({ stats }) {
  const cards = [
    { label: 'Products', value: stats.products, icon: Package, color: '#4A0E1C' },
    { label: 'Enquiries', value: stats.enquiries, icon: MessageSquare, color: '#C8A44D' },
    { label: 'Testimonials', value: stats.testimonials, icon: Star, color: '#8D6B3F' },
  ]
  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((c, i) => {
          const Icon = c.icon
          return (
            <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="luxury-card p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="text-xs tracking-[0.3em] uppercase text-[#8D6B3F]">{c.label}</div>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white" style={{ background: c.color }}>
                  <Icon size={16}/>
                </div>
              </div>
              <div className="font-serif text-6xl gold-gradient-text">{c.value}</div>
            </motion.div>
          )
        })}
      </div>

      <div className="luxury-card p-8">
        <h3 className="font-serif text-2xl text-[#4A0E1C] mb-2">Welcome back to the Atelier</h3>
        <p className="text-[#8D6B3F] text-sm leading-relaxed max-w-2xl">
          Manage the entire CAD CAM House catalogue, review incoming commissions, and curate testimonials —
          all from a single, refined control panel. Use the navigation to dive into each section.
        </p>
      </div>
    </div>
  )
}

/* =================== PRODUCTS =================== */
const EMPTY_PRODUCT = {
  code: '', name: '', category: 'Rings', metal: '18K Yellow Gold', purity: '18K',
  weight: 0, stone: 'Diamond', price: 0, featured: false, popularity: 50,
  img: '', description: ''
}

function ProductsAdmin({ token }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [q, setQ] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const j = await api('products?sort=newest', { token })
      setItems(j.products || [])
    } catch (e) { toast.error(e.message) }
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  const save = async (product) => {
    try {
      if (product.id) await api(`products/${product.id}`, { token, method: 'PUT', body: product })
      else await api('products', { token, method: 'POST', body: product })
      toast.success('Saved')
      setEditing(null); load()
    } catch (e) { toast.error(e.message) }
  }

  const remove = async (id) => {
    if (!confirm('Delete this product?')) return
    try {
      await api(`products/${id}`, { token, method: 'DELETE' })
      toast.success('Deleted'); load()
    } catch (e) { toast.error(e.message) }
  }

  const filtered = items.filter(p => !q || (p.name + ' ' + p.code).toLowerCase().includes(q.toLowerCase()))

  return (
    <div>
      <div className="flex flex-wrap gap-4 items-center justify-between mb-8">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8D6B3F]"/>
          <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search products…" className="pl-11 bg-white rounded-none border-[#C8A44D]/30"/>
        </div>
        <Button onClick={() => setEditing({ ...EMPTY_PRODUCT })} className="bg-[#4A0E1C] hover:bg-[#C8A44D] hover:text-[#4A0E1C] text-white rounded-none tracking-[0.3em] text-xs uppercase h-11">
          <Plus size={14} className="mr-2"/> New Product
        </Button>
      </div>

      {loading ? <div className="text-center text-[#8D6B3F] py-20">Loading…</div> : (
        <div className="luxury-card overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#4A0E1C] text-white">
              <tr>
                {['', 'Code', 'Name', 'Category', 'Metal', 'Weight', 'Price', 'Featured', ''].map((h, i) => (
                  <th key={i} className="p-4 text-left text-[10px] tracking-[0.3em] uppercase font-normal">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="border-b border-[#C8A44D]/10 hover:bg-[#FAF7F2]/50 transition-colors">
                  <td className="p-3"><img src={p.img} className="w-12 h-12 object-cover" alt=""/></td>
                  <td className="p-4 text-xs tracking-widest uppercase text-[#8D6B3F]">{p.code}</td>
                  <td className="p-4 font-serif text-lg text-[#4A0E1C]">{p.name}</td>
                  <td className="p-4 text-sm">{p.category}</td>
                  <td className="p-4 text-sm">{p.metal}</td>
                  <td className="p-4 text-sm">{p.weight}g</td>
                  <td className="p-4 text-sm font-medium">₹{Number(p.price).toLocaleString()}</td>
                  <td className="p-4">
                    {p.featured ? <span className="bg-[#C8A44D] text-[#4A0E1C] text-[9px] tracking-[0.3em] uppercase px-2 py-1">Yes</span> : <span className="text-[#8D6B3F] text-xs">—</span>}
                  </td>
                  <td className="p-4 flex gap-2">
                    <button onClick={() => setEditing(p)} className="text-[#4A0E1C] hover:text-[#C8A44D]"><Edit3 size={14}/></button>
                    <button onClick={() => remove(p.id)} className="text-[#4A0E1C] hover:text-red-600"><Trash2 size={14}/></button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={9} className="p-10 text-center text-[#8D6B3F]">No products match.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      <ProductEditor product={editing} onClose={() => setEditing(null)} onSave={save}/>
    </div>
  )
}

function ProductEditor({ product, onClose, onSave }) {
  const [form, setForm] = useState(product || EMPTY_PRODUCT)
  useEffect(() => { setForm(product || EMPTY_PRODUCT) }, [product])
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  if (!product) return null
  const fields = [
    ['code', 'Code'], ['name', 'Name'], ['category', 'Category'], ['metal', 'Metal'],
    ['purity', 'Purity'], ['stone', 'Stone'], ['weight', 'Weight (g)', 'number'], ['price', 'Price (₹)', 'number'],
    ['popularity', 'Popularity (0-100)', 'number'],
  ]
  return (
    <Dialog open={!!product} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl bg-[#FAF7F2] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl text-[#4A0E1C]">{form.id ? 'Edit Product' : 'New Product'}</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4 mt-4">
          {fields.map(([k, label, type]) => (
            <div key={k}>
              <Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">{label}</Label>
              <Input type={type || 'text'} value={form[k] ?? ''} onChange={(e) => set(k, type === 'number' ? Number(e.target.value) : e.target.value)}
                className="mt-2 bg-white rounded-none border-[#C8A44D]/30"/>
            </div>
          ))}
          <div className="col-span-2">
            <Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Image URL</Label>
            <Input value={form.img} onChange={(e) => set('img', e.target.value)} className="mt-2 bg-white rounded-none border-[#C8A44D]/30"/>
          </div>
          <div className="col-span-2">
            <Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Description</Label>
            <Textarea value={form.description} rows={4} onChange={(e) => set('description', e.target.value)} className="mt-2 bg-white rounded-none border-[#C8A44D]/30"/>
          </div>
          <label className="col-span-2 flex items-center gap-3 text-sm text-[#4A0E1C]">
            <input type="checkbox" checked={!!form.featured} onChange={(e) => set('featured', e.target.checked)}
              className="w-5 h-5 accent-[#C8A44D]"/>
            Mark as Featured
          </label>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <Button variant="outline" onClick={onClose} className="rounded-none border-[#4A0E1C] text-[#4A0E1C]">Cancel</Button>
          <Button onClick={() => onSave(form)} className="bg-[#4A0E1C] hover:bg-[#C8A44D] hover:text-[#4A0E1C] text-white rounded-none tracking-[0.3em] text-xs uppercase">
            <Save size={14} className="mr-2"/> Save
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/* =================== ENQUIRIES =================== */
function EnquiriesAdmin({ token }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('all')

  const load = async () => {
    setLoading(true)
    try {
      const j = await api('enquiries', { token })
      setItems(j.enquiries || [])
    } catch (e) { toast.error(e.message) }
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  const remove = async (id) => {
    if (!confirm('Delete this enquiry?')) return
    try {
      await api(`enquiries/${id}`, { token, method: 'DELETE' })
      toast.success('Deleted'); setSelected(null); load()
    } catch (e) { toast.error(e.message) }
  }

  const filtered = items.filter(i => filter === 'all' || i.type === filter)

  return (
    <div>
      <div className="flex gap-2 mb-6">
        {[
          { k: 'all', l: 'All' },
          { k: 'custom-design', l: 'Custom Design' },
          { k: 'product-enquiry', l: 'Product' },
          { k: 'general', l: 'General' },
        ].map(f => (
          <button key={f.k} onClick={() => setFilter(f.k)}
            className={`px-4 py-2 text-[10px] tracking-[0.3em] uppercase transition-all ${filter === f.k ? 'bg-[#4A0E1C] text-white' : 'bg-white text-[#4A0E1C] hover:bg-[#C8A44D]/20'}`}>
            {f.l}
          </button>
        ))}
      </div>

      {loading ? <div className="text-center text-[#8D6B3F] py-20">Loading…</div> : (
        <div className="grid lg:grid-cols-[1fr,400px] gap-6">
          <div className="luxury-card overflow-hidden">
            <table className="w-full">
              <thead className="bg-[#4A0E1C] text-white">
                <tr>
                  {['Type', 'Name', 'Contact', 'Received'].map(h => (
                    <th key={h} className="p-4 text-left text-[10px] tracking-[0.3em] uppercase font-normal">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(e => (
                  <tr key={e.id} onClick={() => setSelected(e)}
                    className={`border-b border-[#C8A44D]/10 cursor-pointer transition-colors ${selected?.id === e.id ? 'bg-[#C8A44D]/10' : 'hover:bg-[#FAF7F2]/50'}`}>
                    <td className="p-4">
                      <span className="text-[9px] tracking-[0.3em] uppercase bg-[#4A0E1C]/10 text-[#4A0E1C] px-2 py-1">{e.type}</span>
                    </td>
                    <td className="p-4 font-serif text-lg text-[#4A0E1C]">{e.name || '—'}</td>
                    <td className="p-4 text-xs text-[#8D6B3F]">{e.email}<br/>{e.phone}</td>
                    <td className="p-4 text-xs text-[#8D6B3F]">{new Date(e.createdAt).toLocaleString('en-GB')}</td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan={4} className="p-10 text-center text-[#8D6B3F]">No enquiries yet.</td></tr>}
              </tbody>
            </table>
          </div>

          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div key={selected.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                className="luxury-card p-8 h-fit sticky top-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="text-[10px] tracking-[0.3em] uppercase text-[#8D6B3F]">{selected.type}</div>
                    <h3 className="font-serif text-3xl text-[#4A0E1C] mt-1">{selected.name || 'Anonymous'}</h3>
                  </div>
                  <button onClick={() => setSelected(null)} className="text-[#8D6B3F] hover:text-[#4A0E1C]"><X size={18}/></button>
                </div>
                <div className="space-y-3 mb-6 text-sm">
                  {selected.email && <div className="flex items-center gap-2 text-[#4A0E1C]"><Mail size={14}/> <a href={`mailto:${selected.email}`} className="hover:underline">{selected.email}</a></div>}
                  {selected.phone && <div className="flex items-center gap-2 text-[#4A0E1C]"><Phone size={14}/> <a href={`https://wa.me/${selected.phone.replace(/\D/g, '')}`} target="_blank" className="hover:underline">{selected.phone}</a></div>}
                </div>
                <div className="grid grid-cols-2 gap-3 mb-6 text-xs pb-6 border-b border-[#C8A44D]/20">
                  {[
                    ['Product', selected.productCode],
                    ['Metal', selected.metal], ['Purity', selected.purity], ['Stone', selected.stone],
                    ['Weight', selected.weight], ['Budget', selected.budget], ['Timeline', selected.timeline],
                  ].filter(([_, v]) => v).map(([k, v]) => (
                    <div key={k}>
                      <div className="text-[9px] tracking-[0.3em] uppercase text-[#8D6B3F] mb-1">{k}</div>
                      <div className="text-[#222]">{v}</div>
                    </div>
                  ))}
                </div>
                {selected.message && (
                  <div className="mb-6">
                    <div className="text-[9px] tracking-[0.3em] uppercase text-[#8D6B3F] mb-2">Message</div>
                    <p className="text-sm text-[#222] leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                  </div>
                )}
                {selected.inspirationUrl && (
                  <a href={selected.inspirationUrl} target="_blank" rel="noreferrer" className="text-xs text-[#C8A44D] hover:underline break-all block mb-6">
                    Inspiration: {selected.inspirationUrl}
                  </a>
                )}
                <div className="text-[10px] text-[#8D6B3F] mb-6">Received {new Date(selected.createdAt).toLocaleString('en-GB')}</div>
                <button onClick={() => remove(selected.id)} className="w-full flex items-center justify-center gap-2 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white py-3 text-[10px] tracking-[0.35em] uppercase transition-all">
                  <Trash2 size={14}/> Delete
                </button>
              </motion.div>
            ) : (
              <div className="luxury-card p-10 h-fit text-center text-[#8D6B3F]">
                <MessageSquare size={32} className="mx-auto mb-4 text-[#C8A44D]"/>
                Select an enquiry to view details.
              </div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}

/* =================== TESTIMONIALS =================== */
const EMPTY_T = { name: '', role: '', text: '', stars: 5 }

function TestimonialsAdmin({ token }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)

  const load = async () => {
    setLoading(true)
    try {
      const j = await api('testimonials', { token })
      setItems(j.testimonials || [])
    } catch (e) { toast.error(e.message) }
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  const save = async (t) => {
    try {
      if (t.id) await api(`testimonials/${t.id}`, { token, method: 'PUT', body: t })
      else await api('testimonials', { token, method: 'POST', body: t })
      toast.success('Saved'); setEditing(null); load()
    } catch (e) { toast.error(e.message) }
  }

  const remove = async (id) => {
    if (!confirm('Delete this testimonial?')) return
    try {
      await api(`testimonials/${id}`, { token, method: 'DELETE' })
      toast.success('Deleted'); load()
    } catch (e) { toast.error(e.message) }
  }

  return (
    <div>
      <div className="flex justify-end mb-6">
        <Button onClick={() => setEditing({ ...EMPTY_T })} className="bg-[#4A0E1C] hover:bg-[#C8A44D] hover:text-[#4A0E1C] text-white rounded-none tracking-[0.3em] text-xs uppercase h-11">
          <Plus size={14} className="mr-2"/> New Testimonial
        </Button>
      </div>

      {loading ? <div className="text-center text-[#8D6B3F] py-20">Loading…</div> : (
        <div className="grid md:grid-cols-2 gap-6">
          {items.map(t => (
            <div key={t.id} className="luxury-card p-8 relative group">
              <div className="flex gap-1 mb-4">
                {[...Array(t.stars || 5)].map((_, i) => <Star key={i} size={12} className="text-[#C8A44D] fill-[#C8A44D]"/>)}
              </div>
              <p className="font-serif text-lg text-[#222] italic leading-relaxed mb-6">"{t.text}"</p>
              <div>
                <div className="font-serif text-xl text-[#4A0E1C]">{t.name}</div>
                <div className="text-xs tracking-[0.3em] uppercase text-[#8D6B3F] mt-1">{t.role}</div>
              </div>
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setEditing(t)} className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-[#4A0E1C] hover:bg-[#C8A44D]"><Edit3 size={12}/></button>
                <button onClick={() => remove(t.id)} className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-red-600 hover:bg-red-600 hover:text-white"><Trash2 size={12}/></button>
              </div>
            </div>
          ))}
          {items.length === 0 && <div className="col-span-2 text-center text-[#8D6B3F] py-16">No testimonials yet.</div>}
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="bg-[#FAF7F2] max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif text-3xl text-[#4A0E1C]">{editing?.id ? 'Edit' : 'New'} Testimonial</DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="space-y-4 mt-4">
              <div>
                <Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Name</Label>
                <Input value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value })} className="mt-2 bg-white rounded-none border-[#C8A44D]/30"/>
              </div>
              <div>
                <Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Role</Label>
                <Input value={editing.role} onChange={e => setEditing({ ...editing, role: e.target.value })} className="mt-2 bg-white rounded-none border-[#C8A44D]/30"/>
              </div>
              <div>
                <Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Stars (1–5)</Label>
                <Input type="number" min={1} max={5} value={editing.stars} onChange={e => setEditing({ ...editing, stars: Number(e.target.value) })} className="mt-2 bg-white rounded-none border-[#C8A44D]/30"/>
              </div>
              <div>
                <Label className="text-xs tracking-widest uppercase text-[#8D6B3F]">Quote</Label>
                <Textarea value={editing.text} rows={4} onChange={e => setEditing({ ...editing, text: e.target.value })} className="mt-2 bg-white rounded-none border-[#C8A44D]/30"/>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setEditing(null)} className="rounded-none border-[#4A0E1C] text-[#4A0E1C]">Cancel</Button>
                <Button onClick={() => save(editing)} className="bg-[#4A0E1C] hover:bg-[#C8A44D] hover:text-[#4A0E1C] text-white rounded-none tracking-[0.3em] text-xs uppercase">
                  <Save size={14} className="mr-2"/> Save
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

/* =================== ROOT =================== */
export default function AdminPage() {
  const { token, ready, login, logout } = useAuth()
  if (!ready) return <div className="min-h-screen bg-[#0F0405]"/>
  if (!token) return <LoginScreen onLogin={login}/>
  return <Dashboard token={token} onLogout={logout}/>
}
