import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react'
import { apiFetch } from '../lib/api'

/** Sign-in shell. Posts to the same /auth/login contract; success routing is wired later. */
export default function Login() {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [t, setT] = useState({ email: false, pw: false })
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const eErr = t.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? 'Enter a valid email address.' : ''
  const pErr = t.pw && pw.length < 1 ? 'Enter your password.' : ''
  async function go(e: React.FormEvent) {
    e.preventDefault(); setT({ email: true, pw: true })
    if (!email || !pw || eErr) return
    setBusy(true); setMsg('')
    try { await apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ email, password: pw }) }) }
    catch (x) { setMsg(x instanceof Error ? x.message : 'Could not sign in.') }
    setBusy(false)
  }
  return (
    <section className="page auth">
      <div className="su-bg" aria-hidden><span className="sun" /><span className="ring r1" /></div>
      <form className="auth-card" onSubmit={go} noValidate>
        <h1>Welcome back</h1>
        <p className="muted">Sign in to manage your plan.</p>
        <div className={`fld ${eErr ? 'has-err' : ''}`}>
          <label htmlFor="f-lemail">Email<i>*</i></label>
          <input id="f-lemail" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setT((s) => ({ ...s, email: true }))} aria-invalid={!!eErr} />
          {eErr && <p className="fld-err" role="alert"><AlertCircle size={15} /> {eErr}</p>}
        </div>
        <div className={`fld ${pErr ? 'has-err' : ''}`}>
          <label htmlFor="f-lpw">Password<i>*</i></label>
          <input id="f-lpw" type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} onBlur={() => setT((s) => ({ ...s, pw: true }))} aria-invalid={!!pErr} />
          {pErr && <p className="fld-err" role="alert"><AlertCircle size={15} /> {pErr}</p>}
        </div>
        {msg && <p className="fld-err banner" role="alert"><AlertCircle size={16} /> {msg}</p>}
        <button className="btn btn-lime btn-lg" disabled={busy}>{busy ? <><Loader2 size={18} className="spin" /> Signing in…</> : <>Sign in <ArrowRight size={18} /></>}</button>
        <p className="muted small">New here? <Link to="/signup">Build your plan</Link></p>
      </form>
    </section>
  )
}
