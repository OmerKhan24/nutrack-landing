import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Play } from 'lucide-react'

interface Reel {
  shortcode: string
  thumb: string
  views: string
  likes: string
  caption: string
}

const reels: Reel[] = [
  {
    shortcode: 'DTaPzG-jKqa',
    thumb: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=95&fit=crop&auto=format',
    views: '12.4K', likes: '847',
    caption: 'Fresh Keto Bowl',
  },
  {
    shortcode: 'DTXkcfvDIYg',
    thumb: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=95&fit=crop&auto=format',
    views: '9.8K', likes: '612',
    caption: 'Meal Prep Sunday',
  },
  {
    shortcode: 'DTSXDxhjKlj',
    thumb: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=95&fit=crop&auto=format',
    views: '15.2K', likes: '1.1K',
    caption: 'PCOS Plan Reveal',
  },
  {
    shortcode: 'DTP8rnhjJJp',
    thumb: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=95&fit=crop&auto=format',
    views: '8.1K', likes: '534',
    caption: 'Protein Power Day',
  },
  {
    shortcode: 'DTiRVHXDNpG',
    thumb: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=95&fit=crop&auto=format',
    views: '11.6K', likes: '782',
    caption: 'Behind the Kitchen',
  },
  {
    shortcode: 'DTVR2vLDI8Q',
    thumb: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=95&fit=crop&auto=format',
    views: '7.3K', likes: '491',
    caption: 'Client Transformation',
  },
]

// Instagram icon SVG
function IGIcon({ size = 20, color = 'white' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill={color} stroke="none" />
    </svg>
  )
}

function PhoneReelCard({ reel, onClick }: { reel: Reel; onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ y: -8, transition: { duration: 0.3, ease: [0.16,1,0.3,1] } }}
      className="relative cursor-pointer flex-shrink-0"
      style={{ width: '200px' }}
      onClick={onClick}
    >
      {/* Phone shell */}
      <div
        className="relative overflow-hidden"
        style={{
          borderRadius: '28px',
          background: '#111',
          padding: '8px 6px 12px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.07)',
          aspectRatio: '9/19.5',
        }}
      >
        {/* Notch */}
        <div
          className="absolute top-2 left-1/2 -translate-x-1/2 z-20"
          style={{ width: '60px', height: '6px', background: '#000', borderRadius: '4px' }}
        />

        {/* Screen */}
        <div
          className="relative w-full h-full overflow-hidden group"
          style={{ borderRadius: '22px', background: '#1a1a1a' }}
        >
          {/* Thumbnail */}
          <img
            src={reel.thumb}
            alt={reel.caption}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />

          {/* Dark gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 40%, transparent 70%)',
            }}
          />

          {/* IG header */}
          <div className="absolute top-3 left-2.5 right-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div
                className="w-5 h-5 rounded-full overflow-hidden"
                style={{ border: '1.5px solid #4CAF7D' }}
              >
                <img
                  src="/meal-box-closed.png"
                  alt="nutrackpk"
                  className="w-full h-full object-cover"
                  onError={e => { (e.currentTarget as HTMLImageElement).style.background = '#4CAF7D' }}
                />
              </div>
              <span className="text-white text-[8px] font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>nutrackpk</span>
            </div>
            <IGIcon size={12} />
          </div>

          {/* Right side actions */}
          <div className="absolute right-2 bottom-16 flex flex-col items-center gap-3">
            <div className="flex flex-col items-center gap-0.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white" opacity="0.9">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              <span className="text-white text-[7px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{reel.likes}</span>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" opacity="0.9">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              <span className="text-white text-[7px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Reply</span>
            </div>
          </div>

          {/* Play button + caption */}
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <p
              className="text-white text-[9px] font-medium mb-2 leading-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {reel.caption}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <svg width="8" height="8" viewBox="0 0 24 24" fill="white">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                <span className="text-white/70 text-[7px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{reel.views} views</span>
              </div>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
              </svg>
            </div>
          </div>

          {/* Hover play overlay */}
          <div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: 'rgba(0,0,0,0.3)' }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(76,175,125,0.9)', backdropFilter: 'blur(4px)' }}
            >
              <Play size={18} color="white" fill="white" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Reel modal ───────────────────────────────────────────────────────────────
