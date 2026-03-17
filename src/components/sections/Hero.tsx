import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FRAME_COUNT = 240
const currentFrame = (index: number) =>
  `/frames/ezgif-frame-${String(index).padStart(3, '0')}.png`

// Cover-fit the image onto the canvas (like CSS object-fit: cover)
function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number,
) {
  const imgAspect = img.naturalWidth / img.naturalHeight
  const canvasAspect = cw / ch
  let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight
  if (imgAspect > canvasAspect) {
    sw = img.naturalHeight * canvasAspect
    sx = (img.naturalWidth - sw) / 2
  } else {
    sh = img.naturalWidth / canvasAspect
    sy = (img.naturalHeight - sh) / 2
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch)
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const frameObj = useRef({ frame: 0 })

  // overlayOpacity: hero text fades out in first 300px of scroll
  const { scrollY } = useScroll()
  const overlayOpacity = useTransform(scrollY, [0, 300], [1, 0])

  // Canvas fade: once ALL frames are done (last 80px of container),
  // the canvas fades to the section background so there's zero hard cut
  const canvasOpacity = useTransform(
    scrollY,
    // These values get recalculated after mount — see useEffect below
    [0, 1],
    [1, 1],
  )

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // ─── Resize ───────────────────────────────────────────────────────────
    const resize = () => {
      canvas.width = canvas.offsetWidth || window.innerWidth
      canvas.height = canvas.offsetHeight || window.innerHeight
      const idx = Math.min(Math.round(frameObj.current.frame), FRAME_COUNT - 1)
      const img = imagesRef.current[idx]
      if (img?.complete && img.naturalWidth > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        drawCover(ctx, img, canvas.width, canvas.height)
      }
    }
    resize()
    window.addEventListener('resize', resize)

    // ─── Preload frames ───────────────────────────────────────────────────
    const images: HTMLImageElement[] = []
    let loaded = 0
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image()
      img.src = currentFrame(i)
      img.onload = () => {
        loaded++
        if (loaded === 1) {
          ctx.clearRect(0, 0, canvas.width, canvas.height)
          drawCover(ctx, images[0], canvas.width, canvas.height)
        }
      }
      images.push(img)
    }
    imagesRef.current = images

    // ─── KEY FIX ─────────────────────────────────────────────────────────
    // The scroll container height drives EXACTLY how much scroll distance
    // the animation gets. We set the container height dynamically so that:
    //   • 1 viewport  = sticky hero is visible
    //   • remaining   = scroll distance for the frame animation
    //
    // Formula: containerHeight = 100vh (sticky) + scrollDistance
    // We want scrollDistance = FRAME_COUNT * px_per_frame
    // Using 4px per frame feels smooth and not too long.
    const PX_PER_FRAME = 4
    const scrollDistance = FRAME_COUNT * PX_PER_FRAME  // 240 * 4 = 960px
    const vh = window.innerHeight
    container.style.height = `${vh + scrollDistance}px`

    // ─── GSAP scroll scrub ────────────────────────────────────────────────
    // start: when the TOP of container hits TOP of viewport (user just arrives)
    // end:   when the BOTTOM of container hits BOTTOM of viewport (last px of container)
    // This means frames play for EXACTLY the extra scrollDistance we set above.
    // Zero dead space. Zero premature finish.
    const st = gsap.to(frameObj.current, {
      frame: FRAME_COUNT - 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero-scroll-container',
        start: 'top top',        // animation starts the MOMENT hero enters view
        end: 'bottom bottom',    // animation ends the MOMENT last px of container scrolls past
        scrub: 0.15,
      },
      onUpdate: () => {
        const idx = Math.min(Math.round(frameObj.current.frame), FRAME_COUNT - 1)
        const img = images[idx]
        if (img?.complete && img.naturalWidth > 0) {
          ctx.clearRect(0, 0, canvas.width, canvas.height)
          drawCover(ctx, img, canvas.width, canvas.height)
        }
      },
    })

    // Recalculate on resize (viewport height may change on mobile)
    const handleResize = () => {
      const newVh = window.innerHeight
      container.style.height = `${newVh + scrollDistance}px`
      ScrollTrigger.refresh()
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('resize', handleResize)
      st.scrollTrigger?.kill()
      st.kill()
    }
  }, [])

  return (
    // No fixed h-[260vh] — height is set dynamically in useEffect above
    <div
      id="hero-scroll-container"
      ref={containerRef}
      className="relative hero-grain z-[1]"
    >
      {/* ── Sticky viewport ── always exactly the visible screen height ── */}
      <div className="sticky top-0 w-full overflow-hidden bg-[#1C3A2A] h-[100dvh]">

        {/* Canvas — frame animation */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />

        {/* Gradient overlay for legibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: [
              'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.55) 100%)',
              'radial-gradient(ellipse at center, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%)',
            ].join(','),
          }}
        />

        {/* Bottom fade — blends canvas into next section, kills the hard green edge */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, #1C3A2A 100%)',
          }}
        />

        {/* Hero text — fades out as user starts scrolling */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none z-10"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-[#4CAF7D] text-xs sm:text-sm tracking-[0.25em] sm:tracking-[0.4em] uppercase mb-3 sm:mb-5"
            style={{ fontFamily: "'Space Grotesk', sans-serif", textShadow: '0 1px 12px rgba(0,0,0,0.8)' }}
          >
            Personalized Nutrition · Delivered Fresh
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-white leading-[1.1] max-w-4xl"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.2rem, 8vw, 7rem)',
              fontWeight: 700,
              textShadow: '0 2px 24px rgba(0,0,0,0.9), 0 1px 4px rgba(0,0,0,0.7)',
            }}
          >
            Eat Smart.
            <br />
            <span style={{ fontStyle: 'italic', color: '#4CAF7D' }}>
              Live Better.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="text-white/90 text-sm sm:text-lg mt-4 sm:mt-6 max-w-xl leading-relaxed px-2"
            style={{ fontFamily: "'DM Sans', sans-serif", textShadow: '0 1px 16px rgba(0,0,0,0.9)' }}
          >
            Keto · PCOS · Protein Plans — crafted by a personal nutritionist,
            delivered fresh to your door.
          </motion.p>

          {/* Delivery cities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 mt-5 sm:mt-8"
          >
            {['Karachi', 'Lahore', 'Islamabad', 'UAE'].map((city, i) => (
              <span
                key={city}
                className="flex items-center gap-2 text-white/80 text-sm"
                style={{ fontFamily: "'Space Grotesk', sans-serif", textShadow: '0 1px 8px rgba(0,0,0,0.8)' }}
              >
                {i > 0 && <span className="text-[#4CAF7D]">·</span>}
                {city}
              </span>
            ))}
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="absolute bottom-10 hidden sm:flex flex-col items-center gap-2 text-white/40"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-2"
            >
              <span
                className="text-xs tracking-[0.3em] uppercase"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Scroll to open
              </span>
              <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}