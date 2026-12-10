import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PRODUCTS, inr, type Product } from '../data'
import { lineTotal, useStore } from '../store'
import { Art } from './Art'

const slide = { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' }, transition: { type: 'spring' as const, damping: 32, stiffness: 300 } }
const fadeScrim = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }

function Scrim() {
  const setPanel = useStore((s) => s.setPanel)
  return <motion.div className="scrim" {...fadeScrim} onClick={() => setPanel('none')} />
}

function Head({ title }: { title: string }) {
  const setPanel = useStore((s) => s.setPanel)
  return (
    <div className="drawer-head">
      <h3>{title}</h3>
      <button className="icon-btn" aria-label="Close" onClick={() => setPanel('none')}>✕</button>
    </div>
  )
}

function Cart() {
  const { cart, setQty, setPanel } = useStore()
  const total = cart.reduce((a, l) => a + lineTotal(l), 0)
  const left = Math.max(0, 999 - total)
  return (
    <motion.aside className="drawer" {...slide} aria-label="Shopping cart">
      <Head title={`Your cart (${cart.reduce((a, l) => a + l.qty, 0)})`} />
      <div className="drawer-body">
        <div className="free-ship">
          {left > 0 ? `Add ${inr(left)} more for free delivery` : 'Free delivery unlocked'}
          <i><b style={{ width: `${Math.min(100, (total / 999) * 100)}%` }} /></i>
        </div>
        {cart.length === 0 && <p className="soft" style={{ padding: '40px 0', textAlign: 'center' }}>Your cart is empty. Add a treat to get started.</p>}
        {cart.map((l) => (
          <div className="line" key={l.product.id + l.size}>
            <Art kind={l.product.kind} tone={l.product.tone} />
            <div>
              <div className="row"><b>{l.product.name}</b><span>{inr(lineTotal(l))}</span></div>
              <small className="soft">{l.size}{l.autoship ? ' · Autoship every 30 days (10% off)' : ''}</small>
              <div className="row" style={{ marginTop: 8 }}>
                <div className="qty">
                  <button aria-label="Decrease" onClick={() => setQty(l.product.id, l.size, l.qty - 1)}>−</button>
                  <span>{l.qty}</span>
                  <button aria-label="Increase" onClick={() => setQty(l.product.id, l.size, l.qty + 1)}>+</button>
                </div>
                <button className="soft" style={{ fontSize: 13, textDecoration: 'underline' }} onClick={() => setQty(l.product.id, l.size, 0)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="drawer-foot">
        <div className="row"><span>Subtotal</span><b style={{ fontSize: 22 }}>{inr(total)}</b></div>
        <button className="btn primary block" disabled={!cart.length} onClick={() => setPanel('checkout')}>Checkout as guest</button>
        <small className="soft" style={{ textAlign: 'center' }}>No account needed. UPI, cards, wallets and cash on delivery.</small>
      </div>
    </motion.aside>
  )
}

function Checkout() {
  const { cart, clear, setPanel, addPoints } = useStore()
  const [pay, setPay] = useState('UPI')
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const total = cart.reduce((a, l) => a + lineTotal(l), 0)
  const valid = form.name.trim() && /^\d{10}$/.test(form.phone) && form.address.trim()
  const place = () => {
    addPoints(Math.round(total / 10))
    clear()
    setDone(true)
  }
  return (
    <motion.aside className="drawer" {...slide} aria-label="Checkout">
      <Head title={done ? 'Order placed' : 'Checkout'} />
      <div className="drawer-body">
        {done ? (
          <>
            <p className="display" style={{ fontSize: 44 }}>Thank you, {form.name.split(' ')[0]}.</p>
            <p className="soft">Your order is confirmed and your pet's treats are on the way. You earned loyalty points too.</p>
            <button className="btn primary" onClick={() => setPanel('track')}>Track my order</button>
          </>
        ) : (
          <>
            <label className="field">Full name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" /></label>
            <label className="field">Mobile number<input inputMode="numeric" maxLength={10} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })} placeholder="10 digits" autoComplete="tel" /></label>
            <label className="field">Delivery address<input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} autoComplete="street-address" /></label>
            <div className="field">Payment</div>
            <div className="pay">
              {['UPI', 'Card', 'Wallet', 'Cash on delivery'].map((p) => (
                <button key={p} className={pay === p ? 'on' : ''} onClick={() => setPay(p)}>{p}</button>
              ))}
            </div>
          </>
        )}
      </div>
      {!done && (
        <div className="drawer-foot">
          <div className="row"><span>Total</span><b style={{ fontSize: 22 }}>{inr(total)}</b></div>
          <button className="btn primary block" disabled={!valid || !cart.length} onClick={place}>Place order</button>
          {!valid && <small className="soft" style={{ textAlign: 'center' }}>Enter your name, a 10-digit mobile number and an address.</small>}
        </div>
      )}
    </motion.aside>
  )
}

