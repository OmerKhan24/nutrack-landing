// ─────────────────────────────────────────────────────────────
//  Brand + content in ONE place. Rename the brand or swap contacts here
//  and the nav, footer, hero, meta and forms all update.
// ─────────────────────────────────────────────────────────────
export const BRAND = {
  name: 'NuTrack',
  suffix: 'PK',
  tagline: 'Meals cooked for your goal',
  whatsapp: '923316887225',
  email: 'info@nutrack.com.pk',
  instagram: 'https://www.instagram.com/nutrackpk',
  cities: ['Karachi', 'Lahore', 'Islamabad', 'Faisalabad'],
}

export const waLink = (text: string) => `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`

// Mirrors nutrack-landing/src/config/pricing.ts and the /settings/pricing response shape.
export type Pricing = Record<string, Record<string, number>>
export const DEFAULT_PRICING: Pricing = {
  keto: { '2_weeks': 31000, '1_month': 62000 },
  protein: { '2_weeks': 31000, '1_month': 62000 },
  pcos: { '2_weeks': 31000, '1_month': 62000 },
}
export const PLAN_LABELS: Record<string, string> = { keto: 'Keto', protein: 'Protein', pcos: 'PCOS' }
export const DURATION_LABELS: Record<string, string> = { '2_weeks': '2 weeks', '1_month': '1 month' }

export const PLANS = [
  {
    id: 'keto',
    name: 'Keto',
    line: 'Burn fat without feeling hungry',
    image: '/KETO_meal.webp',
    tint: '#c9f56a',
    about: 'High fat, low carb meals that move your body into fat burning, planned so you stay full through the day.',
    includes: [
      'Grilled chicken and avocado bowls',
      'Cheese omelette breakfasts',
      'Keto snacks and detox water daily',
      'Plan adjusted weekly by your nutritionist',
    ],
  },
  {
    id: 'pcos',
    name: 'PCOS',
    line: 'Hormone friendly, anti inflammatory',
    image: '/PCOS_meal.webp',
    tint: '#ff9a62',
    about: 'Low GI, anti inflammatory meals built with specialists for women managing PCOS.',
    includes: [
      'Low GI grain bowls and smoothie packs',
      'Seed and nut mixes for hormone balance',
      'Freshly prepared every single day',
      'Weekly nutritionist check in included',
    ],
  },
  {
    id: 'protein',
    name: 'Protein',
    line: 'Build muscle and stay lean',
    image: '/PROTEIN_meal.webp',
    tint: '#7fd6ff',
    about: 'Macro tracked, high protein meals for training days and recovery days alike.',
    includes: [
      'Protein shashlik, chicken chowmein and more',
      'Post workout recovery meal every day',
      'Lean beef, quinoa and balanced carbs',
      'Macros set around your goal',
    ],
  },
]

export const money = (n: number) => n.toLocaleString('en-PK')
