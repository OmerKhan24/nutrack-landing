import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Reveal, SplitHeading } from './ui'

const QA = [
  ['Where do you deliver?', 'We deliver fresh in Karachi, Lahore, Islamabad and Faisalabad. Pick your city when you sign up and we show you the right payment details.'],
  ['How is the price worked out?', 'It depends on the plan and how long you subscribe. Two weeks is PKR 31,000 and a month is PKR 62,000, shown to you before you pay anything.'],
  ['When does my plan start?', 'You choose the start date. Orders placed before 8 PM can start tomorrow, and orders after 8 PM start the day after.'],
  ['How do I pay?', 'Transfer to the account shown for your city, or send by EasyPaisa or JazzCash, then upload a screenshot of the receipt. Our team confirms your order by phone.'],
  ['What about allergies and special diets?', 'Tell us in the notes box when you sign up. Your nutritionist reads it before your first meal is cooked.'],
  ['Who looks after my progress?', 'A personal nutritionist checks in on WhatsApp every week, reviews how you are doing and adjusts your plan.'],
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="section paper" aria-labelledby="faq-h">
      <div className="wrap faq">
        <div className="faq-head">
          <SplitHeading id="faq-h" className="h2" text="Questions, answered" />
          <Reveal delay={0.1}><p className="lead">Still unsure? Message us on WhatsApp and a real person replies.</p></Reveal>
        </div>
        <div className="faq-list">
          {QA.map(([q, a], i) => (
            <Reveal key={q} delay={i * 0.05}>
              <div className={`qa ${open === i ? 'open' : ''}`}>
                <h3>
                  <button type="button" aria-expanded={open === i} aria-controls={`qa-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                    <span>{q}</span><Plus size={22} strokeWidth={1.8} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div id={`qa-${i}`} role="region" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} style={{ overflow: 'hidden' }}>
                      <p>{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
