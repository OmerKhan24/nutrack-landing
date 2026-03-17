import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame } from 'lucide-react'

type PlanKey = 'keto' | 'pcos' | 'protein'

interface Meal {
  time: string
  name: string
  description: string
  image: string
  calories: number
  protein: number
  carbs: number
  fat: number
  tags: string[]
}

const menus: Record<PlanKey, Meal[]> = {
  keto: [
    {
      time: 'Breakfast',
      name: 'Avocado & Egg Power Bowl',
      description: 'Farm-fresh eggs, ripe avocado, cherry tomatoes, olive oil drizzle',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=95&fit=crop&auto=format',
      calories: 380, protein: 22, carbs: 8, fat: 30,
      tags: ['High Fat', 'Low Carb'],
    },
    {
      time: 'Lunch',
      name: 'Grilled Herb Chicken Salad',
      description: 'Herb-marinated chicken breast over romaine with housemade green dressing',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=95&fit=crop&auto=format',
      calories: 420, protein: 38, carbs: 12, fat: 22,
      tags: ['High Protein', 'Keto-Friendly'],
    },
    {
      time: 'Dinner',
      name: 'Pan-Seared Salmon & Asparagus',
      description: 'Atlantic salmon fillet, steamed asparagus, lemon herb butter sauce',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=95&fit=crop&auto=format',
      calories: 460, protein: 38, carbs: 10, fat: 28,
      tags: ['Omega-3 Rich', 'Anti-Inflammatory'],
    },
    {
      time: 'Snack',
      name: 'Roasted Seed & Nut Mix',
      description: 'Almonds, pumpkin seeds, macadamia, cinnamon, pink salt',
      image: 'https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?w=600&q=95&fit=crop&auto=format',
      calories: 220, protein: 8, carbs: 10, fat: 18,
      tags: ['Healthy Fats', 'Energy Boost'],
    },
  ],
  pcos: [
    {
      time: 'Breakfast',
      name: 'Anti-Inflammatory Smoothie Bowl',
      description: 'Mixed berries, flaxseeds, chia seeds, coconut cream, mango drizzle',
      image: 'https://images.unsplash.com/photo-1490885578174-acda8905c2c6?w=600&q=95&fit=crop&auto=format',
      calories: 340, protein: 14, carbs: 42, fat: 12,
      tags: ['Hormone-Balancing', 'Low GI'],
    },
    {
      time: 'Lunch',
      name: 'Quinoa & Roasted Veggie Bowl',
      description: 'Tri-color quinoa, roasted peppers, chickpeas, lemon-tahini dressing',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=95&fit=crop&auto=format',
      calories: 380, protein: 18, carbs: 52, fat: 14,
      tags: ['High Fiber', 'PCOS-Friendly'],
    },
    {
      time: 'Dinner',
      name: 'Baked Salmon & Red Lentil Daal',
      description: 'Omega-3 rich salmon with slow-cooked daal, brown rice, ginger',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=95&fit=crop&auto=format',
      calories: 480, protein: 36, carbs: 48, fat: 16,
      tags: ['Omega-3 Rich', 'Iron Boost'],
    },
    {
      time: 'Snack',
      name: 'Pumpkin Seed Yogurt Cup',
      description: 'Full-fat Greek yogurt, pumpkin seeds, raw honey, Ceylon cinnamon',
      image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=600&q=95&fit=crop&auto=format',
      calories: 200, protein: 16, carbs: 18, fat: 8,
      tags: ['Probiotic', 'Zinc Rich'],
    },
  ],
  protein: [
    {
      time: 'Breakfast',
      name: 'Protein Oat & Egg White Stack',
      description: 'Steel-cut oats, egg whites, banana, whey protein, almond butter',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=95&fit=crop&auto=format',
      calories: 480, protein: 42, carbs: 45, fat: 12,
      tags: ['High Protein', 'Pre-Workout'],
    },
    {
      time: 'Lunch',
      name: 'Chicken & Quinoa Power Bowl',
      description: 'Grilled chicken breast, quinoa, roasted peppers, spinach, hummus',
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=95&fit=crop&auto=format',
      calories: 560, protein: 52, carbs: 48, fat: 16,
      tags: ['Complete Protein', 'Post-Workout'],
    },
    {
      time: 'Dinner',
      name: 'Lean Beef & Sweet Potato',
      description: 'Grass-fed beef, mashed sweet potato, green beans, mushroom sauce',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=95&fit=crop&auto=format',
      calories: 580, protein: 52, carbs: 48, fat: 18,
      tags: ['Muscle Building', 'Iron Rich'],
    },
    {
      time: 'Snack',
      name: 'Protein Shake & Almond Pack',
      description: 'Vanilla whey shake, roasted almonds, BCAA-infused recovery mix',
      image: 'https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?w=600&q=95&fit=crop&auto=format',
      calories: 300, protein: 36, carbs: 14, fat: 12,
      tags: ['Recovery', 'High Protein'],
    },
  ],
}

const planLabels: Record<PlanKey, { label: string; kcal: string }> = {
  keto:    { label: 'Keto Plan',    kcal: '~1,480 kcal/day' },
  pcos:    { label: 'PCOS Plan',    kcal: '~1,400 kcal/day' },
  protein: { label: 'Protein Plan', kcal: '~1,920 kcal/day' },
}

