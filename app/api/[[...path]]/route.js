import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'

const uri = process.env.MONGO_URL
const dbName = process.env.DB_NAME || 'cadcamhouse'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'cadcam2026'
const ADMIN_TOKEN = 'cch-admin-' + (process.env.ADMIN_PASSWORD || 'cadcam2026')

let cachedClient = null
async function getDb() {
  if (cachedClient) {
    try {
      // Verify the cached connection is still alive before reusing it
      await cachedClient.db('admin').command({ ping: 1 })
      return cachedClient.db(dbName)
    } catch (err) {
      // Connection went stale (e.g. "Topology is closed") — drop it and reconnect below
      try { await cachedClient.close() } catch (_) {}
      cachedClient = null
    }
  }
  cachedClient = new MongoClient(uri)
  await cachedClient.connect()
  return cachedClient.db(dbName)
}

function json(data, status = 200) {
  return NextResponse.json(data, { status })
}

function requireAdmin(request) {
  const auth = request.headers.get('authorization') || ''
  const token = auth.replace('Bearer ', '')
  return token === ADMIN_TOKEN
}

const SEED_PRODUCTS = [
  { id: 'p-001', code: 'CCH-R201', name: 'Éclat Solitaire', category: 'Rings', metal: '18K Rose Gold', purity: '18K', weight: 4.2, stone: 'Diamond', price: 185000, featured: true, popularity: 92, img: 'https://images.unsplash.com/photo-1538358485551-54c9925eb500', description: 'A signature solitaire in warm rose gold, engineered on a knife-edge band for maximum brilliance.' },
  { id: 'p-002', code: 'CCH-E118', name: 'Aurora Drop', category: 'Earrings', metal: '22K Yellow Gold', purity: '22K', weight: 6.8, stone: 'Emerald', price: 145000, featured: true, popularity: 88, img: 'https://images.unsplash.com/photo-1652434329242-645c771240ae', description: 'Emerald drops set in a lattice of hand-drawn 22K gold beadwork.' },
  { id: 'p-003', code: 'CCH-N305', name: 'Reverie Chain', category: 'Necklaces', metal: '18K White Gold', purity: '18K', weight: 9.1, stone: 'Sapphire', price: 268000, featured: true, popularity: 95, img: 'https://images.unsplash.com/photo-1612011213731-4d7a4423b783', description: 'A study in modern minimalism — sapphire pendant on a hand-linked white gold chain.' },
  { id: 'p-004', code: 'CCH-B412', name: 'Maison Bangle', category: 'Bangles', metal: '22K Yellow Gold', purity: '22K', weight: 18.4, stone: 'None', price: 210000, featured: true, popularity: 76, img: 'https://images.unsplash.com/photo-1613945408510-0be25b4ebe40', description: 'Kada-inspired 22K bangle, hand-hammered with a satin core and mirror rims.' },
  { id: 'p-005', code: 'CCH-P527', name: 'Étoile Pendant', category: 'Pendants', metal: '18K Rose Gold', purity: '18K', weight: 3.6, stone: 'Ruby', price: 92000, featured: true, popularity: 81, img: 'https://images.unsplash.com/photo-1565817292726-56c96f34355b', description: 'A star-set ruby pendant, wearable heirloom scaled for daily elegance.' },
  { id: 'p-006', code: 'CCH-R608', name: 'Sonnet Halo', category: 'Rings', metal: '18K Yellow Gold', purity: '18K', weight: 5.0, stone: 'Diamond', price: 320000, featured: true, popularity: 97, img: 'https://images.unsplash.com/photo-1601121141418-c1caa10a2a0b', description: 'Halo solitaire in warm yellow gold with a milgrain gallery and cathedral shoulders.' },
  { id: 'p-007', code: 'CCH-R712', name: 'Vielle Signet', category: "Men's", metal: '18K Yellow Gold', purity: '18K', weight: 12.3, stone: 'Onyx', price: 175000, featured: false, popularity: 68, img: 'https://images.unsplash.com/photo-1716511956048-e0532bd9746e', description: 'A tailored signet ring in warm gold with a hand-carved onyx face.' },
  { id: 'p-008', code: 'CCH-N822', name: 'Ariel Choker', category: 'Necklaces', metal: '18K Yellow Gold', purity: '18K', weight: 22.5, stone: 'Diamond', price: 480000, featured: false, popularity: 84, img: 'https://images.unsplash.com/photo-1569397288884-4d43d6738fbd', description: 'Diamond-set choker in yellow gold, articulated to sit flush against the collar.' },
  { id: 'p-009', code: 'CCH-B915', name: 'Silhouette Bracelet', category: 'Bracelets', metal: '18K White Gold', purity: '18K', weight: 11.7, stone: 'Diamond', price: 295000, featured: false, popularity: 79, img: 'https://images.unsplash.com/photo-1651160670627-2896ddf7822f', description: 'Line bracelet with alternating princess and round diamonds in a shared prong setting.' },
  { id: 'p-010', code: 'CCH-E1024', name: 'Cascade Earrings', category: 'Earrings', metal: '22K Yellow Gold', purity: '22K', weight: 8.9, stone: 'Sapphire', price: 168000, featured: false, popularity: 72, img: 'https://images.unsplash.com/photo-1638854254875-a2416fe0fec2', description: 'Cascading sapphire drops on hand-drawn gold links.' },
  { id: 'p-011', code: 'CCH-P1130', name: 'Meridian Pendant', category: 'Pendants', metal: '18K White Gold', purity: '18K', weight: 4.4, stone: 'Diamond', price: 128000, featured: false, popularity: 66, img: 'https://images.unsplash.com/photo-1601121141412-75c39efebac9', description: 'A geometric pendant that catches light from every angle.' },
  { id: 'p-012', code: 'CCH-R1214', name: 'Aventine Band', category: 'Rings', metal: '22K Yellow Gold', purity: '22K', weight: 6.2, stone: 'None', price: 88000, featured: false, popularity: 71, img: 'https://images.unsplash.com/photo-1604327538336-03d8a52d76bb', description: 'A comfort-fit 22K band with a milgrain edge and mirror-polished core.' },
]

