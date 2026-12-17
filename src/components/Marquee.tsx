import { Sprout, Flame, Dumbbell, HeartPulse, Salad, Timer, Droplets, ShieldCheck } from 'lucide-react'

const ITEMS = [
  [Sprout, 'Fresh every day'],
  [Flame, 'Calorie controlled'],
  [Dumbbell, 'High protein'],
  [HeartPulse, 'PCOS friendly'],
  [Salad, 'Chef prepared'],
  [Timer, 'Zero cooking time'],
  [Droplets, 'Detox water included'],
  [ShieldCheck, 'Nutritionist approved'],
] as const

export default function Marquee() {
  const row = ITEMS.map(([Icon, t]) => (
    <span className="mq-item" key={t}><Icon size={22} strokeWidth={1.6} />{t}</span>
  ))
  return (
    <div className="marquee" aria-label="What every plan includes">
      <div className="mq-track">
        <div className="mq-row">{row}</div>
        <div className="mq-row" aria-hidden>{row}</div>
      </div>
    </div>
  )
}
