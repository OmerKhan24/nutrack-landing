import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { BRAND, waLink } from '../lib/config'
import { Magnetic, SplitHeading, Reveal } from './ui'
import { WhatsAppIcon } from './Brand'

export default function CtaBand() {
  return (
    <section className="cta" aria-labelledby="cta-h">
      <div className="horizon low" aria-hidden><span className="sun" /><span className="ring r1" /><span className="ring r2" /></div>
      <div className="wrap cta-in">
        <span className="cta-pic p1" aria-hidden><img src="/KETO_meal.webp" alt="" loading="lazy" /></span>
        <span className="cta-pic p2" aria-hidden><img src="/PCOS_meal.webp" alt="" loading="lazy" /></span>
        <span className="cta-pic p3" aria-hidden><img src="/PROTEIN_meal.webp" alt="" loading="lazy" /></span>
        <SplitHeading id="cta-h" className="h2 cta-h" text="Your best week of eating starts tomorrow" />
        <Reveal delay={0.2}>
          <p className="lead">Tell us about you, pick a plan and we handle the rest. Takes about two minutes.</p>
          <div className="hero-cta">
            <Magnetic><Link to="/signup" className="btn btn-lime btn-lg">Build my plan <ArrowRight size={18} /></Link></Magnetic>
            <a className="btn btn-ghost btn-lg" href={waLink(`Hi ${BRAND.name}! I have a question about your plans.`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> Ask on WhatsApp</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
