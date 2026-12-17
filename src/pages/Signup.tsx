import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, ArrowLeft, ArrowRight, Check, ChevronDown, FileCheck2, Flame, ImageUp, Loader2, ShieldCheck, TrendingDown, Equal, X } from 'lucide-react'
import { apiFetch } from '../lib/api'
import { usePricing } from '../lib/usePricing'
import { BRAND, DURATION_LABELS, PLANS, PLAN_LABELS, money, waLink } from '../lib/config'
import { trackPixel } from '../lib/pixel'
import { INITIAL, STEPS, bmiInfo, earliestStart, getBMI, getTDEE, validateField, validateProof, validateStep, type Values } from '../lib/validate'
import { WhatsAppIcon } from '../components/Brand'
import { CountUp } from '../components/ui'

interface City { id: number; city: string; bank_name: string; account_title: string; account_number: string; easypaisa: string | null; jazzcash: string | null }
type Errors = Partial<Record<keyof Values, string>>
const DRAFT = 'nt_signup_draft_v1'

/* ───────── small field primitives ───────── */
function Field({ id, label, optional, error, hint, children, className = '' }: { id: string; label: string; optional?: boolean; error?: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`fld ${error ? 'has-err' : ''} ${className}`}>
      <label htmlFor={`f-${id}`}>{label}{optional ? <em>optional</em> : <i aria-hidden>*</i>}</label>
      {children}
      {hint && !error && <p className="fld-hint" id={`h-${id}`}>{hint}</p>}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p key="e" id={`e-${id}`} className="fld-err" role="alert" initial={{ height: 0, opacity: 0, y: -4 }} animate={{ height: 'auto', opacity: 1, y: 0 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
            <AlertCircle size={15} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Signup() {
  const [params] = useSearchParams()
  const { pricing } = usePricing()
  const [v, setV] = useState<Values>(() => {
    try { return { ...INITIAL, ...(JSON.parse(sessionStorage.getItem(DRAFT) || '{}') as Partial<Values>) } } catch { return INITIAL }
  })
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [done, setDone] = useState(false)
  const [cities, setCities] = useState<City[]>([])
  const [proof, setProof] = useState<File | null>(null)
  const [proofTouched, setProofTouched] = useState(false)
  const [drag, setDrag] = useState(false)
  const [busy, setBusy] = useState(false)
  const [apiErr, setApiErr] = useState('')
  const [shakeOn, setShakeOn] = useState(false)
  const bump = () => { setShakeOn(true); setTimeout(() => setShakeOn(false), 520) }
  const card = useRef<HTMLDivElement>(null)

  const set = (k: keyof Values, val: string) => setV((s) => ({ ...s, [k]: val }))
  const blur = (k: keyof Values) => setTouched((t) => ({ ...t, [k]: true }))

  useEffect(() => { try { sessionStorage.setItem(DRAFT, JSON.stringify(v)) } catch { /* ignore */ } }, [v])
  useEffect(() => {
    const p = params.get('plan')
    if (p && pricing[p]) setV((s) => ({ ...s, plan_type: p }))
  }, [params, pricing])
  useEffect(() => { apiFetch('/cities').then(setCities).catch(() => {}) }, [])

  const err = (k: keyof Values) => (touched[k] ? validateField(k, v) : '')
  const city = cities.find((c) => c.city === v.city) ?? null
  const price = pricing[v.plan_type]?.[v.plan_duration] ?? 0
  const tdee = getTDEE(v)
  const bmi = getBMI(v)
  const proofErr = proofTouched ? validateProof(proof) : ''
  const last = STEPS.length // payment step index
  const progress = (step + (done ? 1 : 0)) / (last + 1)

  const toTop = () => card.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  function focusFirst(errs: Errors, fields: (keyof Values)[]) {
    const k = fields.find((f) => errs[f])
    if (!k) return
    const el = document.getElementById(`f-${k}`) ?? document.querySelector<HTMLElement>(`[data-group="${k}"] input`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    ;(el as HTMLElement | null)?.focus({ preventScroll: true })
  }

  function next() {
    const errs = validateStep(step, v)
    const fields = STEPS[step].fields
    setTouched((t) => ({ ...t, ...Object.fromEntries(fields.map((f) => [f, true])) }))
    if (Object.keys(errs).length) { bump(); focusFirst(errs, fields); return }
    if (step === STEPS.length - 1) trackPixel('InitiateCheckout')
    setDir(1); setStep(step + 1); toTop()
  }
  function back() { setDir(-1); setStep(Math.max(0, step - 1)); toTop() }

  async function submit() {
    setProofTouched(true)
    if (validateProof(proof)) { bump(); return }
    setBusy(true); setApiErr('')
    try {
      const fd = new FormData()
      Object.entries(v).forEach(([k, val]) => { if (val) fd.append(k, val) })
      ;['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach((k) => { const x = localStorage.getItem(k); if (x) fd.append(k, x) })
      fd.append('payment_proof', proof as File)
      await apiFetch('/leads', { method: 'POST', body: fd })
      trackPixel('CompleteRegistration', { value: price || 0, currency: 'PKR' })
      trackPixel('SubscribedButtonclick')
      try { sessionStorage.removeItem(DRAFT) } catch { /* ignore */ }
      setDone(true); toTop()
    } catch (e) { setApiErr(e instanceof Error ? e.message : 'Something went wrong. Please try again.') }
    setBusy(false)
  }

  const pickFile = (f: File | null | undefined) => { if (f) { setProof(f); setProofTouched(true) } }
  const planName = v.plan_type ? PLAN_LABELS[v.plan_type] ?? v.plan_type : 'Not chosen'
  const dateMin = useMemo(() => earliestStart(), [])

  const variants = { enter: (d: number) => ({ opacity: 0, x: d * 40 }), center: { opacity: 1, x: 0 }, exit: (d: number) => ({ opacity: 0, x: d * -40 }) }

  return (
    <section className="su" aria-labelledby="su-h">
      <div className="su-bg" aria-hidden><span className="sun" /><span className="ring r1" /><span className="ring r2" /></div>
      <div className="wrap su-grid">
        {/* ───── left: story + live summary ───── */}
        <aside className="su-aside">
          <p className="hero-pill"><span className="dot" /> Takes about two minutes</p>
          <h1 id="su-h" className="su-title">Your body.{' '}<br />Your plan.{' '}<br />Your price.</h1>
          <p className="lead">We calculate your macros and your total on the spot, before you pay anything.</p>

          <ol className="stepper" aria-label="Progress">
            {[...STEPS.map((s) => s.title), 'Payment'].map((t, i) => (
              <li key={t} className={`${i === step && !done ? 'now' : ''} ${i < step || done ? 'ok' : ''}`}>
                <span className="st-dot">{i < step || done ? <Check size={14} strokeWidth={3} /> : i + 1}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>

          <div className="su-sum" aria-live="polite">
            <div className="sum-row"><span>Plan</span><b>{planName}</b></div>
            <div className="sum-row"><span>Length</span><b>{v.plan_duration ? DURATION_LABELS[v.plan_duration] : 'Not chosen'}</b></div>
            <div className="sum-row"><span>City</span><b>{v.city || 'Not chosen'}</b></div>
            <div className="sum-total"><span>Total</span><b>{price ? <>PKR <CountUp key={price} to={price} duration={0.7} /></> : 'PKR 0'}</b></div>
          </div>
          <p className="su-trust"><ShieldCheck size={18} /> Your details go to our team only. We never share them.</p>
        </aside>

        {/* ───── right: the form ───── */}
        <div className="su-card" ref={card}>
          <div className="su-prog" aria-hidden><i style={{ transform: `scaleX(${progress})` }} /></div>

          {done ? (
            <motion.div className="su-done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
              <svg viewBox="0 0 120 120" className="tick" aria-hidden>
                <circle cx="60" cy="60" r="54" />
                <path d="M36 62l16 16 32-36" />
              </svg>
              <h2>Request received</h2>
              <p>Thank you, <b>{v.name}</b>. Our team will contact you on <b>{v.phone}</b> to confirm your plan details.</p>
              <div className="su-done-act">
                <a className="btn btn-lime btn-lg" href={waLink(`Hi ${BRAND.name}! I just placed a request for the ${planName} plan.`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> Chat on WhatsApp</a>
                <Link className="btn btn-dark-ghost btn-lg" to="/">Back to home</Link>
              </div>
            </motion.div>
          ) : (
            <form noValidate onSubmit={(e) => { e.preventDefault(); step === last ? submit() : next() }} className={shakeOn ? 'shake-once' : ''}>
              <div className="su-head">
                <span className="su-count">Step {step + 1} of {last + 1}</span>
                <h2>{step < last ? STEPS[step].title : 'Payment'}</h2>
                <p>{step < last ? STEPS[step].hint : 'Review your plan and upload your transfer receipt.'}</p>
              </div>

              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.div key={step} custom={dir} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}>

                  {/* STEP 1: about you */}
                  {step === 0 && (
                    <div className="grid2">
                      <Field id="name" label="Full name" error={err('name')}>
                        <input id="f-name" autoComplete="name" value={v.name} placeholder="Your full name" onChange={(e) => set('name', e.target.value)} onBlur={() => blur('name')} aria-invalid={!!err('name')} aria-describedby={err('name') ? 'e-name' : undefined} />
                      </Field>
                      <Field id="email" label="Email address" error={err('email')}>
                        <input id="f-email" type="email" autoComplete="email" inputMode="email" value={v.email} placeholder="you@example.com" onChange={(e) => set('email', e.target.value)} onBlur={() => blur('email')} aria-invalid={!!err('email')} aria-describedby={err('email') ? 'e-email' : undefined} />
                      </Field>
                      <Field id="age" label="Age" error={err('age')}>
                        <input id="f-age" type="number" inputMode="numeric" min={10} max={80} value={v.age} placeholder="e.g. 28" onChange={(e) => set('age', e.target.value)} onBlur={() => blur('age')} aria-invalid={!!err('age')} aria-describedby={err('age') ? 'e-age' : undefined} />
                      </Field>
                      <div className="fld" data-group="gender">
                        <span className="lbl" id="l-gender">Gender<i aria-hidden>*</i></span>
                        <div className="segr" role="radiogroup" aria-labelledby="l-gender">
                          {(['female', 'male'] as const).map((g) => (
                            <label key={g} className={v.gender === g ? 'on' : ''}>
                              <input type="radio" name="gender" value={g} checked={v.gender === g} onChange={() => set('gender', g)} />
                              {v.gender === g && <motion.i layoutId="segr-gender" className="segr-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                              <span>{g === 'female' ? 'Female' : 'Male'}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div className="grid3 full">
                        <Field id="height_feet" label="Height (ft)" error={err('height_feet')}>
                          <input id="f-height_feet" type="number" inputMode="numeric" min={3} max={7} value={v.height_feet} placeholder="5" onChange={(e) => set('height_feet', e.target.value)} onBlur={() => blur('height_feet')} aria-invalid={!!err('height_feet')} aria-describedby={err('height_feet') ? 'e-height_feet' : undefined} />
                        </Field>
                        <Field id="height_inches" label="Height (in)" optional error={err('height_inches')}>
                          <input id="f-height_inches" type="number" inputMode="numeric" min={0} max={11} value={v.height_inches} placeholder="7" onChange={(e) => set('height_inches', e.target.value)} onBlur={() => blur('height_inches')} aria-invalid={!!err('height_inches')} aria-describedby={err('height_inches') ? 'e-height_inches' : undefined} />
                        </Field>
                        <Field id="weight_kg" label="Weight (kg)" error={err('weight_kg')}>
                          <input id="f-weight_kg" type="number" inputMode="decimal" min={30} max={200} step="0.5" value={v.weight_kg} placeholder="65" onChange={(e) => set('weight_kg', e.target.value)} onBlur={() => blur('weight_kg')} aria-invalid={!!err('weight_kg')} aria-describedby={err('weight_kg') ? 'e-weight_kg' : undefined} />
                        </Field>
                      </div>
                      <Field id="activity_level" label="Activity level" className="full">
                        <div className="sel">
                          <select id="f-activity_level" value={v.activity_level} onChange={(e) => set('activity_level', e.target.value)}>
                            <option value="sedentary">Sedentary: little or no exercise, desk job (×1.2)</option>
                            <option value="lightly_active">Lightly active: light exercise 1 to 3 days a week (×1.375)</option>
                            <option value="moderately_active">Moderately active: moderate exercise 3 to 5 days (×1.55)</option>
                            <option value="very_active">Very active: hard exercise 6 to 7 days (×1.725)</option>
                          </select><ChevronDown size={18} />
                        </div>
                      </Field>
                    </div>
                  )}

                  {/* STEP 2: plan */}
                  {step === 1 && (
                    <div className="stack">
                      <div className={`fld ${err('plan_type') ? 'has-err' : ''}`} data-group="plan_type">
                        <span className="lbl" id="l-plan">Choose your diet plan<i aria-hidden>*</i></span>
                        <div className="pick3" role="radiogroup" aria-labelledby="l-plan">
                          {Object.keys(pricing).map((id) => {
                            const meta = PLANS.find((p) => p.id === id)
                            return (
                              <label key={id} className={`pick ${v.plan_type === id ? 'on' : ''}`} style={{ ['--tint' as string]: meta?.tint }}>
                                <input type="radio" name="plan_type" value={id} checked={v.plan_type === id} onChange={() => { set('plan_type', id); blur('plan_type') }} />
                                {meta && <img src={meta.image} alt="" width={120} height={120} loading="lazy" />}
                                <b>{PLAN_LABELS[id] ?? id}</b>
                                <small>{meta?.line}</small>
                                <span className="pick-tick"><Check size={14} strokeWidth={3} /></span>
                              </label>
                            )
                          })}
                        </div>
                        {err('plan_type') && <p className="fld-err" role="alert"><AlertCircle size={15} /> {err('plan_type')}</p>}
                      </div>

                      <div className="fld" data-group="diet_goal">
                        <span className="lbl" id="l-goal">Your goal<i aria-hidden>*</i></span>
                        <div className="segr" role="radiogroup" aria-labelledby="l-goal">
                          {[{ k: 'weight_loss', l: 'Weight loss', I: TrendingDown }, { k: 'maintain_weight', l: 'Maintain weight', I: Equal }].map(({ k, l, I }) => (
                            <label key={k} className={v.diet_goal === k ? 'on' : ''}>
                              <input type="radio" name="diet_goal" value={k} checked={v.diet_goal === k} onChange={() => set('diet_goal', k)} />
                              {v.diet_goal === k && <motion.i layoutId="segr-goal" className="segr-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                              <span><I size={17} /> {l}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className={`fld ${err('plan_duration') ? 'has-err' : ''}`} data-group="plan_duration">
                        <span className="lbl" id="l-dur">Subscription length<i aria-hidden>*</i></span>
                        <div className="pick2" role="radiogroup" aria-labelledby="l-dur">
                          {Object.keys(pricing[v.plan_type] ?? pricing[Object.keys(pricing)[0]] ?? {}).map((d) => (
                            <label key={d} className={`pick row ${v.plan_duration === d ? 'on' : ''}`}>
                              <input type="radio" name="plan_duration" value={d} checked={v.plan_duration === d} onChange={() => { set('plan_duration', d); blur('plan_duration') }} />
                              <b>{DURATION_LABELS[d] ?? d.replace(/_/g, ' ')}</b>
                              <small>{pricing[v.plan_type]?.[d] ? `PKR ${money(pricing[v.plan_type][d])}` : 'Choose a plan to see price'}</small>
                              <span className="pick-tick"><Check size={14} strokeWidth={3} /></span>
                            </label>
                          ))}
                        </div>
                        {err('plan_duration') && <p className="fld-err" role="alert"><AlertCircle size={15} /> {err('plan_duration')}</p>}
                      </div>

                      <div className="grid2">
                        <Field id="diet_experience" label="How long have you been on a diet?" error={err('diet_experience')}>
                          <div className="sel">
                            <select id="f-diet_experience" value={v.diet_experience} onChange={(e) => { set('diet_experience', e.target.value); blur('diet_experience') }} aria-invalid={!!err('diet_experience')} aria-describedby={err('diet_experience') ? 'e-diet_experience' : undefined}>
                              <option value="">Select…</option>
                              <option value="never">Never tried before</option>
                              <option value="less_6_months">Less than 6 months</option>
                              <option value="6_to_12_months">6 to 12 months</option>
                              <option value="1_to_2_years">1 to 2 years</option>
                              <option value="2_plus_years">2+ years</option>
                            </select><ChevronDown size={18} />
                          </div>
                        </Field>
                        <Field id="requested_start_date" label="Delivery start date" error={err('requested_start_date')} hint="Orders placed after 8 PM start the day after tomorrow.">
                          <input id="f-requested_start_date" type="date" min={dateMin} value={v.requested_start_date} onChange={(e) => set('requested_start_date', e.target.value)} onBlur={() => blur('requested_start_date')} aria-invalid={!!err('requested_start_date')} aria-describedby={err('requested_start_date') ? 'e-requested_start_date' : 'h-requested_start_date'} />
                        </Field>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: delivery */}
                  {step === 2 && (
                    <div className="grid2">
                      <Field id="phone" label="Phone / WhatsApp" error={err('phone')}>
                        <input id="f-phone" type="tel" autoComplete="tel" inputMode="tel" value={v.phone} placeholder="03xx-xxxxxxx" onChange={(e) => set('phone', e.target.value)} onBlur={() => blur('phone')} aria-invalid={!!err('phone')} aria-describedby={err('phone') ? 'e-phone' : undefined} />
                      </Field>
                      <Field id="phone2" label="Second phone number" optional error={err('phone2')}>
                        <input id="f-phone2" type="tel" inputMode="tel" value={v.phone2} placeholder="03xx-xxxxxxx" onChange={(e) => set('phone2', e.target.value)} onBlur={() => blur('phone2')} aria-invalid={!!err('phone2')} aria-describedby={err('phone2') ? 'e-phone2' : undefined} />
                      </Field>
                      <Field id="city" label="City" error={err('city')}>
                        <div className="sel">
                          <select id="f-city" value={v.city} autoComplete="address-level2" onChange={(e) => { set('city', e.target.value); blur('city') }} aria-invalid={!!err('city')} aria-describedby={err('city') ? 'e-city' : undefined}>
                            <option value="">Select your city…</option>
                            {cities.map((c) => <option key={c.id} value={c.city}>{c.city}</option>)}
                          </select><ChevronDown size={18} />
                        </div>
                      </Field>
                      <Field id="how_heard" label="How did you hear about us?" error={err('how_heard')}>
                        <div className="sel">
                          <select id="f-how_heard" value={v.how_heard} onChange={(e) => { set('how_heard', e.target.value); blur('how_heard') }} aria-invalid={!!err('how_heard')} aria-describedby={err('how_heard') ? 'e-how_heard' : undefined}>
                            <option value="">Select…</option>
                            <option value="facebook_instagram">Facebook / Instagram</option>
                            <option value="tiktok">TikTok</option>
                            <option value="friends_family">Friends &amp; family</option>
                            <option value="influencer">An influencer</option>
                          </select><ChevronDown size={18} />
                        </div>
                      </Field>
                      <Field id="delivery_address" label="Delivery address" error={err('delivery_address')} className="full">
                        <textarea id="f-delivery_address" rows={3} autoComplete="street-address" value={v.delivery_address} placeholder="House or flat number, street, area…" onChange={(e) => set('delivery_address', e.target.value)} onBlur={() => blur('delivery_address')} aria-invalid={!!err('delivery_address')} aria-describedby={err('delivery_address') ? 'e-delivery_address' : undefined} />
                      </Field>
                      <Field id="notes" label="Allergies or special instructions" optional className="full">
                        <textarea id="f-notes" rows={2} value={v.notes} placeholder="e.g. Peanut allergy, no spicy food…" onChange={(e) => set('notes', e.target.value)} />
                      </Field>
                    </div>
                  )}

                  {/* STEP 4: payment */}
                  {step === last && (
                    <div className="stack">
                      <div className="pay-grid">
                        <div className="panel">
                          <h3>Your plan</h3>
                          {[['Name', v.name], ['Plan', planName], ['Length', DURATION_LABELS[v.plan_duration] ?? ''], ['City', v.city], ['Start date', v.requested_start_date]].map(([k, val]) => (
                            <div className="sum-row" key={k}><span>{k}</span><b>{val || '-'}</b></div>
                          ))}
                          <div className="sum-total"><span>Total amount</span><b>PKR {money(price)}</b></div>
                        </div>
                        <div className="panel">
                          <h3>Pay to {city ? city.city : 'your city'}</h3>
                          {city ? (
                            <>
                              {([['Bank', city.bank_name], ['Account title', city.account_title], ['Account number', city.account_number], ...(city.easypaisa ? [['EasyPaisa', city.easypaisa]] : []), ...(city.jazzcash ? [['JazzCash', city.jazzcash]] : [])] as string[][]).map(([k, val]) => (
                                <div className="sum-row" key={k}><span>{k}</span><b>{val}</b></div>
                              ))}
                            </>
                          ) : <p className="muted">No bank details found for your city. Our team will share them when they contact you.</p>}
                        </div>
                      </div>

                      {tdee > 0 && (
                        <div className="panel macros">
                          <h3>Your nutrition profile</h3>
                          <div className="m3">
                            <div><Flame size={18} /><b>{tdee.toLocaleString()}</b><small>kcal you burn daily</small></div>
                            <div><Flame size={18} /><b>{v.gender === 'male' ? '1,400–1,800' : '1,000–1,200'}</b><small>kcal from {BRAND.name}</small></div>
                            {bmi > 0 && <div><Flame size={18} /><b style={{ color: bmiInfo(bmi).color }}>{bmi}</b><small>BMI · {bmiInfo(bmi).label}</small></div>}
                          </div>
                          <p className="muted">Calculated from your weight and height. Our plan is deliberately lower than your daily burn, as a controlled calorie deficit.</p>
                        </div>
                      )}

                      <div className={`fld ${proofErr ? 'has-err' : ''}`}>
                        <span className="lbl" id="l-proof">Upload payment proof<i aria-hidden>*</i></span>
                        <p className="fld-hint">Your bank transfer or EasyPaisa screenshot. We cannot confirm your order without it.</p>
                        <label
                          className={`drop ${drag ? 'drag' : ''} ${proof && !proofErr ? 'has' : ''}`}
                          onDragOver={(e) => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)}
                          onDrop={(e) => { e.preventDefault(); setDrag(false); pickFile(e.dataTransfer.files?.[0]) }}
                        >
                          <input id="f-proof" type="file" accept=".webp,.jpeg,.jpg,.png,.heic,.pdf" aria-labelledby="l-proof" aria-invalid={!!proofErr} onChange={(e) => pickFile(e.target.files?.[0])} />
                          {proof && !proofErr ? (
                            <span className="drop-in"><FileCheck2 size={30} strokeWidth={1.5} /><b>{proof.name}</b><small>{(proof.size / 1024).toFixed(0)} KB · tap to replace</small></span>
                          ) : (
                            <span className="drop-in"><ImageUp size={30} strokeWidth={1.5} /><b>Drop your receipt here or tap to browse</b><small>JPG, PNG, WEBP, HEIC or PDF · max 5 MB</small></span>
                          )}
                          {proof && <button type="button" className="drop-x" aria-label="Remove file" onClick={(e) => { e.preventDefault(); setProof(null) }}><X size={16} /></button>}
                        </label>
                        {proofErr && <p className="fld-err" role="alert"><AlertCircle size={15} /> {proofErr}</p>}
                      </div>
                      {apiErr && <p className="fld-err banner" role="alert"><AlertCircle size={16} /> {apiErr}</p>}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="su-nav">
                {step > 0 ? <button type="button" className="btn btn-dark-ghost" onClick={back}><ArrowLeft size={17} /> Back</button> : <span />}
                <button type="submit" className="btn btn-lime btn-lg" disabled={busy}>
                  {busy ? <><Loader2 size={18} className="spin" /> Submitting…</> : step === last ? <>Confirm &amp; submit order <Check size={18} /></> : step === last - 1 ? <>See my plan &amp; price <ArrowRight size={18} /></> : <>Continue <ArrowRight size={18} /></>}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