const SEED_TESTIMONIALS = [
  { id: 't-1', name: 'Ananya Rathore', role: 'Retailer, Jaipur', text: 'Their CAD accuracy is unmatched. Every piece feels editorial.', stars: 5 },
  { id: 't-2', name: 'Marc Beaumont', role: 'Designer, Paris', text: 'From render to gold, the fidelity is genuinely astonishing.', stars: 5 },
  { id: 't-3', name: 'Priya Sundaram', role: 'Wholesaler, Chennai', text: 'Delivery on schedule, finishing beyond expectation.', stars: 5 },
  { id: 't-4', name: 'David Yun', role: 'Boutique Owner, Singapore', text: 'The CAD to gold consistency is what keeps us returning.', stars: 5 },
]

async function seedIfEmpty(db) {
  const pc = await db.collection('products').countDocuments()
  if (pc === 0) {
    await db.collection('products').insertMany(SEED_PRODUCTS.map(p => ({ ...p, createdAt: new Date().toISOString() })))
  }
  const tc = await db.collection('testimonials').countDocuments()
  if (tc === 0) {
    await db.collection('testimonials').insertMany(SEED_TESTIMONIALS.map(t => ({ ...t, createdAt: new Date().toISOString() })))
  }
}

function clean(arr) { return arr.map(({ _id, ...r }) => r) }

export async function GET(request, ctx) {
  const p = await ctx.params
  const parts = (p?.path) || []
  const route = parts.join('/')
  try {
    if (route === '' || route === 'health') return json({ status: 'ok', service: 'CAD CAM House API' })
    const db = await getDb()
    await seedIfEmpty(db)

    if (route === 'products') {
      const url = new URL(request.url)
      const category = url.searchParams.get('category')
      const purity = url.searchParams.get('purity')
      const stone = url.searchParams.get('stone')
      const q = url.searchParams.get('q')
      const min = parseFloat(url.searchParams.get('min') || '0')
      const max = parseFloat(url.searchParams.get('max') || '99999999')
      const sort = url.searchParams.get('sort') || 'featured'
      const filter = {}
      if (category && category !== 'All') filter.category = category
      if (purity && purity !== 'All') filter.purity = purity
      if (stone && stone !== 'All') filter.stone = stone
      filter.price = { $gte: min, $lte: max }
      if (q) filter.$or = [{ name: { $regex: q, $options: 'i' } }, { code: { $regex: q, $options: 'i' } }, { description: { $regex: q, $options: 'i' } }]
      let cursor = db.collection('products').find(filter)
      if (sort === 'newest') cursor = cursor.sort({ createdAt: -1 })
      else if (sort === 'popular') cursor = cursor.sort({ popularity: -1 })
      else if (sort === 'price-asc') cursor = cursor.sort({ price: 1 })
      else if (sort === 'price-desc') cursor = cursor.sort({ price: -1 })
      else cursor = cursor.sort({ featured: -1, popularity: -1 })
      const items = await cursor.limit(200).toArray()
      return json({ products: clean(items) })
    }

    if (route.startsWith('products/')) {
      const id = parts[1]
      const item = await db.collection('products').findOne({ id })
      if (!item) return json({ error: 'Not found' }, 404)
      const { _id, ...clean_ } = item
      return json({ product: clean_ })
    }

    if (route === 'testimonials') {
      const items = await db.collection('testimonials').find({}).sort({ createdAt: -1 }).toArray()
      return json({ testimonials: clean(items) })
    }

    if (route === 'enquiries') {
      if (!requireAdmin(request)) return json({ error: 'Unauthorized' }, 401)
      const items = await db.collection('enquiries').find({}).sort({ createdAt: -1 }).limit(500).toArray()
      return json({ enquiries: clean(items) })
    }

    if (route === 'admin/stats') {
      if (!requireAdmin(request)) return json({ error: 'Unauthorized' }, 401)
      const [products, enquiries, testimonials] = await Promise.all([
        db.collection('products').countDocuments(),
        db.collection('enquiries').countDocuments(),
        db.collection('testimonials').countDocuments(),
      ])
      return json({ products, enquiries, testimonials })
    }

    return json({ error: 'Not found' }, 404)
  } catch (err) {
    return json({ error: err.message }, 500)
  }
}

