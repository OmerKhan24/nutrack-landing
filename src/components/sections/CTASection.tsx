import { motion } from 'framer-motion'
import { Truck, Shield, MessageCircle, RotateCcw, ArrowRight } from 'lucide-react'

const WA_LINK = 'https://wa.me/923001234567?text=Hi%20NuTrack!%20I%20want%20to%20start%20a%20meal%20plan.'

const trustItems = [
  { icon: Shield,        text: 'Nutritionist-Approved' },
  { icon: Truck,         text: 'Free First Delivery' },
  { icon: MessageCircle, text: '24/7 WhatsApp Support' },
  { icon: RotateCcw,     text: 'Cancel Anytime' },
]

const avatars = [
  'https://randomuser.me/api/portraits/women/11.jpg',
  'https://randomuser.me/api/portraits/women/22.jpg',
  'https://randomuser.me/api/portraits/men/33.jpg',
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/55.jpg',
]

export default function CTASection() {
  return (
    <section
      id="contact"
      className="relative py-20 md:py-36 px-6 overflow-hidden"
      style={{ background: '#0D1F17' }}
    >
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: [
            'linear-gradient(rgba(76,175,125,0.05) 1px, transparent 1px)',
            'linear-gradient(90deg, rgba(76,175,125,0.05) 1px, transparent 1px)',
          ].join(','),
          backgroundSize: '60px 60px',
        }}
      />

      {/* Central radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(76,175,125,0.09) 0%, transparent 65%)' }}
      />

      {/* Horizontal glow line at top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-[500px] pointer-events-none"
        style={{ background: 'linear-gradient(to right, transparent, rgba(76,175,125,0.6), transparent)' }}
      />

      {/* Horizontal glow line at bottom */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-[300px] pointer-events-none"
        style={{ background: 'linear-gradient(to right, transparent, rgba(76,175,125,0.3), transparent)' }}
      />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.35 }}
        >
          {/* Pulsing badge */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-10"
            style={{
              background: 'rgba(76,175,125,0.08)',
              border: '1px solid rgba(76,175,125,0.22)',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#4CAF7D]"
              style={{ animation: 'pulse-ring 2s ease-out infinite', boxShadow: '0 0 0 0 rgba(76,175,125,0.5)' }}
            />
            <span
              className="text-[#4CAF7D] text-xs font-semibold tracking-wider uppercase"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Limited Offer — First Week 20% Off
            </span>
          </div>

          {/* Main heading */}
          <h2
            className="text-white font-bold leading-[1.05] mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2rem, 8vw, 6rem)',
            }}
          >
            Ready to Eat
            <br />
            <span style={{ fontStyle: 'italic', color: '#4CAF7D' }}>
              Like You Mean It?
            </span>
          </h2>

          <p
            className="text-white/45 text-lg max-w-xl mx-auto mb-12 leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Join 200+ clients across Pakistan & UAE who've transformed their health
            with a plan that actually fits their life — starting from Day 1.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 md:mb-14">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-9 py-4 rounded-full font-bold text-base transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: '#4CAF7D',
                color: '#0D1F17',
                boxShadow: '0 0 50px rgba(76,175,125,0.35)',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Start My Plan Today
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={() => {
                const el = document.getElementById('meal-plans')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              className="flex items-center gap-2 px-9 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:border-white/30 hover:text-white/80"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: 'transparent',
                color: 'rgba(255,255,255,0.45)',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              Explore Plans
            </button>
          </div>

          {/* Social proof — avatar stack */}
          <div className="flex items-center justify-center gap-4 mb-8 md:mb-14">
            <div className="flex -space-x-2.5">
              {avatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Happy client"
                  width="36"
                  height="36"
                  className="w-9 h-9 rounded-full object-cover"
                  style={{ border: '2px solid #0D1F17' }}
                />
              ))}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-0.5 mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#F59E0B">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p
                className="text-white/40 text-xs"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Loved by <strong className="text-white/70">200+ clients</strong> across Pakistan & UAE
              </p>
            </div>
          </div>

          {/* Trust row */}
          <div
            className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-3"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '2rem' }}
          >
            {trustItems.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2.5">
                <Icon size={14} color="#4CAF7D" strokeWidth={1.8} />
                <span
                  className="text-white/35 text-xs"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

