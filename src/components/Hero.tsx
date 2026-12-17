import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChefHat, ChevronDown, Clock3, Flame, Leaf, MessageCircle, Truck } from 'lucide-react'
import { BRAND } from '../lib/config'
import { Magnetic, SplitHeading, EASE } from './ui'

export default function Hero() {
  const reduce = useReducedMotion()
  const wrap = useRef<HTMLElement>(null)
  const chip = (delay: number) => ({ initial: reduce ? false as const : { opacity: 0, y: 20, scale: 0.94 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { duration: 0.9, delay, ease: EASE } })

  return (
    <section className="hero" ref={wrap} aria-labelledby="hero-h">
      <div className="horizon" aria-hidden>
        <span className="sun" />
        <span className="ring r1" /><span className="ring r2" /><span className="ring r3" />
      </div>
      <div className="grain" aria-hidden />

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.p className="hero-pill" {...chip(0.1)}>
            <span className="dot" /> Now delivering in {BRAND.cities.length} cities
          </motion.p>
          <SplitHeading as="h1" id="hero-h" className="hero-h" text="Meals cooked for your goal" delay={0.15} />
          <motion.p className="hero-sub" {...chip(0.5)}>
            Keto, PCOS and protein plans with a personal nutritionist, delivered fresh in Karachi, Lahore, Islamabad and Faisalabad.
          </motion.p>
          <motion.div className="hero-cta" {...chip(0.65)}>
            <Magnetic><Link to="/signup" className="btn btn-lime btn-lg">Build my plan <ArrowRight size={18} /></Link></Magnetic>
            <a href="#story" className="btn btn-ghost btn-lg">See how it works</a>
          </motion.div>
          <motion.ul className="hero-facts" {...chip(0.8)}>
            <li><Leaf size={18} /> Fresh daily</li>
            <li><MessageCircle size={18} /> Weekly nutritionist</li>
            <li><Truck size={18} /> Door delivery</li>
          </motion.ul>
        </div>

        <div className="hero-stage">
          <motion.div className="hs-blob" initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: EASE }} />
          <motion.div className="hs-oval" initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.15, ease: EASE }}>
            <img src="/hero-person.png" alt="A NuTrack customer holding a delivery bag that reads: you look awesome today" width={1024} height={1365} />
          </motion.div>
          <span className="hs-bub b1"><Leaf size={22} /></span>
          <span className="hs-bub b2"><ChefHat size={20} /></span>
          <span className="hs-bub b3"><Clock3 size={20} /></span>
          <span className="hs-bub b4"><Flame size={18} /></span>
          <motion.div className="hs-badges" {...chip(1.1)}>
            <b>Chef prepared</b><b className="g">Delivered daily</b>
          </motion.div>
          <motion.div className="hs-count" {...chip(1.25)}><strong>17K+</strong><span>Happy<br />clients</span></motion.div>
          <motion.div className="float-card fc-a" {...chip(1.1)}>
            <span className="fc-ico"><Flame size={18} /></span>
            <span><b>1,000 to 1,800</b><i>kcal planned per day</i></span>
          </motion.div>
        </div>
      </div>

      <a href="#plans" className="scroll-cue" aria-label="Scroll to plans"><ChevronDown size={20} /></a>
    </section>
  )
}