export async function POST(request, ctx) {
  const p = await ctx.params
  const parts = (p?.path) || []
  const route = parts.join('/')
  try {
    const db = await getDb()
    const body = await request.json().catch(() => ({}))

    if (route === 'admin/login') {
      if (body.password === ADMIN_PASSWORD) return json({ token: ADMIN_TOKEN })
      return json({ error: 'Invalid password' }, 401)
    }

    if (route === 'enquiries' || route === 'custom-design') {
      const doc = {
        id: uuidv4(),
        type: route === 'custom-design' ? 'custom-design' : (body.type || 'general'),
        status: 'new',
        name: body.name || '', email: body.email || '', phone: body.phone || '',
        metal: body.metal || '', purity: body.purity || '', stone: body.stone || '',
        weight: body.weight || '', budget: body.budget || '', timeline: body.timeline || '',
        message: body.message || '', inspirationUrl: body.inspirationUrl || '',
        productCode: body.productCode || '',
        createdAt: new Date().toISOString(),
      }
      await db.collection('enquiries').insertOne(doc)
      const { _id, ...c } = doc
      return json({ success: true, enquiry: c })
    }

    if (route === 'newsletter') {
      await db.collection('newsletter').insertOne({ id: uuidv4(), email: body.email, createdAt: new Date().toISOString() })
      return json({ success: true })
    }

    if (route === 'products') {
      if (!requireAdmin(request)) return json({ error: 'Unauthorized' }, 401)
      const doc = { id: uuidv4(), createdAt: new Date().toISOString(), popularity: 50, featured: false, ...body }
      await db.collection('products').insertOne(doc)
      const { _id, ...c } = doc
      return json({ success: true, product: c })
    }

    if (route === 'testimonials') {
      if (!requireAdmin(request)) return json({ error: 'Unauthorized' }, 401)
      const doc = { id: uuidv4(), createdAt: new Date().toISOString(), stars: 5, ...body }
      await db.collection('testimonials').insertOne(doc)
      const { _id, ...c } = doc
      return json({ success: true, testimonial: c })
    }

    return json({ error: 'Not found' }, 404)
  } catch (err) {
    return json({ error: err.message }, 500)
  }
}

export async function PUT(request, ctx) {
  const p = await ctx.params
  const parts = (p?.path) || []
  try {
    if (!requireAdmin(request)) return json({ error: 'Unauthorized' }, 401)
    const db = await getDb()
    const body = await request.json().catch(() => ({}))
    const [col, id] = parts
    if (!['products', 'testimonials', 'enquiries'].includes(col) || !id) return json({ error: 'Not found' }, 404)
    const { _id, id: _skip, ...updates } = body
    await db.collection(col).updateOne({ id }, { $set: updates })
    return json({ success: true })
  } catch (err) {
    return json({ error: err.message }, 500)
  }
}

export async function DELETE(request, ctx) {
  const p = await ctx.params
  const parts = (p?.path) || []
  try {
    if (!requireAdmin(request)) return json({ error: 'Unauthorized' }, 401)
    const db = await getDb()
    const [col, id] = parts
    if (!['products', 'testimonials', 'enquiries'].includes(col) || !id) return json({ error: 'Not found' }, 404)
    await db.collection(col).deleteOne({ id })
    return json({ success: true })
  } catch (err) {
    return json({ error: err.message }, 500)
  }
}
