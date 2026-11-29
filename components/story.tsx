'use client'

import Image from 'next/image'
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { contactDetails } from '@/data/doors'
import { ReducedTour, SiteHeader, WhatsappButton } from './showroom-tour'
import { DEFAULT_FILTERS, DOORS, FILTER_GROUPS, TABS, type Filters } from './story-data'

const VIDEO_SRC = '/showroom-tour.mp4'
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Cam+Wood+Khushi+Designer+Doors+Windows+Varanasi'
const vars = (v: Record<string, string | number>) => v as unknown as React.CSSProperties

type Ctx = {
  src: string; loaded: number; failed: boolean
  openEnquiry: (topic?: string) => void
  draft: Filters; setDraft: (f: Filters) => void
  applied: Filters | null; apply: () => void; clear: () => void
}
const StoryCtx = createContext<Ctx | null>(null)
const useStory = () => { const c = useContext(StoryCtx); if (!c) throw new Error('StoryCtx'); return c }

/* ---------- small icons ---------- */
const I = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const ICON = {
  arrow: 'M5 12h14M13 6l6 6-6 6', pin: 'M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11zM12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z',
  play: 'M8 5v14l11-7z', layers: 'M12 3 3 8l9 5 9-5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5', tools: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z',
  close: 'M6 6l12 12M18 6 6 18', down: 'M5 9l7 7 7-7', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7', heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.4A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  chat: 'M4 5h16v11H9l-5 4V5z', visit: 'M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z', design: 'M4 19c5-1 8-4 9-9l5 5c-5 1-8 4-9 9M14 4l6 6', filter: 'M4 5h16l-6 8v6l-4-2v-4L4 5z',
  cube: 'M12 3 4 7v10l8 4 8-4V7l-8-4zM12 12l8-5M12 12 4 7M12 12v9', brush: 'M4 20c4 0 6-2 6-4l8-10-3-3-10 8c-2 0-3 2-3 5z', spark: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z',
  hand: 'M9 11V5a1.5 1.5 0 0 1 3 0v5M12 9.5a1.5 1.5 0 0 1 3 0V11M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-3l-2-4a1.5 1.5 0 0 1 2.4-1.7L9 14',
}

function Polys() {
  return (
    <svg className="st-polys" viewBox="0 0 400 110" preserveAspectRatio="none" aria-hidden="true">
      <polygon points="0,110 0,38 78,110" fill="#e91e7a" /><polygon points="44,110 118,52 150,110" fill="#fbd23a" /><polygon points="104,110 150,78 196,110" fill="#50a7b0" /><polygon points="0,110 0,74 36,110" fill="#2e3192" />
      <polygon points="400,110 400,34 318,110" fill="#fbd23a" /><polygon points="356,110 292,60 258,110" fill="#e91e7a" /><polygon points="300,110 252,80 214,110" fill="#2e3192" /><polygon points="400,110 400,70 366,110" fill="#50a7b0" />
    </svg>
  )
}

/* ---------- shared video: downloaded once, shown in several places ---------- */
function useScrub(range: [number, number], cuts: number[]) {
  const { src } = useStory()
  const runway = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [scene, setScene] = useState(0)
  useEffect(() => {
    const el = video.current
    const box = runway.current
    if (!ready || !el || !box) return
    let target = 0, current = 0, raf = 0, shown = -1, last = -1
    const measure = () => {
      const r = box.getBoundingClientRect()
      target = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)))
    }
    const tick = () => {
      current += (target - current) * 0.16
      if (Math.abs(target - current) < 0.0004) current = target
      const duration = el.duration || 34.3
      const t = range[0] + current * (range[1] - range[0])
      if (!el.seeking && Math.abs(t - shown) > 1 / 48) { el.currentTime = Math.min(t, duration - 0.04); shown = t }
      const s = cuts.reduce((f, c, i) => (t >= c ? i : f), 0)
      if (s !== last) { last = s; setScene(s) }
      if (bar.current) bar.current.style.transform = `scaleX(${current})`
      raf = current !== target ? requestAnimationFrame(tick) : 0
    }
    const wake = () => { measure(); if (!raf) raf = requestAnimationFrame(tick) }
    measure(); current = target; raf = requestAnimationFrame(tick)
    window.addEventListener('scroll', wake, { passive: true }); window.addEventListener('resize', wake)
    return () => { window.removeEventListener('scroll', wake); window.removeEventListener('resize', wake); if (raf) cancelAnimationFrame(raf) }
  }, [ready, range, cuts])
  return { src, runway, video, bar, ready, scene, onReady: () => setReady(true) }
}

