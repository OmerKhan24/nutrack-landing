import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only on desktop
    if (window.matchMedia('(hover: none)').matches) return

    const glow = glowRef.current
    if (!glow) return

    let raf: number
    let mx = -200, my = -200
    let cx = -200, cy = -200

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
    }

    const animate = () => {
      // Smooth follow
      cx += (mx - cx) * 0.12
      cy += (my - cy) * 0.12
      glow.style.transform = `translate(${cx - 150}px, ${cy - 150}px)`
      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 w-[300px] h-[300px] rounded-full pointer-events-none z-[9999]"
      style={{
        background: 'radial-gradient(circle, rgba(76, 175, 125, 0.12) 0%, transparent 70%)',
        mixBlendMode: 'screen',
        willChange: 'transform',
        transition: 'opacity 0.3s',
      }}
      aria-hidden="true"
    />
  )
}
