import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { BRAND, waLink } from '../lib/config'
import { InstagramIcon, MailIcon, Wordmark, WhatsAppIcon } from './Brand'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-top">
        <div className="foot-brand">
          <Wordmark height={46} />
          <p>Fresh meal plans cooked for your goal and delivered to your door in {BRAND.cities.join(', ')}.</p>
          <a className="btn btn-lime foot-cta" href={waLink('Hi! I would like to know more.')} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> Chat with a nutritionist</a>
          <div className="foot-social">
            <a className="soc" href={waLink('Hi! I would like to know more.')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon size={22} /></a>
            <a className="soc" href={BRAND.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon size={22} /></a>
            <a className="soc" href={`mailto:${BRAND.email}`} aria-label="Email"><MailIcon size={20} /></a>
          </div>
        </div>
        <nav aria-label="Explore">
          <h4>Explore</h4>
          <Link to="/#plans">Plans</Link><Link to="/#story">How it works</Link><Link to="/#calculator">Calculator</Link><Link to="/blogs">Blog</Link>
        </nav>
        <nav aria-label="Account">
          <h4>Account</h4>
          <Link to="/signup">Sign up</Link><Link to="/login">Sign in</Link><Link to="/cart">Cart</Link><Link to="/contact">Contact</Link>
        </nav>
        <div>
          <h4>Say hello</h4>
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          <span className="foot-cities">{BRAND.cities.map(c => <em key={c}><MapPin size={13} /> {c}</em>)}</span>
        </div>
      </div>
      <div className="foot-giant" aria-hidden>{BRAND.name}</div>
      <div className="wrap foot-end">
        <span>© {new Date().getFullYear()} {BRAND.name} {BRAND.suffix}. All rights reserved.</span>
        <span><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/refund">Refunds</Link></span>
      </div>
    </footer>
  )
}
