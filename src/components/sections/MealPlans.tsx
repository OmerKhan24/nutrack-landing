import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Zap, Sparkles, Dumbbell } from 'lucide-react'

const WA_LINK = 'https://wa.me/923001234567?text=Hi%20NuTrack!%20I%20want%20to%20start%20a%20meal%20plan.'

const plans = [
  {
    id: 'keto',
    name: 'Keto Plan',
    icon: Zap,
    tagline: 'Burn fat the smart way',
    calories: '1,200 – 1,600 kcal',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=95&fit=crop&auto=format',
    meals: [
      'Grilled chicken with avocado salad',
      'Egg & cheese omelette wrap',
      'Salmon with roasted veggies',
      'Keto-friendly snacks included',
    ],
    featured: false,
    accent: '#4CAF7D',
  },
  {
    id: 'pcos',
    name: 'PCOS Plan',
    icon: Sparkles,
    tagline: 'Hormonal balance through food',
    calories: '1,400 – 1,800 kcal',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=95&fit=crop&auto=format',
    meals: [
      'Anti-inflammatory grain bowls',
      'Low-GI fruit smoothie packs',
      'Hormone-balancing seed mix',
      'Nutritionist-adjusted weekly',
    ],
    featured: true,
    accent: '#4CAF7D',
  },
  {
    id: 'protein',
    name: 'Protein Plan',
    icon: Dumbbell,
    tagline: 'Build muscle, stay lean',
    calories: '1,800 – 2,400 kcal',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=95&fit=crop&auto=format',
    meals: [
      'High-protein chicken & quinoa',
      'Post-workout protein shakes',
      'Lean beef & sweet potato',
      'Macro-tracked for your goals',
    ],
    featured: false,
    accent: '#4CAF7D',
  },
]

const CALORIE_STEPS = [
  { value: 1200, label: '1,200 kcal', plan: 'Keto', description: 'Great for rapid fat loss' },
  { value: 1500, label: '1,500 kcal', plan: 'PCOS', description: 'Ideal for hormonal balance' },
  { value: 1800, label: '1,800 kcal', plan: 'Protein', description: 'Perfect for lean muscle gain' },
  { value: 2200, label: '2,200 kcal', plan: 'Protein', description: 'For athletes & heavy training' },
]

export default function MealPlans() {
  const [sliderIdx, setSliderIdx] = useState(1)
  const current = CALORIE_STEPS[sliderIdx]

  return (
    <section
      id="meal-plans"
      className="relative py-16 md:py-28 px-6"
      style={{ background: 'var(--green-deep)' }}
    >
      {/* Decorative glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none opacity-10"
        style={{ background: 'radial-gradient(circle, #4CAF7D, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <p
            className="text-sm tracking-[0.35em] uppercase mb-3 text-[#4CAF7D]"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Crafted by Nutritionists
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our Meal Plans
          </h2>
          <p
            className="mt-4 text-white/50 text-lg max-w-xl mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Every plan is designed with your specific health goal in mind — not a generic diet.
          </p>
        </motion.div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {plans.map((plan, i) => {
            const Icon = plan.icon
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className={`relative rounded-2xl overflow-hidden flex flex-col cursor-pointer ${
                  plan.featured ? 'glow-border' : ''
                }`}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(16px)',
                  border: plan.featured
                    ? '1px solid #4CAF7D'
                    : '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {plan.featured && (
                  <div
                    className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold z-10"
                    style={{
                      background: '#4CAF7D',
                      color: '#1C3A2A',
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    Most Popular
                  </div>
                )}

                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={plan.image}
                    alt={plan.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(28,58,42,0.9) 0%, transparent 60%)',
                    }}
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ background: 'rgba(76, 175, 125, 0.2)' }}
                    >
                      <Icon size={18} color="#4CAF7D" />
                    </div>
                    <div>
                      <h3
                        className="text-white font-semibold text-lg"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {plan.name}
                      </h3>
                      <p
                        className="text-[#4CAF7D] text-xs"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {plan.tagline}
                      </p>
                    </div>
                  </div>

                  <p
                    className="text-white/40 text-xs mb-4"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {plan.calories}
                  </p>

                  <ul className="space-y-2 mb-6 flex-1">
                    {plan.meals.map(meal => (
                      <li
                        key={meal}
                        className="flex items-start gap-2 text-white/70 text-sm"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        <Check size={14} color="#4CAF7D" className="mt-0.5 shrink-0" />
                        {meal}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center py-2.5 rounded-xl text-sm font-semibold transition-all duration-300"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      background: plan.featured ? '#4CAF7D' : 'rgba(76,175,125,0.15)',
                      color: plan.featured ? '#1C3A2A' : '#4CAF7D',
                      border: '1px solid rgba(76,175,125,0.3)',
                    }}
                    onMouseEnter={e => {
                      ;(e.currentTarget as HTMLElement).style.background = '#4CAF7D'
                      ;(e.currentTarget as HTMLElement).style.color = '#1C3A2A'
                    }}
                    onMouseLeave={e => {
                      if (!plan.featured) {
                        ;(e.currentTarget as HTMLElement).style.background = 'rgba(76,175,125,0.15)'
                        ;(e.currentTarget as HTMLElement).style.color = '#4CAF7D'
                      }
                    }}
                  >
                    Start This Plan →
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Calorie Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-2xl mx-auto rounded-2xl p-8"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <p
            className="text-center text-white/60 text-sm mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            What's your daily calorie goal?
          </p>
          <p
            className="text-center text-white text-2xl font-bold mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {current.label}
          </p>

          <input
            type="range"
            min={0}
            max={3}
            step={1}
            value={sliderIdx}
            onChange={e => setSliderIdx(Number(e.target.value))}
            className="w-full mb-6 cursor-pointer accent-[#4CAF7D]"
          />

          <div className="flex justify-between text-white/30 text-xs mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {CALORIE_STEPS.map(s => (
              <span key={s.value}>{s.label}</span>
            ))}
          </div>

          <motion.div
            key={sliderIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center p-4 rounded-xl"
            style={{ background: 'rgba(76,175,125,0.1)', border: '1px solid rgba(76,175,125,0.2)' }}
          >
            <p
              className="text-[#4CAF7D] font-semibold"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              We recommend the <strong>{current.plan} Plan</strong> for you
            </p>
            <p
              className="text-white/50 text-sm mt-1"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {current.description}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
