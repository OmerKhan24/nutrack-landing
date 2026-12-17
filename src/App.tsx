import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Nav from './components/Nav'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import Home from './pages/Home'
import Signup from './pages/Signup'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Cart from './pages/Cart'
import Account from './pages/Account'
import Blogs from './pages/Blogs'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

type W = Window & { __lenis?: Lenis }

function useSmoothScroll() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    ;(window as W).__lenis = lenis
    let raf = 0
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy(); delete (window as W).__lenis }
  }, [])
  useEffect(() => {
    const l = (window as W).__lenis
    if (hash) {
      const go = () => {
        const el = document.querySelector(hash) as HTMLElement | null
        if (!el) return
        if (l) l.scrollTo(el, { offset: -60 }); else el.scrollIntoView()
      }
      const id = setTimeout(go, 60)
      return () => clearTimeout(id)
    }
    if (l) l.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0)
  }, [pathname, hash])
}

export default function App() {
  useSmoothScroll()
  const { pathname } = useLocation()
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/account" element={<Account />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/privacy" element={<Legal />} />
          <Route path="/terms" element={<Legal />} />
          <Route path="/refund" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {pathname !== '/signup' && <WhatsAppFloat />}
    </>
  )
}
