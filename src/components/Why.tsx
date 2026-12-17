import { MessageCircle, Truck, Scale, Wallet, Check, ChefHat, PackageCheck, DoorOpen } from 'lucide-react'
import { BRAND } from '../lib/config'
import { CountUp, Reveal, SplitHeading } from './ui'

function Rings() {
  return (
    <svg className="viz" viewBox="0 0 200 200" fill="none" aria-hidden>
      {[[84, '#c8f055', 0.78], [62, '#43b749', 0.58], [40, '#bfebe0', 0.4]].map(([r, c, v], i) => (
        <g key={i}>
          <circle cx="100" cy="100" r={r as number} stroke="rgba(255,255,255,.1)" strokeWidth="14" />
          <circle className="ring-p" cx="100" cy="100" r={r as number} stroke={c as string} strokeWidth="14" strokeLinecap="round"
            strokeDasharray={2 * Math.PI * (r as number)} strokeDashoffset={2 * Math.PI * (r as number) * (1 - (v as number))}
            transform="rotate(-90 100 100)" style={{ ['--len' as string]: 2 * Math.PI * (r as number) }} />
        </g>
      ))}
    </svg>
  )
}

function Bars() {
  const h = [38, 62, 46, 78, 55, 90, 70]
  return (
    <div className="viz bars" aria-hidden>
      {h.map((v, i) => <i key={i} style={{ ['--h' as string]: `${v}%`, ['--i' as string]: i }} />)}
    </div>
  )
}

function Timeline() {
  const steps = [{ I: ChefHat, l: 'Cooked' }, { I: PackageCheck, l: 'Sealed' }, { I: DoorOpen, l: 'At your door' }]
  return (
    <ol className="viz tl" aria-hidden>
      {steps.map(({ I, l }, i) => (
        <li key={l} style={{ ['--i' as string]: i }}><span><I size={18} strokeWidth={1.7} /></span><em>{l}</em></li>
      ))}
    </ol>
  )
}

function Week() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  return (
    <div className="viz wk" aria-hidden>
      <div className="wk-row">
        {days.map((d, i) => (
          <span key={i} className={i === 2 ? 'on' : ''} style={{ ['--i' as string]: i }}>
            <small>{d}</small><b>{i === 2 ? <Check size={16} strokeWidth={3} /> : 12 + i}</b>
          </span>
        ))}
      </div>
      <em>Starts tomorrow</em>
    </div>
  )
}

export default function Why() {
  return (
    <section id="why" className="section mint" aria-labelledby="why-h">
      <div className="wrap">
        <div className="sec-head">
          <SplitHeading id="why-h" className="h2" text="Eating well, minus the effort" />
          <Reveal delay={0.1}><p className="lead">Everything that makes a diet stick is handled for you: the cooking, the counting and the coaching.</p></Reveal>
        </div>

        <div className="bento">
          <Reveal className="bt bt-a">
            <div className="bt-in">
              <Rings />
              <div>
                <h3>Macros set around your goal</h3>
                <p>Calories, protein, carbs and fat are planned for you, so every box moves you toward weight loss, balance or strength.</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="bt bt-b" delay={0.08}>
            <div className="bt-in">
              <span className="bt-ico"><MessageCircle size={24} strokeWidth={1.5} /></span>
              <h3>A nutritionist on WhatsApp</h3>
              <p>A weekly check in that reviews your progress and adjusts your plan.</p>
            </div>
          </Reveal>
          <Reveal className="bt bt-c" delay={0.12}>
            <div className="bt-in">
              <span className="bt-num"><CountUp to={BRAND.cities.length} /></span>
              <h3>Cities, delivered to your door</h3>
              <p>{BRAND.cities.join(', ')}.</p>
            </div>
          </Reveal>
          <Reveal className="bt bt-d" delay={0.04}>
            <div className="bt-in">
              <Timeline />
              <h3>Cooked fresh, never frozen</h3>
              <p>Chef prepared meals in a sealed box, packed for your start date.</p>
            </div>
          </Reveal>
          <Reveal className="bt bt-e" delay={0.1}>
            <div className="bt-in">
              <Bars />
              <div>
                <h3>Real, trackable progress</h3>
                <p>Weigh in, check in, adjust. Your plan is a living thing, not a PDF.</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="bt bt-f" delay={0.14}>
            <div className="bt-in">
              <Week />
              <h3>You pick the start date</h3>
              <p>Order before 8 PM and start tomorrow.</p>
            </div>
          </Reveal>
          <Reveal className="bt bt-g" delay={0.06}>
            <div className="bt-in row">
              <p>One price, shown up front. No cooking, no shopping, no guesswork.</p>
              <ul className="chips">
                <li><Wallet size={20} strokeWidth={1.7} /> Price up front</li>
                <li><Scale size={20} strokeWidth={1.7} /> No guesswork</li>
                <li><Truck size={20} strokeWidth={1.7} /> Door delivery</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
