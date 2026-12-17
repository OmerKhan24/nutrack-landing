import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, ShoppingBag, UserRound, X } from 'lucide-react'
import { Wordmark } from './Brand'

const LINKS: [string, string][] = [
  ['Plans', '/#plans'],
  ['How it works', '/#story'],
  ['Why us', '/#why'],
  ['Reviews', '/#reviews'],
  ['Contact', '/contact'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const onDark = open
  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''} ${onDark ? 'on-drawer' : ''}`}>
        <div className="nav-in">
          <Link to="/" aria-label="Home"><Wordmark onDark={onDark} height={40} /></Link>
          <nav className="nav-links" aria-label="Primary">
            {LINKS.map(([t, h]) => (<Link key={t} to={h}>{t}</Link>))}
          </nav>
          <div className="nav-act">
            <Link to="/cart" className="icon-btn" aria-label="Cart"><ShoppingBag size={20} strokeWidth={1.6} /></Link>
            <NavLink to="/login" className="icon-btn" aria-label="Sign in"><UserRound size={20} strokeWidth={1.6} /></NavLink>
            <Link to="/signup" className="btn btn-lime nav-cta">Start your plan <ArrowRight size={16} /></Link>
            <button type="button" className="icon-btn burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="drawer" initial={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }} animate={{ clipPath: 'circle(150% at calc(100% - 40px) 36px)' }} exit={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }} transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}>
            <nav aria-label="Mobile">
              {LINKS.map(([t, h], i) => (
                <motion.div key={t} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
                  <Link to={h} onClick={() => setOpen(false)}>{t}</Link>
                </motion.div>
              ))}
            </nav>
            <motion.div className="drawer-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <Link to="/signup" className="btn btn-lime btn-lg" onClick={() => setOpen(false)}>Start your plan <ArrowRight size={18} /></Link>
              <div><Link to="/login" onClick={() => setOpen(false)}>Sign in</Link><Link to="/cart" onClick={() => setOpen(false)}>Cart</Link></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
