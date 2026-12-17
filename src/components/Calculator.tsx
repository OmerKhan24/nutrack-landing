import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { INITIAL, bmiInfo, getBMI, getTDEE, validateField, type Values } from '../lib/validate'
import { Reveal, SplitHeading } from './ui'

/** The live thing: type your numbers, see your estimate, jump into signup with a suggested plan. */
export default function Calculator() {
  const [v, setV] = useState<Values>({ ...INITIAL, age: '28', height_feet: '5', height_inches: '6', weight_kg: '70' })
  const set = (k: keyof Values, val: string) => setV((s) => ({ ...s, [k]: val }))
  const tdee = useMemo(() => getTDEE(v), [v])
  const bmi = useMemo(() => getBMI(v), [v])
  const info = bmi ? bmiInfo(bmi) : null
  const suggested = v.gender === 'female' && bmi >= 25 ? 'pcos' : bmi >= 25 ? 'keto' : 'protein'
  const pct = bmi ? Math.min(100, Math.max(0, ((bmi - 15) / 25) * 100)) : 0
  const err = (k: keyof Values) => validateField(k, v)

  const num = (k: keyof Values, label: string, unit: string, extra: object = {}) => (
    <label className="calc-f">
      <span>{label}</span>
      <div className={`calc-in ${err(k) ? 'bad' : ''}`}>
        <input inputMode="decimal" type="number" value={v[k]} onChange={(e) => set(k, e.target.value)} {...extra} aria-invalid={!!err(k)} />
        <em>{unit}</em>
      </div>
    </label>
  )

  return (
    <section id="calculator" className="section paper" aria-labelledby="calc-h">
      <div className="wrap calc">
        <div className="calc-copy">
          <SplitHeading id="calc-h" className="h2" text="See your numbers in ten seconds" />
          <Reveal delay={0.12}><p className="lead">A quick estimate of what your body burns and where you sit today. Your nutritionist refines it once you join.</p></Reveal>
          <Reveal delay={0.2}>
            <div className="calc-form">
              <div className="seg wide" role="group" aria-label="Gender">
                {(['female', 'male'] as const).map((g) => (
                  <button key={g} type="button" aria-pressed={v.gender === g} className={v.gender === g ? 'on' : ''} onClick={() => set('gender', g)}>
                    {v.gender === g && <motion.span layoutId="seg-calc-gender" className="seg-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}<span>{g === 'female' ? 'Female' : 'Male'}</span>
                  </button>
                ))}
              </div>
              <div className="calc-row">
                {num('age', 'Age', 'yrs')}
                {num('weight_kg', 'Weight', 'kg')}
              </div>
              <div className="calc-row">
                {num('height_feet', 'Height', 'ft')}
                {num('height_inches', 'Inches', 'in')}
              </div>
              <label className="calc-f">
                <span>Activity</span>
                <div className="calc-in sel">
                  <select value={v.activity_level} onChange={(e) => set('activity_level', e.target.value)}>
                    <option value="sedentary">Desk job, little exercise</option>
                    <option value="lightly_active">Light exercise 1 to 3 days</option>
                    <option value="moderately_active">Moderate exercise 3 to 5 days</option>
                    <option value="very_active">Hard exercise 6 to 7 days</option>
                  </select>
                </div>
              </label>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="calc-result-wrap">
          <div className="calc-result" aria-live="polite">
            {tdee ? (
              <>
                <p className="cr-k">You burn about</p>
                <p className="cr-big"><span>{tdee.toLocaleString()}</span><small>kcal / day</small></p>
                <div className="bmi">
                  <div className="bmi-top"><span>BMI</span><b style={{ color: info!.color }}>{bmi} · {info!.label}</b></div>
                  <div className="bmi-bar"><i style={{ left: `${pct}%` }} /></div>
                  <div className="bmi-scale"><span>15</span><span>25</span><span>40</span></div>
                </div>
                <p className="cr-note">NuTrack plans run {v.gender === 'male' ? '1,400 to 1,800' : '1,000 to 1,200'} kcal a day, a controlled deficit that is lower than your burn.</p>
                <Link to={`/signup?plan=${suggested}`} className="btn btn-lime btn-lg">Start with the {suggested === 'pcos' ? 'PCOS' : suggested === 'keto' ? 'Keto' : 'Protein'} plan <ArrowRight size={18} /></Link>
              </>
            ) : (
              <p className="cr-empty">Enter a realistic age, height and weight in kg to see your estimate.</p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