function Loading() {
  const { loaded, failed } = useStory()
  return (
    <div className="vt-loading" role="status">
      {failed
        ? <><b>The showroom tour could not load.</b><span>Please refresh, or call us on <a href={`tel:${contactDetails.mobile}`}>{contactDetails.mobile}</a>.</span></>
        : <><i /><b>Opening the showroom</b><span>{loaded > 0 ? `${Math.round(loaded * 100)}%` : 'Loading'}</span></>}
    </div>
  )
}

function FrameBackdrop({ t }: { t: number }) {
  const { src } = useStory()
  const ref = useRef<HTMLVideoElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v || !src) return
    const go = () => { v.currentTime = t }
    const done = () => setOn(true)
    v.addEventListener('loadeddata', go); v.addEventListener('seeked', done)
    if (v.readyState >= 2) go()
    return () => { v.removeEventListener('loadeddata', go); v.removeEventListener('seeked', done) }
  }, [src, t])
  return <div className="st-bd" aria-hidden="true"><video ref={ref} src={src || undefined} muted playsInline preload="auto" className={on ? 'on' : ''} tabIndex={-1} /><i /></div>
}

/* ---------- 01 splash ---------- */
function Splash() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0], { clamp: true })
  const y = useTransform(scrollYProgress, [0, 1], [0, -90], { clamp: true })
  return (
    <section ref={ref} className="st-splash" id="home" aria-label="Welcome to Camwood">
      <motion.div className="st-splash-in" style={{ opacity, y }}>
        <motion.span className="st-step" initial={{ opacity: 0, letterSpacing: '.95em' }} animate={{ opacity: 1, letterSpacing: '.5em' }} transition={{ duration: 1.3 }}>Step into</motion.span>
        <h1 className="st-brand" aria-label="Camwood">
          {'CAMWOOD'.split('').map((c, i) => (
            <motion.span key={i} aria-hidden="true" initial={{ opacity: 0, y: 28, filter: 'blur(14px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}>{c}</motion.span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.8 }}>Khushi Designer Doors &amp; Windows</motion.p>
        <motion.i className="st-rule" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.2, duration: 0.8 }} />
        <motion.a href="#tour" className="st-chev" aria-label="Scroll to enter" animate={{ y: [0, 9, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}><I d={ICON.down} size={34} /></motion.a>
      </motion.div>
      <Polys />
    </section>
  )
}

/* ---------- 02-05 walk in: scroll-scrubbed real showroom video ---------- */
const A_RANGE: [number, number] = [0, 14.5]
const A_CUTS = [0, 3, 7, 9.8]
function EnterStage() {
  const s = useScrub(A_RANGE, A_CUTS)
  return (
    <section ref={s.runway} id="tour" className="vt-runway" style={{ height: '640svh' }} aria-label="Walk into the Camwood showroom">
      <div className="vt-stage"><div className="vt-frame">
        <video ref={s.video} src={s.src || undefined} className="vt-video" muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} disablePictureInPicture onLoadedData={s.onReady} />
        <div className="vt-shade" aria-hidden="true" /><div className="vt-bar" ref={s.bar} aria-hidden="true" />
        {!s.ready && <Loading />}
        {s.scene === 0 && (
          <div className="st-ov st-ov-b" key="a0"><a className="st-pill st-pill-lg" href={MAPS} target="_blank" rel="noopener noreferrer"><span className="st-pill-ic"><I d={ICON.pin} /></span><span><b>Camwood Showroom</b><small>Khushi Designer Doors &amp; Windows</small></span><I d={ICON.arrow} /></a></div>
        )}
        {s.scene === 1 && (
          <div className="st-ov" key="a1">
            <div className="st-brackets" aria-hidden="true"><i /><i /><i /><i /></div>
            <div className="st-badge"><span className="st-hand"><I d={ICON.hand} size={30} /></span><span><b>PULL /<br />PUSH</b><small>to enter</small></span></div>
          </div>
        )}
        {s.scene === 2 && (
          <div className="st-ov st-welcome" key="a2">
            <svg viewBox="0 0 320 70" aria-hidden="true"><path d="M118 40C96 8 50 8 16 44" /><path d="M16 44l2-15M16 44l15-3" /><path d="M202 40c22-32 68-32 102 4" /><path d="M304 44l-2-15M304 44l-15-3" /></svg>
            <span>Welcome to</span><b>CAMWOOD</b><i />
          </div>
        )}
        {s.scene === 3 && (
          <div className="st-ov st-ov-b" key="a3"><div className="st-pills"><a className="st-pill on" href="#tour"><I d={ICON.play} size={16} />Showroom Tour</a><a className="st-pill" href="#collections"><I d={ICON.layers} size={16} />Door Collections</a><a className="st-pill" href="#hardware"><I d={ICON.tools} size={16} />Hardware</a></div></div>
        )}
      </div></div>
    </section>
  )
}

/* ---------- 06 door carousel ---------- */
function Carousel() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const list = DOORS.slice(0, 5)
  const n = list.length
  const [idx, setIdx] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(n - 1, Math.max(0, Math.round(((v - 0.12) / 0.76) * (n - 1))))
    setIdx((a) => (a === i ? a : i))
  })
  const go = (i: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * (0.12 + 0.76 * (i / (n - 1))), behavior: 'smooth' })
  }
  const d = list[idx]
  return (
    <section ref={ref} className="st-carousel" id="doors" aria-label="Door collection" style={{ height: `${n * 70 + 100}svh` }}>
      <div className="st-sticky">
        <FrameBackdrop t={13} />
        <div className="st-car-track">
          {list.map((door, i) => (
            <div key={door.id} className={`st-car-item${i === idx ? ' is-on' : ''}`} style={vars({ '--o': i - idx, '--a': Math.abs(i - idx) })}>
              <Image src={door.image} alt={door.name} width={door.w} height={door.h} sizes="45vw" />
            </div>
          ))}
          <button className="st-car-arrow l" onClick={() => go(Math.max(0, idx - 1))} aria-label="Previous door"><I d={ICON.left} size={22} /></button>
          <button className="st-car-arrow r" onClick={() => go(Math.min(n - 1, idx + 1))} aria-label="Next door"><I d={ICON.right} size={22} /></button>
        </div>
        <div className="st-card st-car-card" key={d.id}>
          <span className="st-eyebrow">Collection</span>
          <h3>{d.series.replace(' Series', ' Doors')}</h3>
          <p>{d.blurb}</p>
          <a className="st-btn" href="/collections.html">Explore Collection <I d={ICON.arrow} size={18} /></a>
        </div>
        <div className="st-dots">{list.map((door, i) => <button key={door.id} className={i === idx ? 'on' : ''} onClick={() => go(i)} aria-label={`Show ${door.name}`} />)}</div>
      </div>
    </section>
  )
}

