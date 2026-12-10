import { useEffect, useMemo, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { COMMUNITY, DIETS, GUIDES, LIVES, PETS, PRODUCTS, SERVICES, inr, type Pet, type Product } from './data'
import { useStore } from './store'
import { Art, MarkDraw } from './components/Art'
import { Overlays, ProductModal } from './components/Overlays'

const I = {
  search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
  bag: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" /></svg>,
  paw: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-5 4-7 8-7s7 2 8 7" /></svg>,
  truck: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6h12v10H2zM14 10h4l4 3v3h-8" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg>,
}

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  })
}

function Header() {
  const { cart, setPanel } = useStore()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])
  const n = cart.reduce((a, l) => a + l.qty, 0)
  return (
    <>
      <div className="announce">Free delivery over <b>₹999</b> · Autoship saves <b>10%</b> · Cash on delivery available</div>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Little Snouts home"><img src="/logo.png" alt="" />Little Snouts</a>
          <nav className="nav" aria-label="Main">
            <a href="#shop">Shop</a><a href="#bundle">Bundles</a><a href="#services">Grooming and vet</a><a href="#rewards">Rewards</a><a href="#community">Community</a><a href="#guides">Guides</a>
          </nav>
          <div className="tools">
            <button className="icon-btn" aria-label="Search" onClick={() => setPanel('search')}>{I.search}</button>
            <button className="icon-btn" aria-label="Pet profile" onClick={() => setPanel('profile')}>{I.paw}</button>
            <button className="icon-btn" aria-label="Track order" onClick={() => setPanel('track')}>{I.truck}</button>
            <button className="icon-btn" aria-label={`Cart, ${n} items`} onClick={() => setPanel('cart')}>{I.bag}{n > 0 && <span className="badge">{n}</span>}</button>
          </div>
        </div>
      </header>
    </>
  )
}

function Hero() {
  const profile = useStore((s) => s.profile)
  return (
    <div className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <h1 className="display">
            <span className="line"><span>Curated for</span></span>
            <span className="line"><span>Cuddles</span></span>
            <span className="line"><span>&amp; Play.</span></span>
          </h1>
          <p className="lead">{profile ? `Picks for ${profile.name}, chosen with care.` : 'Food, toys, grooming and care for dogs, cats, birds and fish. Chosen by pet lovers, delivered to your door.'}</p>
          <div className="cta">
            <a className="btn primary" href="#shop">Shop for your pet</a>
            <a className="btn ghost" href="#services">Book grooming</a>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-blob" />
          <MarkDraw className="hero-mark" />
          <span className="sticker s1">Vet-approved food</span>
          <span className="sticker s2">Next-day delivery</span>
          <span className="sticker s3">Earn paw points</span>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].flatMap((k) => ['Fresh food', 'Playtime', 'Grooming', 'Cozy beds', 'Vet care', 'Treats', 'Aquariums', 'Birdsong'].map((t) => <span key={t + k}>{t}</span>))}
        </div>
      </div>
    </div>
  )
}

const CAT_TONE: Record<Pet, { bg: string; kind: Product['kind']; sub: string }> = {
  Dog: { bg: 'var(--butter)', kind: 'toy', sub: 'Walks, fetch, naps' },
  Cat: { bg: 'var(--blush)', kind: 'bowl', sub: 'Purrs, pounces, pâté' },
  Bird: { bg: 'var(--sage)', kind: 'bag', sub: 'Seeds, swings, song' },
  Fish: { bg: 'var(--sky)', kind: 'tank', sub: 'Tanks, flakes, calm' },
}

