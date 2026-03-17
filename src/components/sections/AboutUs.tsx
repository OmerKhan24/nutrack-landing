import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { UtensilsCrossed, Stethoscope, Truck, BarChart3, Globe, MessageCircle } from 'lucide-react'

const services = [
  { icon: UtensilsCrossed, title: 'Custom Meal Plans',       desc: 'Designed around your goals, allergies, and taste preferences.' },
  { icon: Stethoscope,     title: 'Nutritionist Guidance',   desc: 'Personal check-ins & meal adjustments every week.' },
  { icon: Truck,           title: 'Daily Fresh Delivery',    desc: 'Hot, fresh meals to your door every morning.' },
  { icon: BarChart3,       title: 'Progress Tracking',       desc: 'Weekly weigh-ins and progress reviews to keep you on track.' },
  { icon: Globe,           title: 'Multi-City Coverage',     desc: 'Serving Karachi, Lahore, Islamabad & UAE.' },
  { icon: MessageCircle,   title: 'WhatsApp Support',        desc: '24/7 support from our team — just a message away.' },
]

const stats = [
  { value: '500+', label: 'Meals Delivered' },
  { value: '200+', label: 'Happy Clients'   },
  { value: '4',    label: 'Cities Served'   },
  { value: '98%',  label: 'Satisfaction'    },
]

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <p
        className="text-4xl font-bold"
        style={{ fontFamily: "'Playfair Display', serif", color: '#4CAF7D' }}
      >
        {value}
      </p>
      <p
        className="text-sm mt-1"
        style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#6B7280' }}
      >
        {label}
      </p>
    </motion.div>
  )
}

export default function AboutUs() {
  return (
    <section
      id="about"
      className="relative py-16 md:py-28 px-6 overflow-hidden"
      style={{ background: 'var(--foam)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <p
              className="text-sm tracking-[0.35em] uppercase mb-3"
              style={{ color: '#4CAF7D', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Our Story
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif", color: '#1C3A2A' }}
            >
              Food that{' '}
              <span style={{ fontStyle: 'italic', color: '#4CAF7D' }}>
                heals
              </span>
              , not just fills.
            </h2>
            <p
              className="text-lg leading-relaxed mb-6"
              style={{ fontFamily: "'DM Sans', sans-serif", color: '#6B7280' }}
            >
              NuTrack was born from a simple frustration — eating healthy in Pakistan either meant
              tasteless boiled meals or expensive foreign imports. We built a system where a certified
              nutritionist designs your plan, our chefs cook it fresh daily, and it's at your door
              before you wake up.
            </p>
            <p
              className="text-lg leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif", color: '#6B7280' }}
            >
              From PCOS management to athletic performance — we believe the right food is the
              most powerful medicine.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 pt-10 border-t border-[#1C3A2A]/10">
              {stats.map(s => (
                <AnimatedStat key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </motion.div>

          {/* Right: image + services grid */}
          <div>
            {/* Center image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, amount: 0.3 }}
              className="relative mb-8 rounded-3xl overflow-hidden"
              style={{ height: '280px' }}
            >
              <img
                src="/meal-box-open.png"
                alt="NuTrack meal box open with fresh ingredients"
                className="w-full h-full object-cover"
                onError={e => {
                  ;(e.currentTarget as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80'
                }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, rgba(28,58,42,0.3) 0%, transparent 60%)' }}
              />
              <div className="absolute bottom-4 left-4">
                <span
                  className="px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{
                    background: '#4CAF7D',
                    color: '#1C3A2A',
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  Fresh Daily ✓
                </span>
              </div>
            </motion.div>

            {/* Services grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {services.map((svc, i) => {
                const Icon = svc.icon
                return (
                  <motion.div
                    key={svc.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="p-4 rounded-xl hover:shadow-md transition-shadow"
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid rgba(28,58,42,0.08)',
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                      style={{ background: 'rgba(76, 175, 125, 0.12)' }}
                    >
                      <Icon size={18} color="#4CAF7D" strokeWidth={1.5} />
                    </div>
                    <p
                      className="text-sm font-semibold mb-1"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#1C3A2A' }}
                    >
                      {svc.title}
                    </p>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ fontFamily: "'DM Sans', sans-serif", color: '#6B7280' }}
                    >
                      {svc.desc}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