/* ---------- 07 door details with hotspots ---------- */
function Details() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.45 })
  const [open, setOpen] = useState(true)
  const rows: [string, string, string][] = [[ICON.cube, 'Material', 'Teak Wood'], [ICON.brush, 'Finish', 'Natural Polish'], [ICON.spark, 'Style', 'Classic Carved']]
  return (
    <section ref={ref} className="st-sec st-details" id="details" aria-label="Door details">
      <FrameBackdrop t={8.3} />
      {[{ x: 66, y: 36 }, { x: 36, y: 55 }].map((p, i) => (
        <button key={i} className="st-hot" style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-label="Show door details" onClick={() => setOpen((o) => !o)}><i /><b /></button>
      ))}
      <AnimatePresence>
        {open && inView && (
          <motion.div className="st-card st-details-card" initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}>
            <div className="st-card-h"><b>Door Details</b><button onClick={() => setOpen(false)} aria-label="Close details"><I d={ICON.close} size={18} /></button></div>
            <dl>{rows.map(([ic, k, v]) => <div key={k}><dt><I d={ic} size={18} />{k}</dt><dd>{v}</dd></div>)}</dl>
            <a className="st-btn" href="/collections.html">View Details <I d={ICON.arrow} size={18} /></a>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ---------- 08 handles and hardware (real video again) ---------- */
const B_RANGE: [number, number] = [21, 29.5]
const B_CUTS = [0, 22.6]
const HANDLES = ['#c9a36a', '#cfd5ea', '#1b1c2c']
function HardwareStage() {
  const s = useScrub(B_RANGE, B_CUTS)
  return (
    <section ref={s.runway} id="hardware" className="vt-runway" style={{ height: '320svh' }} aria-label="Handles and hardware">
      <div className="vt-stage"><div className="vt-frame">
        <video ref={s.video} src={s.src || undefined} className="vt-video" muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} disablePictureInPicture onLoadedData={s.onReady} />
        <div className="vt-shade" aria-hidden="true" /><div className="vt-bar" ref={s.bar} aria-hidden="true" />
        {!s.ready && <Loading />}
        {s.scene === 1 && (
          <div className="st-ov st-ov-b" key="b1">
            <div className="st-card st-hw-card">
              <h3>Handles &amp; Hardware</h3>
              <p>A complete range of premium hardware.</p>
              <div className="st-hw-thumbs">{HANDLES.map((c) => <span key={c}><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="9" y="26" width="46" height="12" rx="6" fill={c} /><circle cx="14" cy="32" r="5" fill="rgba(0,0,0,.35)" /><circle cx="50" cy="32" r="5" fill="rgba(0,0,0,.35)" /></svg></span>)}</div>
              <a className="st-btn" href="/collections.html">Explore Hardware <I d={ICON.arrow} size={18} /></a>
            </div>
          </div>
        )}
      </div></div>
    </section>
  )
}

/* ---------- 09 filter doors ---------- */
function FilterPanel() {
  const { draft, setDraft, apply } = useStory()
  const pick = (k: keyof Filters, v: string) => setDraft({ ...draft, [k]: draft[k] === v ? null : v })
  return (
    <section className="st-sec st-filters" id="filters" aria-label="Filter doors">
      <FrameBackdrop t={11.6} />
      <motion.div className="st-card st-filter-card" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.35, once: true }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
        <div className="st-card-h"><b><I d={ICON.filter} size={18} /> Filter Doors</b><button onClick={() => setDraft({ style: null, finish: null, material: null })} aria-label="Clear filters"><I d={ICON.close} size={18} /></button></div>
        {FILTER_GROUPS.map((g) => (
          <div className="st-fg" key={g.key}>
            <span>{g.label}</span>
            <div className="st-chips">
              {g.options.map((o) => {
                const on = draft[g.key] === o
                return (
                  <button key={o} className={`st-chip${on ? ' on' : ''}`} aria-pressed={on} onClick={() => pick(g.key, o)}>
                    {on && <motion.i layoutId={`chip-${g.key}`} className="st-chip-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                    <em>{o}</em>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
        <button className="st-btn st-wide" onClick={() => { apply(); document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' }) }}>Apply Filters <I d={ICON.arrow} size={18} /></button>
      </motion.div>
    </section>
  )
}

/* ---------- 10 call to action ---------- */
function Cta() {
  const { openEnquiry } = useStory()
  return (
    <section className="st-sec st-cta" id="visit" aria-label="Plan your visit">
      <FrameBackdrop t={32.6} />
      <motion.div className="st-cta-in" initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.4, once: true }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
        <h2><span>LET&apos;S DESIGN</span><b>YOUR ENTRANCE</b></h2>
        <p>Get expert guidance for your home or project.</p>
        <button className="st-btn st-btn-lg" onClick={() => openEnquiry('Showroom visit')}>Book a Showroom Visit <I d={ICON.arrow} size={20} /></button>
        <ul className="st-trio"><li><I d={ICON.chat} />Consultation</li><li><I d={ICON.visit} />Site Visit</li><li><I d={ICON.design} />Design Support</li></ul>
      </motion.div>
      <Polys />
    </section>
  )
}

/* ---------- 11 our collections ---------- */
function Collections() {
  const { applied, clear } = useStory()
  const [tab, setTab] = useState<(typeof TABS)[number]>('All Doors')
  const [liked, setLiked] = useState<string[]>([])
  const [page, setPage] = useState(0)
  const row = useRef<HTMLDivElement>(null)
  const byTab = DOORS.filter((d) => tab === 'All Doors' || d.tabs.includes(tab))
  const matches = applied ? byTab.filter((d) => (!applied.style || d.style === applied.style) && (!applied.finish || d.finish === applied.finish) && (!applied.material || d.material === applied.material)) : byTab
  const none = !!applied && matches.length === 0
  const list = none ? byTab : matches
  const summary = applied ? [applied.style, applied.finish, applied.material].filter(Boolean).join(' · ') : ''
  return (
    <section className="st-sec st-collections" id="collections" aria-label="Our collections">
      <div className="st-col-in">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.6 }}>
          <h2>Our Collections</h2>
          <div className="st-tabs" role="tablist">
            {TABS.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => { setTab(t); row.current?.scrollTo({ left: 0 }); setPage(0) }}>
                {tab === t && <motion.i layoutId="tab-bg" className="st-tab-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}<em>{t}</em>
              </button>
            ))}
          </div>
        </motion.div>
        {applied && summary && (
          <p className="st-applied">{none ? 'No exact match for ' : 'Filtered by '}<b>{summary}</b>{none ? ', showing all doors.' : '.'} <button onClick={clear}>Clear</button></p>
        )}
        <div className="st-row" ref={row} onScroll={(e) => { const el = e.currentTarget; setPage(Math.round((el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)) * 2)) }}>
          {list.map((d, i) => (
            <motion.article key={`${tab}-${d.id}`} className="st-dcard" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: Math.min(i, 3) * 0.07 }}>
              <div className="st-dcard-img">
                <Image src={d.image} alt={d.name} width={d.w} height={d.h} sizes="40vw" />
                <button className={`st-heart${liked.includes(d.id) ? ' on' : ''}`} aria-label={`Save ${d.name}`} aria-pressed={liked.includes(d.id)} onClick={() => setLiked((l) => (l.includes(d.id) ? l.filter((x) => x !== d.id) : [...l, d.id]))}><I d={ICON.heart} size={18} /></button>
              </div>
              <h3>{d.name}</h3><small>{d.series}</small>
            </motion.article>
          ))}
        </div>
        <div className="st-dots" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className={i === page ? 'on' : ''} />)}</div>
        <a className="st-btn st-btn-lg st-center" href="/collections.html">View All Collections <I d={ICON.arrow} size={20} /></a>
      </div>
    </section>
  )
}