function Categories() {
  const setFilter = useStore((s) => s.setFilter)
  return (
    <section>
      <div className="wrap">
        <div className="sec-head reveal"><h2 className="display">Who are we spoiling?</h2><p>Pick a pet and we will filter the whole shop to what they need.</p></div>
        <div className="cats reveal">
          {PETS.map((p) => (
            <a key={p} href="#shop" className="cat" style={{ background: CAT_TONE[p].bg }} onClick={() => setFilter('pet', p)}>
              <div><h3>{p}s</h3><small>{CAT_TONE[p].sub}</small></div>
              <span className="go" aria-hidden="true">→</span>
              <div className="big"><Art kind={CAT_TONE[p].kind} tone="transparent" /></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Shop() {
  const { filters, setFilter, openProduct, add } = useStore()
  const { data = [], isLoading } = useQuery({ queryKey: ['products'], queryFn: async () => { await new Promise((r) => setTimeout(r, 250)); return PRODUCTS } })
  const list = useMemo(
    () => data.filter((p) => (filters.pet === 'All' || p.pet === filters.pet) && (filters.life === 'All' || p.life === filters.life || p.life === 'All ages') && (filters.diet === 'All' || p.diet === filters.diet)),
    [data, filters],
  )
  return (
    <section id="shop">
      <div className="wrap">
        <div className="sec-head reveal"><h2 className="display">The shop</h2><p>Sort by pet, age and dietary need. Every product is tried by our own team first.</p></div>
        <div className="filters">
          <div className="chips" role="group" aria-label="Pet type">
            {['All', ...PETS].map((p) => <button key={p} className={`chip ${filters.pet === p ? 'on' : ''}`} onClick={() => setFilter('pet', p)}>{p}</button>)}
          </div>
          <select className="select" aria-label="Age" value={filters.life} onChange={(e) => setFilter('life', e.target.value)}>
            <option value="All">All ages</option>{LIVES.filter((l) => l !== 'All ages').map((l) => <option key={l}>{l}</option>)}
          </select>
          <select className="select" aria-label="Dietary need" value={filters.diet} onChange={(e) => setFilter('diet', e.target.value)}>
            <option value="All">Any diet</option>{DIETS.filter((d) => d !== 'None').map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div className="grid">
          {isLoading && Array.from({ length: 8 }, (_, i) => <div key={i} className="card"><div className="media" style={{ background: 'rgba(42,26,18,.06)' }} /></div>)}
          {!isLoading && list.map((p) => (
            <div key={p.id} className="card" role="button" tabIndex={0} onClick={() => openProduct(p)} onKeyDown={(e) => e.key === 'Enter' && openProduct(p)}>
              <div className="media">
                <Art kind={p.kind} tone={p.tone} />
                {p.isNew && <span className="tag">New</span>}
                <span className="quick" onClick={(e) => { e.stopPropagation(); add(p, p.sizes[0]) }}>Add to cart</span>
              </div>
              <h3>{p.name}</h3>
              <div className="meta"><span>{p.brand} · ★ {p.rating}</span><span className="price">{inr(p.price)}</span></div>
            </div>
          ))}
          {!isLoading && !list.length && <p className="empty">No products match these filters. Try a different age or diet.</p>}
        </div>
      </div>
    </section>
  )
}

function Bundle() {
  const { bundle, toggleBundle, add } = useStore()
  const picks = PRODUCTS.filter((p) => ['p2', 'p4', 'p5', 'p6', 'p9', 'p13'].includes(p.id))
  const total = bundle.reduce((a, p) => a + p.price, 0)
  return (
    <section id="bundle">
      <div className="wrap">
        <div className="band butter reveal">
          <div className="split">
            <div>
              <h2 className="display">Build a gift box.</h2>
              <p style={{ color: 'var(--ink)' }}>Pick up to four things. We wrap them, add a handwritten card and take 10% off the box.</p>
              <div className="pickrow">
                {picks.map((p) => <button key={p.id} className={`pick ${bundle.find((b) => b.id === p.id) ? 'on' : ''}`} onClick={() => toggleBundle(p)}>{p.name}</button>)}
              </div>
              <button className="btn dark" disabled={!bundle.length} onClick={() => bundle.forEach((p) => add(p, p.sizes[0]))}>
                {bundle.length ? `Add box to cart · ${inr(Math.round(total * 0.9))}` : 'Choose your items'}
              </button>
            </div>
            <div className="slots">
              {[0, 1, 2, 3].map((i) => (
                <div key={i + (bundle[i]?.id ?? '')} className={`slot ${bundle[i] ? 'full' : ''}`}>
                  {bundle[i] ? <Art kind={bundle[i].kind} tone={bundle[i].tone} /> : `Slot ${i + 1}`}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const [sel, setSel] = useState(SERVICES[0].id)
  const [day, setDay] = useState(1)
  const [time, setTime] = useState('')
  const [booked, setBooked] = useState(false)
  const [toast, setToast] = useState('')
  const s = SERVICES.find((x) => x.id === sel)!
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d }), [])
  const slots = ['10:00', '11:30', '13:00', '15:30', '17:00']
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 3200); return () => clearTimeout(t) } }, [toast])
  return (
    <section id="services">
      <div className="wrap">
        <div className="sec-head reveal"><h2 className="display">Spa day, sorted.</h2><p>Clear packages, clear prices. Pick a service, choose a slot, and we will take it from there.</p></div>
        <div className="svc-grid reveal">
          {SERVICES.map((x) => (
            <button key={x.id} className={`svc ${sel === x.id ? 'on' : ''}`} onClick={() => { setSel(x.id); setBooked(false) }}>
              <h3>{x.name}</h3><small className="soft">{x.mins} minutes</small>
              <ul>{x.includes.map((i) => <li key={i}>{i}</li>)}</ul>
              <span className="p">{inr(x.price)}</span>
            </button>
          ))}
        </div>
        <div className="book reveal">
          <div>
            <h3 className="display" style={{ fontSize: 36, marginBottom: 16 }}>Pick a day</h3>
            <div className="days">
              {days.map((d, i) => (
                <button key={i} className={`day ${day === i ? 'on' : ''}`} onClick={() => { setDay(i); setBooked(false) }} aria-label={d.toDateString()}>
                  {d.toLocaleDateString('en-IN', { weekday: 'short' })}<b>{d.getDate()}</b>
                </button>
              ))}
            </div>
            <div className="times">{slots.map((t) => <button key={t} className={`chip ${time === t ? 'on' : ''}`} onClick={() => { setTime(t); setBooked(false) }}>{t}</button>)}</div>
          </div>
          <div style={{ display: 'grid', alignContent: 'space-between', gap: 20 }}>
            <div>
              <small className="soft">Your booking</small>
              <p className="display" style={{ fontSize: 34, margin: '6px 0' }}>{s.name}</p>
              <p className="soft">{days[day].toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}{time ? ` at ${time}` : ''}</p>
            </div>
            <button className="btn primary" disabled={!time || booked} onClick={() => { setBooked(true); setToast(`Booked: ${s.name} at ${time}. See you soon.`) }}>
              {booked ? 'Booked' : `Book for ${inr(s.price)}`}
            </button>
          </div>
        </div>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
    </section>
  )
}

function Rewards() {
  const points = useStore((s) => s.points)
  const pct = Math.min(100, (points / 500) * 100)
  return (
    <section id="rewards">
      <div className="wrap">
        <div className="band clay reveal">
          <div className="split">
            <div>
              <h2 className="display">Paw points.</h2>
              <p>Earn 1 point for every ₹10 you spend. Trade them for discounts, treats and grooming sessions.</p>
              <a className="btn dark" href="#shop">Start earning</a>
            </div>
            <div>
              <p className="display" style={{ fontSize: 'clamp(64px,9vw,120px)' }}>{points}</p>
              <div className="tier-bar" role="progressbar" aria-valuenow={points} aria-valuemin={0} aria-valuemax={500}><i style={{ width: `${pct}%` }} /></div>
              <small>{Math.max(0, 500 - points)} points to a free grooming bath</small>
              <div className="perks">
                <div className="perk"><b>100</b>₹100 off</div><div className="perk"><b>250</b>Free treats</div><div className="perk"><b>500</b>Free bath</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Community() {
  return (
    <section id="community">
      <div className="wrap">
        <div className="sec-head reveal"><h2 className="display">Our pack.</h2><p>Photos from the Little Snouts family, shelter spotlights and local meet-ups.</p></div>
        <div className="gallery reveal">
          {COMMUNITY.map((c, i) => (
            <div key={c.id} className="pet-tile" style={{ background: c.tone }}>
              <Art kind={(['toy', 'bowl', 'bag', 'bed', 'tank'] as const)[i]} tone="transparent" />
              <h4>{c.name}</h4><small>{c.breed} · {c.owner}</small>
            </div>
          ))}
        </div>
        <div className="events reveal">
          {[['14', 'Dec', 'Adoption day with Paws Vadodara'], ['21', 'Dec', 'Puppy social hour'], ['04', 'Jan', 'Winter coat care workshop']].map(([d, m, t]) => (
            <div className="event" key={t}><div className="d"><b>{d}</b>{m}</div><span style={{ fontWeight: 600 }}>{t}</span></div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Guides() {
  return (
    <section id="guides">
      <div className="wrap">
        <div className="sec-head reveal"><h2 className="display">Care guides.</h2><p>Plain advice on training, food and health from vets and trainers.</p></div>
        <div className="guides reveal">
          {GUIDES.map((g) => (
            <button key={g.id} className="guide" style={{ background: g.tone }}>
              <small>{g.tag} · {g.mins} min read</small><h3>{g.title}</h3>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const [ok, setOk] = useState(false)
  const email = useRef<HTMLInputElement>(null)
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <a className="brand" href="#top"><img src="/logo.png" alt="" />Little Snouts</a>
            <p style={{ opacity: 0.7, marginTop: 14 }}>Curated for Cuddles &amp; Play.</p>
            <form className="news" onSubmit={(e) => { e.preventDefault(); if (email.current?.value.includes('@')) setOk(true) }}>
              <input ref={email} type="email" placeholder="Email for pet tips" aria-label="Email" />
              <button className="btn primary sm">{ok ? 'Joined' : 'Join'}</button>
            </form>
          </div>
          <div><h5>Shop</h5>{PETS.map((p) => <a key={p} href="#shop">{p}s</a>)}</div>
          <div><h5>Care</h5><a href="#services">Grooming</a><a href="#services">Vet check-in</a><a href="#guides">Guides</a></div>
          <div><h5>Help</h5><ul><li>Delivery and returns</li><li>WhatsApp support</li><li>Contact us: +91 6350638518</li></ul></div>
        </div>
        <p className="display big" aria-hidden="true">Little Snouts</p>
        <div className="legal"><span>© 2026 Little Snouts. Made with love for pets.</span><span>Vadodara, Gujarat</span></div>
      </div>
    </footer>
  )
}

export default function App() {
  const setPanel = useStore((s) => s.setPanel)
  useReveal()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
        <Shop />
        <Bundle />
        <Services />
        <Rewards />
        <Community />
        <Guides />
      </main>
      <Footer />
      <button className="chat-fab" onClick={() => setPanel('chat')} aria-label="Chat with us"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-12 7l-5 1.5L5 16a8 8 0 1 1 16-4z" /></svg><span>Chat</span></button>
      <Overlays />
      <ProductModal />
    </>
  )
}
