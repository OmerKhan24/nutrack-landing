import { motion } from 'framer-motion'

interface Testimonial {
  text: string
  image: string
  name: string
  role: string
}

const testimonials: Testimonial[] = [
  {
    text: "Lost 6kg in 6 weeks on the Keto plan. The meals are actually delicious — I never felt like I was dieting.",
    image: "https://randomuser.me/api/portraits/women/11.jpg",
    name: "Ayesha Farooq",
    role: "Keto Plan · Karachi",
  },
  {
    text: "As someone with PCOS, finding the right food was always a struggle. NuTrack changed everything for me.",
    image: "https://randomuser.me/api/portraits/women/22.jpg",
    name: "Sana Butt",
    role: "PCOS Plan · Lahore",
  },
  {
    text: "The nutritionist WhatsApp check-ins are incredible. Feels like a personal coach at a fraction of the cost.",
    image: "https://randomuser.me/api/portraits/men/33.jpg",
    name: "Bilal Qureshi",
    role: "Protein Plan · Islamabad",
  },
  {
    text: "Fresh meals every day, zero effort on my part. My energy levels are through the roof.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Mariam Sheikh",
    role: "Custom Plan · Karachi",
  },
  {
    text: "I've tried every diet app out there. NuTrack is the only thing that actually worked long-term.",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    name: "Hassan Mirza",
    role: "Keto Plan · UAE",
  },
  {
    text: "Honestly the food is so good my family started ordering too. Best decision I made this year.",
    image: "https://randomuser.me/api/portraits/women/66.jpg",
    name: "Fatima Noor",
    role: "Protein Plan · Karachi",
  },
  {
    text: "I've been on the PCOS plan for 3 months and the difference in my skin, energy and mood is remarkable.",
    image: "https://randomuser.me/api/portraits/women/77.jpg",
    name: "Zara Ahmed",
    role: "PCOS Plan · Lahore",
  },
  {
    text: "Delivery is always on time and the portion sizes are perfect. This is the easiest healthy eating has ever been.",
    image: "https://randomuser.me/api/portraits/men/88.jpg",
    name: "Omar Siddiqui",
    role: "Protein Plan · Dubai",
  },
  {
    text: "My gym trainer recommended NuTrack and honestly it's the best gym-related decision I've made.",
    image: "https://randomuser.me/api/portraits/men/15.jpg",
    name: "Raza Akhtar",
    role: "Protein Plan · Karachi",
  },
]

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <div
      className="p-5 rounded-2xl mb-4"
      style={{
        background: '#FFFFFF',
        border: '1px solid #A8D5A2',
        boxShadow: '0 2px 12px rgba(28,58,42,0.06)',
      }}
    >
      <p
        className="text-sm leading-relaxed mb-4"
        style={{ fontFamily: "'DM Sans', sans-serif", color: '#4B5563' }}
      >
        "{item.text}"
      </p>
      <div className="flex items-center gap-3">
        <img
          src={item.image}
          alt={item.name}
          className="w-10 h-10 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <p
            className="text-sm font-semibold"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#1C3A2A' }}
          >
            {item.name}
          </p>
          <p
            className="text-xs"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#4CAF7D' }}
          >
            {item.role}
          </p>
        </div>
      </div>
    </div>
  )
}

interface ColumnProps {
  items: Testimonial[]
  duration: number
  reverse?: boolean
}

function TestimonialColumn({ items, duration, reverse }: ColumnProps) {
  const doubled = [...items, ...items]

  return (
    <div className="overflow-hidden" style={{ maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)' }}>
      <motion.div
        animate={{ y: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <TestimonialCard key={`${item.name}-${i}`} item={item} />
        ))}
      </motion.div>
    </div>
  )
}

export default function Testimonials() {
  const col1 = testimonials.slice(0, 3)
  const col2 = testimonials.slice(3, 6)
  const col3 = testimonials.slice(6, 9)

  return (
    <section
      id="testimonials"
      className="relative py-16 md:py-28 px-6 overflow-hidden"
      style={{ background: 'var(--cream)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-8 md:mb-16"
        >
          <p
            className="text-sm tracking-[0.35em] uppercase mb-3"
            style={{ color: '#4CAF7D', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Real People, Real Results
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif", color: '#1C3A2A' }}
          >
            What Our Clients Say
          </h2>
        </motion.div>

        {/* Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ maxHeight: '640px', overflow: 'hidden' }}>
          <TestimonialColumn items={col1} duration={22} />
          <TestimonialColumn items={col2} duration={28} reverse />
          <div className="hidden lg:block">
            <TestimonialColumn items={col3} duration={25} />
          </div>
        </div>
      </div>
    </section>
  )
}
