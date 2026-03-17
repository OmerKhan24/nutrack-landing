import { motion } from 'framer-motion'
import { ClipboardList, Stethoscope, PackageCheck } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: ClipboardList,
    title: 'Choose Your Plan',
    description:
      'Select from Keto, PCOS, Protein, or fully Custom plans — tailored around your goals, restrictions, and daily calorie target.',
    color: '#4CAF7D',
  },
  {
    number: '02',
    icon: Stethoscope,
    title: 'Nutritionist Consultation',
    description:
      'Get a free WhatsApp consultation with our certified nutritionist who fine-tunes your plan for maximum results.',
    color: '#A8D5A2',
  },
  {
    number: '03',
    icon: PackageCheck,
    title: 'Fresh Daily Delivery',
    description:
      'Your meals arrive fresh every morning — no prep, no guesswork. Just open, eat, and thrive.',
    color: '#4CAF7D',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
}

const cardVariants = {
  hidden:  { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-16 md:py-28 px-6"
      style={{ background: 'var(--cream)' }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #4CAF7D, transparent 70%)', transform: 'translate(30%, -30%)' }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-10 md:mb-20"
        >
          <p
            className="text-sm tracking-[0.35em] uppercase mb-3"
            style={{ color: '#4CAF7D', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Simple as 1 – 2 – 3
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold leading-tight"
            style={{ fontFamily: "'Playfair Display', serif", color: '#1C3A2A' }}
          >
            How NuTrack Works
          </h2>
          <p
            className="mt-4 text-lg max-w-xl mx-auto"
            style={{ color: '#6B7280', fontFamily: "'DM Sans', sans-serif" }}
          >
            From plan selection to plate — we handle everything so you can focus on feeling your best.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Connecting dotted line (desktop only) */}
          <div className="hidden md:block absolute top-16 left-[16.66%] right-[16.66%] h-px border-t-2 border-dashed border-[#A8D5A2] z-0" />

          {steps.map(step => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="relative z-10 rounded-2xl p-8 flex flex-col items-center text-center"
                style={{ background: '#FFFFFF', boxShadow: '0 4px 30px rgba(28,58,42,0.08)' }}
              >
                {/* Big number background */}
                <span
                  className="absolute top-4 right-6 text-7xl font-bold select-none pointer-events-none"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: '#A8D5A2',
                    opacity: 0.35,
                    lineHeight: 1,
                  }}
                >
                  {step.number}
                </span>

                {/* Icon circle */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 relative z-10"
                  style={{ background: 'rgba(76, 175, 125, 0.12)' }}
                >
                  <Icon size={28} color={step.color} strokeWidth={1.5} />
                </div>

                <h3
                  className="text-xl font-semibold mb-3"
                  style={{ fontFamily: "'Playfair Display', serif", color: '#1C3A2A' }}
                >
                  {step.title}
                </h3>
                <p
                  className="leading-relaxed text-sm"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: '#6B7280' }}
                >
                  {step.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