function ReelModal({ reel, onClose }: { reel: Reel; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(8px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative"
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 30 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 flex items-center gap-2 text-white/70 hover:text-white transition-colors"
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '13px' }}
        >
          <X size={18} />
          Close
        </button>

        {/* Phone shell with image preview */}
        <div
          style={{
            background: '#111',
            borderRadius: '36px',
            padding: '10px 8px 16px',
            boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08)',
            width: '300px',
          }}
        >
          {/* Notch */}
          <div
            className="mx-auto mb-2"
            style={{ width: '70px', height: '7px', background: '#222', borderRadius: '4px' }}
          />
          {/* Screen */}
          <div style={{ borderRadius: '28px', overflow: 'hidden', aspectRatio: '9/16', position: 'relative' }}>
            <img
              src={reel.thumb}
              alt={reel.caption}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            {/* Gradient overlay */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.4) 100%)',
            }} />
            {/* IG header */}
            <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <div style={{ width: '26px', height: '26px', borderRadius: '50%', border: '2px solid #4CAF7D', background: '#4CAF7D', flexShrink: 0 }} />
                <span style={{ color: 'white', fontSize: '11px', fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif" }}>nutrackpk</span>
              </div>
              <IGIcon size={15} />
            </div>
            {/* Bottom info */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px' }}>
              <p style={{ color: 'white', fontSize: '12px', fontWeight: 500, marginBottom: '8px', fontFamily: "'DM Sans', sans-serif", lineHeight: 1.4 }}>
                {reel.caption}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '10px', fontFamily: "'Space Grotesk', sans-serif" }}>♥ {reel.likes}</span>
                <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '10px', fontFamily: "'Space Grotesk', sans-serif" }}>▶ {reel.views} views</span>
              </div>
              <a
                href={`https://www.instagram.com/reel/${reel.shortcode}/`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  background: 'linear-gradient(135deg, #833AB4 0%, #C13584 40%, #E1306C 70%, #F56040 100%)',
                  color: 'white',
                  textAlign: 'center',
                  padding: '9px 12px',
                  borderRadius: '10px',
                  fontSize: '12px',
                  fontWeight: 700,
                  fontFamily: "'Space Grotesk', sans-serif",
                  textDecoration: 'none',
                  letterSpacing: '0.02em',
                }}
                onClick={e => e.stopPropagation()}
              >
                Watch on Instagram →
              </a>
            </div>
          </div>
        </div>

        <p
          className="text-center text-white/40 text-xs mt-4"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Tap outside to close
        </p>
      </motion.div>
    </motion.div>
  )
}

// ─── Section ─────────────────────────────────────────────────────────────────
export default function InstagramFeed() {
  const [activeReel, setActiveReel] = useState<Reel | null>(null)

  // Duplicate for marquee
  const doubled = [...reels, ...reels]

  return (
    <>
      <section
        id="instagram"
        className="relative py-16 md:py-28 overflow-hidden"
        style={{ background: '#111111' }}
      >
        {/* Glow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(76,175,125,0.12), transparent 70%)' }}
        />

        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <IGIcon size={16} color="#4CAF7D" />
                <span
                  className="text-[#4CAF7D] text-sm tracking-[0.3em] uppercase"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  @nutrackpk
                </span>
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Follow Our Journey
              </h2>
              <p
                className="mt-2 text-white/40"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Watch us cook, deliver & transform lives — every week.
              </p>
            </div>
            <a
              href="https://www.instagram.com/nutrackpk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 shrink-0"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.12)',
                color: 'white',
              }}
            >
              <IGIcon size={14} />
              Follow on Instagram
            </a>
          </motion.div>
        </div>

        {/* Tap hint */}
        <p
          className="text-center text-white/25 text-xs mb-6 px-6"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Tap any reel to watch it live
        </p>

        {/* Phone mockup marquee */}
        <div
          className="overflow-hidden py-6"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          }}
        >
          <div
            className="flex gap-6 marquee-track items-center"
            style={{ width: 'max-content' }}
          >
            {doubled.map((reel, i) => (
              <PhoneReelCard
                key={`${reel.shortcode}-${i}`}
                reel={reel}
                onClick={() => setActiveReel(reel)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Reel modal */}
      <AnimatePresence>
        {activeReel && (
          <ReelModal reel={activeReel} onClose={() => setActiveReel(null)} />
        )}
      </AnimatePresence>
    </>
  )
}

