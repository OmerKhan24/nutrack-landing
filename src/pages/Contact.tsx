import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { BRAND, waLink } from '../lib/config'
import { InstagramIcon, WhatsAppIcon } from '../components/Brand'
import { Reveal, SplitHeading } from '../components/ui'

export default function Contact() {
  const items = [
    { t: 'WhatsApp', s: 'Fastest. We reply during the day.', href: waLink(`Hi ${BRAND.name}! I'd like to get in touch.`), I: WhatsAppIcon },
    { t: 'Email', s: BRAND.email, href: `mailto:${BRAND.email}`, I: () => <Mail size={24} strokeWidth={1.6} /> },
    { t: 'Instagram', s: 'Meals, results and daily updates.', href: BRAND.instagram, I: InstagramIcon },
  ]
  return (
    <section className="page light-page" aria-labelledby="c-h">
      <div className="wrap contact">
        <div>
          <SplitHeading as="h1" id="c-h" className="page-h" text="Say hello" />
          <Reveal delay={0.1}><p className="lead">Questions about a plan, your order or delivery in your city? We are a message away.</p></Reveal>
          <Reveal delay={0.2}><p className="loc"><MapPin size={18} /> Delivering in {BRAND.cities.join(', ')}</p></Reveal>
        </div>
        <div className="contact-cards">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={0.1 + i * 0.08}>
              <a className="c-card" href={it.href} target={it.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer">
                <span className="c-ico"><it.I size={24} /></span>
                <span><b>{it.t}</b><i>{it.s}</i></span>
                <ArrowUpRight size={22} />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