const SUGGEST = ['itchy skin', 'puppy', 'hairball', 'senior joints', 'aquarium']

function Search() {
  const { setPanel, openProduct } = useStore()
  const [q, setQ] = useState('')
  const results = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return []
    return PRODUCTS.filter((p) => [p.name, p.brand, p.pet, p.diet, p.life, ...p.tags].join(' ').toLowerCase().includes(t)).slice(0, 6)
  }, [q])
  const go = (p: Product) => { setPanel('none'); openProduct(p) }
  return (
    <motion.div className="search-box" initial={{ opacity: 0, y: -20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20 }} role="dialog" aria-label="Search">
      <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search food, toys, or a symptom like “itchy skin”" aria-label="Search products" />
      <div className="results">
        {results.map((p) => (
          <button key={p.id} className="result" onClick={() => go(p)}>
            <Art kind={p.kind} tone={p.tone} />
            <span><b>{p.name}</b><br /><small className="soft">{p.pet} · {p.brand}</small></span>
            <b>{inr(p.price)}</b>
          </button>
        ))}
        {q && !results.length && <p className="soft" style={{ padding: 20 }}>Nothing found for “{q}”. Try a pet type, a brand or a symptom.</p>}
      </div>
      {!q && (
        <div className="suggest">
          {SUGGEST.map((s) => <button key={s} className="chip" onClick={() => setQ(s)}>{s}</button>)}
        </div>
      )}
    </motion.div>
  )
}

const STEPS = ['Order confirmed', 'Packed with love', 'Out for delivery', 'Delivered']

function Track() {
  const [n, setN] = useState(1)
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v < 3 ? v + 1 : v)), 2200)
    return () => clearInterval(t)
  }, [])
  return (
    <motion.aside className="drawer" {...slide} aria-label="Order tracking">
      <Head title="Track your order" />
      <div className="drawer-body">
        <p className="soft">Order BBG-48213 · arriving tomorrow by 7 pm</p>
        <div className="track">
          {STEPS.map((s, i) => (
            <div key={s} className={`step ${i < n ? 'done' : ''} ${i === n ? 'now' : ''}`}>
              <span className="dot">{i < n ? '✓' : ''}</span>
              <div><b>{s}</b><br /><small className="soft">{i < n ? 'Done' : i === n ? 'In progress' : 'Coming up'}</small></div>
            </div>
          ))}
        </div>
      </div>
    </motion.aside>
  )
}

function Chat() {
  const [msgs, setMsgs] = useState<{ me: boolean; t: string }[]>([{ me: false, t: 'Hi, I am Bena. Ask me about sizes, food or an urgent product question.' }])
  const [v, setV] = useState('')
  const send = () => {
    if (!v.trim()) return
    const q = v
    setMsgs((m) => [...m, { me: true, t: q }])
    setV('')
    setTimeout(() => setMsgs((m) => [...m, { me: false, t: 'Thanks. A Little Snouts pet expert will reply on WhatsApp within a few minutes.' }]), 700)
  }
  return (
    <motion.aside className="drawer" {...slide} aria-label="Live chat">
      <Head title="Chat with us" />
      <div className="drawer-body"><div className="bubbles">{msgs.map((m, i) => <div key={i} className={`bubble ${m.me ? 'me' : 'bot'}`}>{m.t}</div>)}</div></div>
      <div className="drawer-foot">
        <div className="news" style={{ maxWidth: 'none' }}>
          <input style={{ background: '#fff', color: 'var(--ink)', border: '1.5px solid var(--line)' }} value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Type your question" aria-label="Message" />
          <button className="btn primary sm" onClick={send}>Send</button>
        </div>
        <a className="btn ghost sm" href="https://wa.me/910000000000" target="_blank" rel="noreferrer">Continue on WhatsApp</a>
      </div>
    </motion.aside>
  )
}