function MacroPill({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex items-center gap-1">
      <div className="w-2 h-2 rounded-full" style={{ background: color }} />
      <span className="text-xs font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#1A1A1A' }}>
        {value}
      </span>
      <span className="text-[10px] text-gray-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{label}</span>
    </div>
  )
}

function MealCard({ meal, index }: { meal: Meal; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl overflow-hidden bg-white group"
      style={{ boxShadow: '0 4px 24px rgba(28,58,42,0.08)' }}
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={meal.image}
          alt={meal.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(28,58,42,0.85) 0%, transparent 55%)' }}
        />
        {/* Time badge bottom-left */}
        <div className="absolute bottom-2.5 left-3">
          <span
            className="text-xs font-semibold text-white/90 uppercase tracking-widest"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {meal.time}
          </span>
        </div>
        {/* Tags top-right */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1 items-end">
          {meal.tags.map(tag => (
            <span
              key={tag}
              className="text-[9px] px-2 py-0.5 rounded-full font-semibold leading-tight"
              style={{
                background: 'rgba(76,175,125,0.92)',
                color: '#1C3A2A',
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: '0.04em',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-4">
        <h4
          className="font-semibold text-base mb-1 leading-snug"
          style={{ fontFamily: "'Playfair Display', serif", color: '#1C3A2A' }}
        >
          {meal.name}
        </h4>
        <p
          className="text-xs leading-relaxed mb-3.5"
          style={{ fontFamily: "'DM Sans', sans-serif", color: '#6B7280' }}
        >
          {meal.description}
        </p>

        {/* Macros */}
        <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1">
            <Flame size={12} color="#EF4444" />
            <span
              className="text-xs font-bold"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#1A1A1A' }}
            >
              {meal.calories}
            </span>
            <span className="text-[10px] text-gray-400">kcal</span>
          </div>
          <MacroPill label="P" value={`${meal.protein}g`} color="#4CAF7D" />
          <MacroPill label="C" value={`${meal.carbs}g`}   color="#F59E0B" />
          <MacroPill label="F" value={`${meal.fat}g`}     color="#3B82F6" />
        </div>
      </div>
    </motion.div>
  )
}

export default function SampleMenu() {
  const [activePlan, setActivePlan] = useState<PlanKey>('keto')
  const totalCalories = menus[activePlan].reduce((a, m) => a + m.calories, 0)
  const totalProtein  = menus[activePlan].reduce((a, m) => a + m.protein, 0)

  return (
    <section
      id="sample-menu"
      className="py-16 md:py-28 px-6"
      style={{ background: 'var(--foam)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-8 md:mb-12"
        >
          <p
            className="text-sm tracking-[0.35em] uppercase mb-3"
            style={{ color: '#4CAF7D', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            See What You'll Eat
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold leading-tight"
            style={{ fontFamily: "'Playfair Display', serif", color: '#1C3A2A' }}
          >
            A Day in Your Plan
          </h2>
          <p
            className="mt-4 text-lg max-w-xl mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif", color: '#6B7280' }}
          >
            Every meal is freshly prepared, nutritionist-approved, and delivered to your door.
          </p>
        </motion.div>

        {/* Plan tab selector */}
        <div className="flex items-center justify-center mb-8 md:mb-10 overflow-x-auto px-2">
          <div
            className="flex p-1 sm:p-1.5 rounded-2xl gap-0.5 sm:gap-1 flex-shrink-0"
            style={{ background: 'rgba(28,58,42,0.07)' }}
          >
            {(Object.keys(planLabels) as PlanKey[]).map(plan => (
              <button
                key={plan}
                onClick={() => setActivePlan(plan)}
                className="px-3 sm:px-6 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 whitespace-nowrap"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  background: activePlan === plan ? '#4CAF7D' : 'transparent',
                  color: activePlan === plan ? '#1C3A2A' : '#6B7280',
                  boxShadow: activePlan === plan ? '0 2px 14px rgba(76,175,125,0.3)' : 'none',
                }}
              >
                {planLabels[plan].label}
              </button>
            ))}
          </div>
        </div>

        {/* Meal cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePlan}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {menus[activePlan].map((meal, i) => (
              <MealCard key={meal.name} meal={meal} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Daily summary strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <div
            className="inline-flex items-center gap-6 px-7 py-3.5 rounded-2xl"
            style={{
              background: 'rgba(28,58,42,0.06)',
              border: '1px solid rgba(28,58,42,0.1)',
            }}
          >
            <div>
              <p className="text-xs text-gray-500" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Daily Total
              </p>
              <p className="font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#1C3A2A' }}>
                {totalCalories} kcal
              </p>
            </div>
            <div className="w-px h-8 bg-gray-200" />
            <div>
              <p className="text-xs text-gray-500" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Total Protein
              </p>
              <p className="font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#4CAF7D' }}>
                {totalProtein}g
              </p>
            </div>
            <div className="w-px h-8 bg-gray-200" />
            <div>
              <p className="text-xs text-gray-500" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Target
              </p>
              <p className="font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#1C3A2A' }}>
                {planLabels[activePlan].kcal}
              </p>
            </div>
          </div>
          <p
            className="text-sm"
            style={{ fontFamily: "'DM Sans', sans-serif", color: '#9CA3AF' }}
          >
            All meals fully customizable by your nutritionist
          </p>
        </motion.div>
      </div>
    </section>
  )
}
