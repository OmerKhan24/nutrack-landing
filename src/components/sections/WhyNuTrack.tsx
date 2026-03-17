import { motion } from 'framer-motion'
import { X, Check, ChefHat, Clock, BadgeCheck, TrendingUp, Wallet, Heart } from 'lucide-react'

const problems = [
  'Generic diets that ignore your lifestyle',
  'Hours of meal planning every week',
  'Expensive gym meal-prep services',
  'Counting calories by hand every day',
  'No professional nutritionist guidance',
  'Inconsistent results & low motivation',
]

const solutions = [
  'Custom plan by a certified nutritionist',
  'Zero prep — we handle everything daily',
  'Affordable fresh delivery to your door',
  'Macros auto-calculated for your goal',
  'Dedicated nutritionist check-ins weekly',
  'Measurable results in 4–6 weeks',
]

const features = [
  { icon: ChefHat,    title: 'Chef-Prepared',         desc: 'Restaurant-quality meals in certified kitchens daily' },
  { icon: BadgeCheck, title: 'Nutritionist-Designed',  desc: 'Every meal validated by a certified nutrition expert' },
  { icon: Clock,      title: 'Delivered by 8am',       desc: 'Your meals arrive fresh before your day begins' },
  { icon: TrendingUp, title: 'Tracked Weekly',          desc: 'Progress reviews & plan adjustments every week' },
  { icon: Wallet,     title: 'Cost-Effective',          desc: 'Less than cooking yourself — no waste, no effort' },
  { icon: Heart,      title: 'Health-Focused',          desc: 'Built around your specific condition & goals' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
}

export default function WhyNuTrack() {
  return (
    <section
      id="why-nutrack"
      className="relative py-16 md:py-28 px-6 overflow-hidden"
      style={{ background: '#0D1F17' }}
    >
      {/* Decorative glow */}
      <div
        className="absolute right-0 top-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-[0.06]"
        style={{
          background: 'radial-gradient(circle, #4CAF7D, transparent 70%)',
          transform: 'translate(30%, -30%)',
        }}
      />
      <div
        className="absolute left-0 bottom-0 w-[400px] h-[400px] rounded-full pointer-events-none opacity-[0.05]"
        style={{
          background: 'radial-gradient(circle, #4CAF7D, transparent 70%)',
          transform: 'translate(-40%, 40%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-8 md:mb-16"
        >
          <p
            className="text-sm tracking-[0.35em] uppercase mb-3 text-[#4CAF7D]"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            The NuTrack Difference
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Why Smart People{' '}
            <span style={{ fontStyle: 'italic', color: '#4CAF7D' }}>Choose NuTrack</span>
          </h2>
          <p
            className="mt-4 text-white/40 text-lg max-w-lg mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            We're not just a meal delivery service — we're your personal nutrition system.
          </p>
        </motion.div>

        {/* Comparison cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 max-w-4xl mx-auto">
          {/* Problems */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.3 }}
            className="rounded-2xl p-7"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <p
              className="text-white/30 text-xs uppercase tracking-widest font-semibold mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              The Old Way
            </p>
            <ul className="space-y-4">
              {problems.map(p => (
                <li key={p} className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: 'rgba(239,68,68,0.12)' }}
                  >
                    <X size={11} color="#EF4444" />
                  </div>
                  <span
                    className="text-sm text-white/35 line-through"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Solutions */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.3 }}
            className="rounded-2xl p-7"
            style={{
              background: 'rgba(76,175,125,0.06)',
              border: '1px solid rgba(76,175,125,0.25)',
              boxShadow: '0 0 40px rgba(76,175,125,0.08)',
            }}
          >
            <p
              className="text-[#4CAF7D] text-xs uppercase tracking-widest font-semibold mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              The NuTrack Way
            </p>
            <ul className="space-y-4">
              {solutions.map(s => (
                <li key={s} className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: 'rgba(76,175,125,0.18)' }}
                  >
                    <Check size={11} color="#4CAF7D" />
                  </div>
                  <span
                    className="text-sm text-white"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Feature grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {features.map(f => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                variants={itemVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-2xl p-5 text-center"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                  style={{ background: 'rgba(76,175,125,0.14)' }}
                >
                  <Icon size={18} color="#4CAF7D" strokeWidth={1.5} />
                </div>
                <p
                  className="text-white text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {f.title}
                </p>
                <p
                  className="text-white/35 text-xs leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {f.desc}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
