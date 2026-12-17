import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ChefHat, PackageCheck, DoorOpen } from 'lucide-react'

const COUNT = 120
const src = (i: number) => `/frames/ezgif-frame-${String(2 + i * 2).padStart(3, '0')}.webp`

const BEATS = [
  { icon: ChefHat, t: 'Cooked fresh each day', d: 'Chef prepared in small batches, portioned to your macros.', at: 0 },
  { icon: PackageCheck, t: 'Sealed and labelled', d: 'Every box is packed for your plan, your city and your start date.', at: 0.34 },
  { icon: DoorOpen, t: 'At your door', d: 'Open it, eat it, done. Your nutritionist checks in every week.', at: 0.68 },
]

/** Scroll scrubbed image sequence: the box opens as you scroll. */
export default function Story() {
  const reduce = useReducedMotion()
  const sec = useRef<HTMLElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  const imgs = useRef<HTMLImageElement[]>([])
  const [beat, setBeat] = useState(0)
  const [loaded, setLoaded] = useState(0)
  const frame = useRef(0)

  const draw = (i: number) => {
    const c = cv.current, im = imgs.current[i]
    if (!c || !im || !im.complete || !im.naturalWidth) return
    const ctx = c.getContext('2d')!
    const cw = c.width, ch = c.height
    const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight)
    const w = im.naturalWidth * s, h = im.naturalHeight * s
    ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h)
  }

  useEffect(() => {
    // load first frames eagerly, the rest as the browser is idle
    const list: HTMLImageElement[] = []
    let done = 0
    const load = (i: number) => {
      const im = new Image(); im.decoding = 'async'; im.src = src(i)
      im.onload = () => { done++; if (i === 0 || i === frame.current) draw(frame.current); if (done % 10 === 0) setLoaded(done) }
      list[i] = im
    }
    imgs.current = list
    for (let i = 0; i < 16; i++) load(i)
    const rest = () => { for (let i = 16; i < COUNT; i++) load(i) }
    ;('requestIdleCallback' in window ? (window as unknown as { requestIdleCallback: (f: () => void) => void }).requestIdleCallback : (f: () => void) => setTimeout(f, 400))(rest)
  }, [])

  useEffect(() => {
    const c = cv.current
    if (!c) return
    const size = () => {
      const r = c.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 1.75)
      c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); draw(frame.current)
    }
    size()
    const ro = new ResizeObserver(size); ro.observe(c)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = sec.current
    if (!el) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)))
        const f = reduce ? COUNT - 1 : Math.min(COUNT - 1, Math.round(p * (COUNT - 1)))
        if (f !== frame.current) { frame.current = f; draw(f) }
        setBeat(p < 0.34 ? 0 : p < 0.68 ? 1 : 2)
        el.style.setProperty('--p', String(p))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [reduce])

  return (
    <section id="story" className="story" ref={sec} aria-labelledby="story-h">
      <div className="story-pin">
        <canvas ref={cv} className="story-canvas" role="img" aria-label="A NuTrack meal box opening to show fresh meals" />
        <div className="story-shade" aria-hidden />
        <div className="wrap story-ui">
          <h2 id="story-h" className="h2 story-h">From our kitchen to your door</h2>
          <ol className="story-beats">
            {BEATS.map((b, i) => (
              <li key={b.t} className={i === beat ? 'on' : ''}>
                <span className="beat-ico"><b.icon size={22} strokeWidth={1.6} /></span>
                <div><h3>{b.t}</h3><p>{b.d}</p></div>
              </li>
            ))}
          </ol>
          <div className="story-bar" aria-hidden><i /></div>
          {loaded < 100 && <span className="story-load" aria-hidden />}
        </div>
      </div>
    </section>
  )
}