function Profile() {
  const { profile, setProfile, setPanel } = useStore()
  const [f, setF] = useState(profile ?? { name: '', type: 'Dog', breed: '', birthday: '', weight: '' })
  return (
    <motion.aside className="drawer" {...slide} aria-label="Pet profile">
      <Head title="Your pet's profile" />
      <div className="drawer-body">
        <p className="soft">Tell us about your pet and we will tailor food and toy picks to their size and age.</p>
        <label className="field">Pet name<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label className="field">Type<select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>{['Dog', 'Cat', 'Bird', 'Fish'].map((t) => <option key={t}>{t}</option>)}</select></label>
        <label className="field">Breed<input value={f.breed} onChange={(e) => setF({ ...f, breed: e.target.value })} /></label>
        <label className="field">Birthday<input type="date" value={f.birthday} onChange={(e) => setF({ ...f, birthday: e.target.value })} /></label>
        <label className="field">Weight (kg)<input inputMode="decimal" value={f.weight} onChange={(e) => setF({ ...f, weight: e.target.value })} /></label>
      </div>
      <div className="drawer-foot">
        <button className="btn primary block" disabled={!f.name.trim()} onClick={() => { setProfile(f); setPanel('none') }}>Save profile</button>
      </div>
    </motion.aside>
  )
}

export function ProductModal() {
  const { product, openProduct, add } = useStore()
  const [size, setSize] = useState('')
  const [auto, setAuto] = useState(false)
  useEffect(() => { if (product) { setSize(product.sizes[0]); setAuto(false) } }, [product])
  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div className="scrim" {...fadeScrim} onClick={() => openProduct(null)} />
          <motion.div className="modal" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 34, stiffness: 300 }} role="dialog" aria-label={product.name}>
            <button className="icon-btn close" aria-label="Close" onClick={() => openProduct(null)}>✕</button>
            <div className="pdp">
              <Art kind={product.kind} tone={product.tone} />
              <div>
                <small className="soft">{product.brand} · {product.pet} · {product.life}</small>
                <h2 className="display">{product.name}</h2>
                <div><span className="stars">{'★'.repeat(Math.round(product.rating))}</span> <small>{product.rating} ({product.reviews} reviews)</small></div>
                <p className="soft" style={{ margin: '14px 0' }}>{product.blurb}</p>
                <b style={{ fontSize: 32 }}>{inr(Math.round(product.price * (auto ? 0.9 : 1)))}</b>
                <div className="sizes" role="radiogroup" aria-label="Size">
                  {product.sizes.map((s) => <button key={s} role="radio" aria-checked={size === s} className={`chip ${size === s ? 'on' : ''}`} onClick={() => setSize(s)}>{s}</button>)}
                </div>
                <label className="switch"><input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} />Autoship every 30 days and save 10%</label>
                <button className="btn primary block" onClick={() => { add(product, size, auto); openProduct(null) }}>Add to cart</button>
                <div style={{ marginTop: 22 }}>
                  <details className="acc" open><summary>Ingredients</summary><p>{product.ingredients}</p></details>
                  <details className="acc"><summary>Feeding and care</summary><p>{product.feeding}</p></details>
                  <details className="acc"><summary>Reviews</summary>
                    <div className="review">“My fur-baby finished the bowl in minutes.” — Meera</div>
                    <div className="review">“Great quality and arrived the next day.” — Karan</div>
                  </details>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export function Overlays() {
  const panel = useStore((s) => s.panel)
  const setPanel = useStore((s) => s.setPanel)
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === 'Escape' && setPanel('none')
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [setPanel])
  return (
    <AnimatePresence>
      {panel !== 'none' && <Scrim key="scrim" />}
      {panel === 'cart' && <Cart key="cart" />}
      {panel === 'checkout' && <Checkout key="checkout" />}
      {panel === 'search' && <Search key="search" />}
      {panel === 'track' && <Track key="track" />}
      {panel === 'chat' && <Chat key="chat" />}
      {panel === 'profile' && <Profile key="profile" />}
    </AnimatePresence>
  )
}
