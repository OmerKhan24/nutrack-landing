import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { PLANS, DURATION_LABELS, money } from '../lib/config'
import { usePricing } from '../lib/usePricing'
import { Reveal, SplitHeading, Tilt } from './ui'

export default function Plans() {
  const { pricing } = usePricing()
  const [dur, setDur] = useState<'2_weeks' | '1_month'>('1_month')
  return (
    <section id="plans" className="section light" aria-labelledby="plans-h">
      <div className="wrap">
        <div className="sec-head">
          <SplitHeading id="plans-h" className="h2" text="Pick the plan that fits your body" />
          <Reveal delay={0.15}>
            <p className="lead">Three plans, built with nutritionists. Choose how long you want to commit and we price it on the spot.</p>
            <div className="seg" role="group" aria-label="Plan length">
              {(['2_weeks', '1_month'] as const).map((d) => (
                <button key={d} type="button" aria-pressed={dur === d} className={dur === d ? 'on' : ''} onClick={() => setDur(d)}>
                  {dur === d && <motion.span layoutId="seg-dur" className="seg-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}<span>{DURATION_LABELS[d]}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="plan-grid">
          {PLANS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}>
              <Tilt className="plan" >
                <div className="plan-img" style={{ ['--tint' as string]: p.tint }}>
                  <img src={p.image} alt={`${p.name} plan meals`} width={640} height={720} loading="lazy" />
                  <span className="plan-tag">{p.name}</span>
                </div>
                <div className="plan-body">
                  <h3>{p.line}</h3>
                  <p>{p.about}</p>
                  <ul>
                    {p.includes.map((t) => (<li key={t}><Check size={16} strokeWidth={2.4} />{t}</li>))}
                  </ul>
                  <div className="plan-foot">
                    <div>
                      <span className="price-from">{DURATION_LABELS[dur]}</span>
                      <b className="price"><small>PKR</small> {money(pricing[p.id]?.[dur] ?? 0)}</b>
                    </div>
                    <Link to={`/signup?plan=${p.id}`} className="btn btn-dark" aria-label={`Choose the ${p.name} plan`}>Choose <ArrowUpRight size={17} /></Link>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
