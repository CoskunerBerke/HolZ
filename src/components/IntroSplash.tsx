import { useEffect, useRef, useState } from 'react'
import { HolzEmblem } from './BrandLogo'

const FILL_DURATION_MS = 2400
const HOLD_AT_100_MS = 400
const EXIT_DURATION_MS = 900
const HARD_FAILSAFE_MS = 4600

export function IntroSplash() {
  const [visible, setVisible] = useState(true)
  const [exiting, setExiting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [logoReady, setLogoReady] = useState(false)
  const finishedRef = useRef(false)

  // Lock body scroll strictly while splash is mounted & restore reliably on unmount
  useEffect(() => {
    if (!visible || typeof document === 'undefined') return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [visible])

  // Pure rAF + GPU CSS transitions (immune to Windows reduced-motion / MotionConfig shortcuts)
  useEffect(() => {
    if (typeof window === 'undefined') return

    let rafId = 0
    let logoRafId = 0
    let holdTimer: number | null = null
    let exitTimer: number | null = null
    const startTime = performance.now()

    logoRafId = window.requestAnimationFrame(() => {
      setLogoReady(true)
    })

    const triggerDismiss = (immediate = false) => {
      if (finishedRef.current) return
      finishedRef.current = true
      setProgress(100)

      const startExit = () => {
        setExiting(true)
        exitTimer = window.setTimeout(() => {
          setVisible(false)
        }, immediate ? 420 : EXIT_DURATION_MS)
      }

      if (immediate) {
        startExit()
      } else {
        holdTimer = window.setTimeout(startExit, HOLD_AT_100_MS)
      }
    }

    const tick = (now: number) => {
      if (finishedRef.current) return
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / FILL_DURATION_MS)
      // Smooth cubic ease-in-out for luxurious letter-by-letter HOLZ illumination
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      setProgress(eased * 100)
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        triggerDismiss(false)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    const failsafeTimer = window.setTimeout(() => {
      finishedRef.current = true
      setVisible(false)
    }, HARD_FAILSAFE_MS)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        triggerDismiss(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.cancelAnimationFrame(logoRafId)
      window.cancelAnimationFrame(rafId)
      if (holdTimer !== null) window.clearTimeout(holdTimer)
      if (exitTimer !== null) window.clearTimeout(exitTimer)
      window.clearTimeout(failsafeTimer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const handleSkip = () => {
    if (finishedRef.current) return
    finishedRef.current = true
    setProgress(100)
    setExiting(true)
    window.setTimeout(() => setVisible(false), 420)
  }

  if (!visible) return null

  return (
    <div
      role="status"
      aria-label="HOLZ yükleniyor"
      onClick={handleSkip}
      style={{
        transform: exiting ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
        transition: `transform ${EXIT_DURATION_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
        willChange: 'transform',
      }}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#0B0A09] px-6 text-white select-none"
    >
      {/* Warm champagne ambient architectural glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 62% 48% at 50% 48%, rgba(197,160,114,0.14) 0%, rgba(11,10,9,0) 72%)',
        }}
      />

      <div
        className="relative z-10 flex flex-col items-center"
        style={{
          opacity: exiting ? 0 : 1,
          transform: exiting ? 'translate3d(0, -24px, 0) scale(0.98)' : 'translate3d(0, 0, 0) scale(1)',
          transition: 'opacity 520ms cubic-bezier(0.22, 1, 0.36, 1), transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Authentic enlarged 360° HOLZ circular emblem SIDE-BY-SIDE with large HOLZ lettering */}
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-7">
          <div
            style={{
              opacity: logoReady ? 1 : 0.25,
              transform: logoReady ? 'scale(1)' : 'scale(0.88)',
              transition:
                'transform 1500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <HolzEmblem light className="h-32 w-32 sm:h-40 sm:w-40" spinRing />
          </div>

          {/* Large HOLZ wordmark illuminating smoothly from H to Z */}
          <div className="relative font-sans text-[2.85rem] font-bold leading-none tracking-[0.3em] sm:text-[4.15rem]">
            <span className="block text-white/20">HOLZ</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 block overflow-hidden text-white"
              style={{
                clipPath: `inset(0 ${Math.max(0, 100 - progress)}% 0 0)`,
                WebkitClipPath: `inset(0 ${Math.max(0, 100 - progress)}% 0 0)`,
              }}
            >
              HOLZ
            </span>
          </div>
        </div>

        {/* Sleek champagne-gold progress fill bar */}
        <div className="mt-8 w-72 sm:w-80">
          <div className="h-[2px] w-full overflow-hidden bg-white/12">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#B58E63] via-[#D8B88A] to-[#F7E8CE]"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between gap-3 text-[9px] font-medium uppercase tracking-[0.14em] sm:text-[10px] sm:tracking-[0.22em]">
            <span className="whitespace-nowrap text-stone-400">
              Mimarlık · Üretim · Proje · Tasarım
            </span>
            <span className="shrink-0 font-display text-sm italic text-[#C5A072] tabular-nums">
              {String(Math.round(progress)).padStart(2, '0')}%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IntroSplash
