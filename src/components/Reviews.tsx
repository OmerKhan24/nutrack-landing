import { Star } from 'lucide-react'
import { Reveal, SplitHeading } from './ui'

const WRITTEN = [
  { t: 'Finally found my meal solution!', d: 'NuTrack made healthy eating effortless. Fresh, portioned and delicious. The keto meals kept me full all day and I lost 4kg in the first month.', n: 'Ayesha F.', c: 'Keto plan, Karachi', img: '/testimonials/1.webp' },
  { t: '10kg down in just 2 months', d: 'The protein meals are filling, macros are on point and the WhatsApp nutritionist support is incredible. I tell everyone about NuTrack.', n: 'Ahmed K.', c: 'Protein plan, Lahore', img: '/testimonials/9.webp' },
  { t: 'PCOS friendly and actually tasty', d: 'I noticed a real difference in my energy and skin in six weeks. The meals are varied so I am never bored.', n: 'Sara M.', c: 'PCOS plan, Islamabad', img: '/testimonials/10.webp' },
]
const SHOTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

export default function Reviews() {
  return (
    <section id="reviews" className="section stone reviews" aria-labelledby="rev-h">
      <div className="wrap">
        <div className="sec-head">
          <SplitHeading id="rev-h" className="h2" text="Real people, real results" />
          <Reveal delay={0.1}><p className="lead">Messages and progress shots from NuTrack customers across Pakistan.</p></Reveal>
        </div>
        <div className="rev-grid">
          {WRITTEN.map((r, i) => (
            <Reveal key={r.n} delay={i * 0.1}>
              <figure className="rev">
                <div className="stars" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((s) => <Star key={s} size={16} fill="currentColor" strokeWidth={0} />)}</div>
                <blockquote><h3>{r.t}</h3><p>{r.d}</p></blockquote>
                <figcaption><img src={r.img} alt="" width={44} height={44} loading="lazy" /><span><b>{r.n}</b><i>{r.c}</i></span></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="shots" aria-label="Customer message screenshots">
        <div className="shots-track">
          {[...SHOTS, ...SHOTS].map((n, i) => (
            <img key={i} src={`/testimonials/${n}.webp`} alt={i < SHOTS.length ? `Customer message ${n}` : ''} aria-hidden={i >= SHOTS.length} width={260} height={340} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  )
}