/* ---------- 12 closing brand panel ---------- */
function Final() {
  const { openEnquiry } = useStory()
  return (
    <section className="st-sec st-final" id="contact" aria-label="Contact Camwood">
      <motion.div className="st-final-in" initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.4, once: true }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
        <span className="st-final-k">Khushi Designer Doors &amp; Windows</span>
        <Image src="/camwood-logo.png" alt="Camwood" width={260} height={66} className="st-final-logo" />
        <h2>Designer Doors for<br />Modern Spaces</h2>
        <p className="st-tags"><span>Premium Doors</span><i /><span>Hardware</span><i /><span>Custom Designs</span></p>
        <div className="st-final-btns">
          <button className="st-btn" onClick={() => openEnquiry('Showroom visit')}>Book a Showroom Visit <I d={ICON.arrow} size={18} /></button>
          <a className="st-btn ghost" href="/collections.html">Explore Collections <I d={ICON.arrow} size={18} /></a>
        </div>
        <p className="st-call"><a href={`tel:${contactDetails.mobile}`}>Call {contactDetails.mobile}</a><span>·</span><a href={`https://wa.me/91${contactDetails.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp {contactDetails.whatsapp}</a></p>
      </motion.div>
      <Polys />
    </section>
  )
}

/* ---------- enquiry form (opens WhatsApp) ---------- */
const TOPICS = ['Showroom visit', 'Wooden doors', 'Designer doors', 'Hardware', 'Windows', 'Custom design']
function EnquiryModal({ open, topic, onClose }: { open: boolean; topic: string; onClose: () => void }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [interest, setInterest] = useState(topic)
  useEffect(() => { setInterest(topic) }, [topic, open])
  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open, onClose])
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `Hello Camwood, my name is ${name || 'a customer'}. Phone: ${phone || 'not shared'}. Interested in: ${interest}.`
    window.open(`https://wa.me/91${contactDetails.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
    onClose()
  }
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="st-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-modal="true" aria-label="Enquire with Camwood">
          <motion.form className="st-modal-box" onClick={(e) => e.stopPropagation()} onSubmit={submit} initial={{ y: 50, opacity: 0, scale: 0.97 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}>
            <button type="button" className="st-modal-x" onClick={onClose} aria-label="Close"><I d={ICON.close} size={18} /></button>
            <h3>Enquire with Camwood</h3>
            <p>Share your details and continue on WhatsApp.</p>
            <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
            <label>Phone<input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" /></label>
            <label>I am interested in<select value={interest} onChange={(e) => setInterest(e.target.value)}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></label>
            <button type="submit" className="st-btn st-wide">Continue on WhatsApp <I d={ICON.arrow} size={18} /></button>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ---------- the page ---------- */
export function Story() {
  const [reduced, setReduced] = useState(false)
  const [src, setSrc] = useState('')
  const [loaded, setLoaded] = useState(0)
  const [failed, setFailed] = useState(false)
  const [draft, setDraft] = useState<Filters>(DEFAULT_FILTERS)
  const [applied, setApplied] = useState<Filters | null>(null)
  const [enq, setEnq] = useState({ open: false, topic: 'Showroom visit' })
  const openEnquiry = useCallback((topic = 'Showroom visit') => setEnq({ open: true, topic }), [])

  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(q.matches)
    update(); q.addEventListener('change', update)
    return () => q.removeEventListener('change', update)
  }, [])

  // Download the walkthrough once; every scene reuses it.
  useEffect(() => {
    if (reduced) return
    let url = ''
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch(VIDEO_SRC)
        if (!res.ok || !res.body) throw new Error('video unavailable')
        const total = Number(res.headers.get('content-length')) || 0
        const reader = res.body.getReader()
        const chunks: Uint8Array[] = []
        let got = 0
        for (;;) {
          const { done, value } = await reader.read()
          if (done) break
          chunks.push(value); got += value.length
          if (total && !cancelled) setLoaded(Math.min(1, got / total))
        }
        if (cancelled) return
        url = URL.createObjectURL(new Blob(chunks as unknown as BlobPart[], { type: 'video/mp4' }))
        setSrc(url)
      } catch { if (!cancelled) setFailed(true) }
    })()
    return () => { cancelled = true; if (url) URL.revokeObjectURL(url) }
  }, [reduced])

  // The "Enquire" button in the site header opens the enquiry form.
  useEffect(() => {
    if (reduced) return
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('nav#nav a.cta')
      if (a) { e.preventDefault(); openEnquiry() }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [reduced, openEnquiry])

  if (reduced) return <ReducedTour />
  return (
    <StoryCtx.Provider value={{ src, loaded, failed, openEnquiry, draft, setDraft, applied, apply: () => setApplied(draft), clear: () => setApplied(null) }}>
      <main id="top">
        <SiteHeader />
        <Splash />
        <EnterStage />
        <Carousel />
        <Details />
        <HardwareStage />
        <FilterPanel />
        <Cta />
        <Collections />
        <Final />
      </main>
      <WhatsappButton />
      <EnquiryModal open={enq.open} topic={enq.topic} onClose={() => setEnq((s) => ({ ...s, open: false }))} />
    </StoryCtx.Provider>
  )
}
