// Field validators for the signup form. Each returns an error message, or '' when valid.
// Rules match the live form (SignupSection.tsx) and add per-field messages.
export const isPkPhone = (p: string) => /^(\+923|00923|03)\d{9}$/.test(p.replace(/[\s-]/g, ''))

export type Values = {
  name: string; email: string; age: string; gender: string
  height_feet: string; height_inches: string; weight_kg: string
  activity_level: string; plan_type: string; diet_goal: string
  diet_experience: string; plan_duration: string; requested_start_date: string
  phone: string; phone2: string; delivery_address: string; city: string
  how_heard: string; notes: string
}

export const INITIAL: Values = {
  name: '', email: '', age: '', gender: 'female',
  height_feet: '', height_inches: '0', weight_kg: '',
  activity_level: 'lightly_active', plan_type: '',
  diet_goal: 'weight_loss', diet_experience: '',
  plan_duration: '', requested_start_date: '',
  phone: '', phone2: '', delivery_address: '', city: '', how_heard: '', notes: '',
}

// Orders after 8 PM start the day after tomorrow, otherwise tomorrow.
export function earliestStart(now = new Date()): string {
  const d = new Date(now)
  d.setDate(d.getDate() + (now.getHours() >= 20 ? 2 : 1))
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function validateField(k: keyof Values, v: Values): string {
  const val = v[k]
  const need = (msg: string) => (!String(val).trim() ? msg : '')
  switch (k) {
    case 'name': {
      const e = need('Enter your full name.')
      return e || (val.trim().length < 2 ? 'Name looks too short.' : '')
    }
    case 'email': {
      const e = need('Enter your email address.')
      return e || (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim()) ? '' : 'That email address does not look right.')
    }
    case 'age': {
      const e = need('Enter your age.')
      const n = Number(val)
      return e || (Number.isInteger(n) && n >= 10 && n <= 80 ? '' : 'Age must be a whole number from 10 to 80.')
    }
    case 'height_feet': {
      const e = need('Enter your height in feet.')
      const n = Number(val)
      return e || (Number.isInteger(n) && n >= 3 && n <= 7 ? '' : 'Feet must be from 3 to 7.')
    }
    case 'height_inches': {
      if (val === '') return ''
      const n = Number(val)
      return Number.isInteger(n) && n >= 0 && n <= 11 ? '' : 'Inches must be from 0 to 11.'
    }
    case 'weight_kg': {
      const e = need('Enter your weight in kg.')
      const n = Number(val)
      return e || (n >= 30 && n <= 200 ? '' : 'Weight must be 30 to 200 kg. Enter kilograms, not pounds.')
    }
    case 'plan_type': return need('Choose a plan.')
    case 'plan_duration': return need('Choose how long you want to subscribe.')
    case 'diet_experience': return need('Tell us how long you have been dieting.')
    case 'requested_start_date': {
      const e = need('Pick a start date.')
      return e || (val < earliestStart() ? 'The earliest start date is ' + earliestStart() + '.' : '')
    }
    case 'phone': {
      const e = need('Enter your phone or WhatsApp number.')
      return e || (isPkPhone(val) ? '' : 'Use 03xx xxxxxxx or +923xx xxxxxxx.')
    }
    case 'phone2': return val && !isPkPhone(val) ? 'Use 03xx xxxxxxx or +923xx xxxxxxx.' : ''
    case 'city': return need('Choose your city.')
    case 'delivery_address': {
      const e = need('Enter your delivery address.')
      return e || (val.trim().length < 10 ? 'Add house number, street and area.' : '')
    }
    case 'how_heard': return need('Tell us where you heard about us.')
    default: return ''
  }
}

// Fields grouped per step (the fields themselves are unchanged from the live form).
export const STEPS: { id: string; title: string; hint: string; fields: (keyof Values)[] }[] = [
  { id: 'body', title: 'About you', hint: 'So we can size your macros.', fields: ['name', 'email', 'age', 'gender', 'height_feet', 'height_inches', 'weight_kg', 'activity_level'] },
  { id: 'plan', title: 'Your plan', hint: 'Pick the plan, goal and length.', fields: ['plan_type', 'diet_goal', 'diet_experience', 'plan_duration', 'requested_start_date'] },
  { id: 'delivery', title: 'Delivery', hint: 'Where and how we reach you.', fields: ['phone', 'phone2', 'city', 'how_heard', 'delivery_address', 'notes'] },
]

export function validateStep(stepIndex: number, v: Values): Partial<Record<keyof Values, string>> {
  const errs: Partial<Record<keyof Values, string>> = {}
  for (const f of STEPS[stepIndex].fields) {
    const m = validateField(f, v)
    if (m) errs[f] = m
  }
  return errs
}

export function validateProof(f: File | null): string {
  if (!f) return 'Upload your transfer screenshot or receipt.'
  if (f.size > 5 * 1024 * 1024) return 'That file is over 5 MB.'
  if (!/\.(jpe?g|png|webp|heic|pdf)$/i.test(f.name)) return 'Use a JPG, PNG, WEBP, HEIC or PDF file.'
  return ''
}

// ── Estimates (same formulas as the live form) ─────────────────
const ACTIVITY_MULT: Record<string, number> = { sedentary: 1.2, lightly_active: 1.375, moderately_active: 1.55, very_active: 1.725 }

export function bodyOk(v: Values): boolean {
  return !validateField('age', v) && !validateField('height_feet', v) && !validateField('height_inches', v) && !validateField('weight_kg', v)
}
export function getTDEE(v: Values): number {
  if (!bodyOk(v)) return 0
  const hCm = (parseInt(v.height_feet) * 12 + parseInt(v.height_inches || '0')) * 2.54
  const w = parseFloat(v.weight_kg), age = parseInt(v.age)
  const bmr = 10 * w + 6.25 * hCm - 5 * age + (v.gender === 'male' ? 5 : -161)
  return Math.round(bmr * (ACTIVITY_MULT[v.activity_level] || 1.375))
}
export function getBMI(v: Values): number {
  if (!bodyOk(v)) return 0
  const hM = (parseInt(v.height_feet) * 12 + parseInt(v.height_inches || '0')) * 0.0254
  return parseFloat((parseFloat(v.weight_kg) / (hM * hM)).toFixed(1))
}
export function bmiInfo(b: number) {
  if (b < 18.5) return { label: 'Underweight', color: '#7fd6ff' }
  if (b < 25) return { label: 'Healthy range', color: '#c9f56a' }
  if (b < 30) return { label: 'Overweight', color: '#ffc46b' }
  return { label: 'Obese', color: '#ff7a6b' }
}
