import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { HERO_STAGES, SITE_INFO } from '../data/siteData'

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

function segment(progress: number, start: number, end: number) {
  return clamp((progress - start) / (end - start), 0, 1)
}

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const videoWrapRef = useRef<HTMLDivElement | null>(null)
  const blueprintRef = useRef<SVGSVGElement | null>(null)
  const stage2WrapRef = useRef<HTMLDivElement | null>(null)
  const stage2DividerRef = useRef<HTMLDivElement | null>(null)
  const stage3WrapRef = useRef<HTMLDivElement | null>(null)
  const stage4WrapRef = useRef<HTMLDivElement | null>(null)
  const duskOverlayRef = useRef<HTMLDivElement | null>(null)
  const progressBarRef = useRef<HTMLDivElement | null>(null)
  const scrollCueRef = useRef<HTMLDivElement | null>(null)

  const [activeStage, setActiveStage] = useState(0)

  useEffect(() => {
    let rafId = 0
    let targetProgress = 0
    let currentProgress = 0
    let lastStage = 0

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const measureTarget = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const maxScroll = Math.max(el.offsetHeight - window.innerHeight, 1)
      targetProgress = clamp(-rect.top / maxScroll, 0, 1)
    }

    const applyVisuals = (p: number) => {
      // Determine discrete active stage aligned cleanly with curtain reveals
      const nextStage = p < 0.24 ? 0 : p < 0.52 ? 1 : p < 0.78 ? 2 : 3
      if (nextStage !== lastStage) {
        lastStage = nextStage
        setActiveStage(nextStage)
      }

      // 1. Base showroom video smooth dolly
      if (videoWrapRef.current) {
        const videoScale = 1 + segment(p, 0, 0.35) * 0.08
        videoWrapRef.current.style.transform = `scale(${videoScale.toFixed(4)})`
      }

      // 2. Architectural CAD blueprint overlay (inspired by scroll-to-build blueprint)
      if (blueprintRef.current) {
        const drawIn = segment(p, 0.0, 0.2)
        const fadeOut = 1 - segment(p, 0.22, 0.36)
        const bpOpacity = (0.35 + drawIn * 0.65) * fadeOut
        blueprintRef.current.style.opacity = bpOpacity.toFixed(3)
        blueprintRef.current.style.setProperty('--bp-progress', drawIn.toFixed(4))
      }

      // 3. Stage 2: Horizontal architectural curtain reveal (Masif Ceviz & Salon)
      const s2Reveal = segment(p, 0.22, 0.44)
      if (stage2WrapRef.current) {
        const rightInset = (1 - s2Reveal) * 100
        stage2WrapRef.current.style.clipPath = `inset(0 ${rightInset.toFixed(2)}% 0 0)`
        const img = stage2WrapRef.current.firstElementChild as HTMLElement | null
        if (img) {
          const s2Scale = 1.09 - segment(p, 0.22, 0.58) * 0.08
          img.style.transform = `scale(${s2Scale.toFixed(4)})`
        }
      }
      if (stage2DividerRef.current) {
        const activeLine = s2Reveal > 0.01 && s2Reveal < 0.99
        stage2DividerRef.current.style.opacity = activeLine ? '1' : '0'
        stage2DividerRef.current.style.left = `${(s2Reveal * 100).toFixed(2)}%`
      }

      // 4. Stage 3: Upward curtain reveal (Konyak Deri, Yemek & TV Duvar Sistemi)
      const s3Reveal = segment(p, 0.5, 0.72)
      if (stage3WrapRef.current) {
        const topInset = (1 - s3Reveal) * 100
        stage3WrapRef.current.style.clipPath = `inset(${topInset.toFixed(2)}% 0 0 0)`
        const img = stage3WrapRef.current.firstElementChild as HTMLElement | null
        if (img) {
          const s3Scale = 1.08 - segment(p, 0.5, 0.86) * 0.07
          img.style.transform = `scale(${s3Scale.toFixed(4)})`
        }
      }

      // 5. Stage 4: Dusk architectural showroom panorama reveal
      const s4Reveal = segment(p, 0.76, 0.94)
      if (stage4WrapRef.current) {
        stage4WrapRef.current.style.opacity = s4Reveal.toFixed(3)
        const img = stage4WrapRef.current.firstElementChild as HTMLElement | null
        if (img) {
          const s4Scale = 1.06 - s4Reveal * 0.05
          img.style.transform = `scale(${s4Scale.toFixed(4)})`
        }
      }

      // 6. Day-to-evening warm architectural lighting shift
      if (duskOverlayRef.current) {
        const duskStrength = segment(p, 0.58, 0.96)
        duskOverlayRef.current.style.opacity = (0.15 + duskStrength * 0.65).toFixed(3)
      }

      // 7. Right vertical progress rail
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleY(${Math.max(0.06, p).toFixed(4)})`
      }

      // 8. Scroll cue fade out
      if (scrollCueRef.current) {
        const cueOpacity = 1 - segment(p, 0.01, 0.1)
        scrollCueRef.current.style.opacity = cueOpacity.toFixed(3)
      }
    }

    const tick = () => {
      if (reducedMotion) {
        currentProgress = targetProgress
      } else {
        currentProgress += (targetProgress - currentProgress) * 0.11
      }
      applyVisuals(currentProgress)
      rafId = window.requestAnimationFrame(tick)
    }

    measureTarget()
    applyVisuals(targetProgress)
    rafId = window.requestAnimationFrame(tick)

    window.addEventListener('scroll', measureTarget, { passive: true })
    window.addEventListener('resize', measureTarget, { passive: true })

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', measureTarget)
      window.removeEventListener('resize', measureTarget)
    }
  }, [])

  const scrollToStage = (stageIndex: number) => {
    const el = sectionRef.current
    if (!el) return
    const targets = [0.0, 0.44, 0.72, 0.98]
    const maxScroll = Math.max(el.offsetHeight - window.innerHeight, 1)
    const destY = el.offsetTop + maxScroll * targets[stageIndex]
    window.scrollTo({ top: destY, behavior: 'smooth' })
  }

  const stage = HERO_STAGES[activeStage]

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Holz Concept Mimari Showroom Vitrini"
      className="relative h-[260vh] sm:h-[310vh] bg-zinc-950"
    >
      {/* Sticky Full-Viewport Interactive Canvas */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-zinc-950">
        {/* Layer 0: Auto-playing Silent HD Showroom Video */}
        <div
          ref={videoWrapRef}
          className="absolute inset-0 will-change-transform"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/hero-poster.jpg"
            className="h-full w-full object-cover object-center"
          >
            <source src="/videos/hero-showroom.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Architectural Blueprint SVG Overlay (Scroll-Synced CAD Lines) */}
        <svg
          ref={blueprintRef}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full z-10"
          style={{ opacity: 0.45 }}
          aria-hidden="true"
        >
          {/* Architectural Elevation Axes */}
          <line
            x1="96"
            y1="140"
            x2="1344"
            y2="140"
            stroke="#FFFFFF"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <line
            x1="96"
            y1="760"
            x2="1344"
            y2="760"
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <line
            x1="96"
            y1="140"
            x2="96"
            y2="760"
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <line
            x1="1344"
            y1="140"
            x2="1344"
            y2="760"
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="1"
          />

          {/* Spatial Interior Plan Polygon (warm bronze architectural trace) */}
          <polygon
            points="270,565 720,415 1170,565 720,715"
            fill="rgba(181,142,99,0.06)"
            stroke="#C5A072"
            strokeOpacity="0.72"
            strokeWidth="1.25"
            strokeDasharray="1800"
            style={{
              strokeDashoffset: 'calc(1800 - 1800 * var(--bp-progress, 0.22))',
            }}
          />
          <line
            x1="270"
            y1="565"
            x2="1170"
            y2="565"
            stroke="#C5A072"
            strokeOpacity="0.32"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <line
            x1="720"
            y1="210"
            x2="720"
            y2="715"
            stroke="#C5A072"
            strokeOpacity="0.32"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* Architectural Dimension Callout Ticks */}
          <g stroke="#C5A072" strokeWidth="1.2" strokeOpacity="0.75">
            <path d="M96 156 V140 H112" />
            <path d="M1328 140 H1344 V156" />
            <path d="M96 744 V760 H112" />
            <path d="M1328 760 H1344 V744" />
            <circle cx="720" cy="415" r="3.5" fill="#C5A072" />
            <circle cx="270" cy="565" r="3" fill="#C5A072" />
            <circle cx="1170" cy="565" r="3" fill="#C5A072" />
          </g>

          <g
            className="hidden md:block"
            fill="#F3E7D7"
            fillOpacity="0.92"
            fontFamily="Inter, sans-serif"
            fontSize="11"
            fontWeight="500"
            letterSpacing="2.2"
          >
            <rect x="104" y="114" width="295" height="22" fill="#09090B" fillOpacity="0.52" />
            <text x="114" y="129">AKS 01 · ANKARA SİTELER SHOWROOM</text>
            <rect x="1105" y="114" width="230" height="22" fill="#09090B" fillOpacity="0.52" />
            <text x="1115" y="129">ÖLÇEK 1:50 · KOT ±0.00</text>
            <rect x="728" y="392" width="232" height="22" fill="#09090B" fillOpacity="0.52" />
            <text x="738" y="407">MASİF CEVİZ MODÜL · 285 CM</text>
          </g>
        </svg>

        {/* Layer 1: Stage 02 Curtain Reveal (Masif Ceviz & Salon) */}
        <div
          ref={stage2WrapRef}
          className="absolute inset-0 z-10 overflow-hidden will-change-[clip-path]"
          style={{ clipPath: 'inset(0 100% 0 0)' }}
        >
          <img
            src="/images/salon-genel.jpg"
            alt="Masif ceviz bazalı oturma grubu ve orta sehpa kompozisyonu"
            className="h-full w-full object-cover object-center will-change-transform"
          />
        </div>
        {/* Crisp Architectural Curtain Edge Line */}
        <div
          ref={stage2DividerRef}
          className="pointer-events-none absolute top-0 bottom-0 z-20 w-px bg-[#C5A072]/80"
          style={{ opacity: 0, left: '0%' }}
        />

        {/* Layer 2: Stage 03 Vertical Curtain Reveal (Konyak Deri, Yemek & TV Sistemi) */}
        <div
          ref={stage3WrapRef}
          className="absolute inset-0 z-20 overflow-hidden will-change-[clip-path]"
          style={{ clipPath: 'inset(100% 0 0 0)' }}
        >
          <img
            src="/images/yemek-tv-genis.jpg"
            alt="Konyak deri koltuk, oval yemek masası ve mimari TV duvar ünitesi"
            className="h-full w-full object-cover object-center will-change-transform"
          />
        </div>

        {/* Layer 3: Stage 04 Final Panorama Reveal */}
        <div
          ref={stage4WrapRef}
          className="absolute inset-0 z-30 overflow-hidden will-change-opacity"
          style={{ opacity: 0 }}
        >
          <img
            src="/images/showroom-panorama.jpg"
            alt="Holz Concept panoramik showroom akşam görünümü"
            className="h-full w-full object-cover object-center will-change-transform"
          />
        </div>

        {/* Dynamic Dusk Lighting & Editorial Readability Scrims */}
        <div
          ref={duskOverlayRef}
          className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-tr from-[#0B0D14]/80 via-[#12100E]/20 to-[#2B1F14]/25"
          style={{ opacity: 0.15 }}
        />
        <div className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-b from-zinc-950/60 via-zinc-950/15 to-zinc-950/90" />

        {/* Foreground Editorial Hero HUD */}
        <div className="relative z-40 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-24 pt-24 sm:px-6 sm:pb-16 lg:px-8 lg:pb-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            {/* Bottom-Left: Stage Caption, Stacked Display Headline & Metrics */}
            <div className="max-w-2xl">
              {/* Crisp Architectural Stage Indicator (no rounded pill badge) */}
              <div className="mb-5 inline-flex items-center gap-3 border-l-2 border-[#C5A072] bg-zinc-950/55 px-3.5 py-2 backdrop-blur-md">
                <span className="font-display text-xs font-semibold tracking-[0.2em] text-[#C5A072]">
                  {stage.index} / 04
                </span>
                <span className="h-3 w-px bg-white/25" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-white/90">
                  {stage.code}
                </span>
              </div>

              {/* Bold Stacked Architectural Display Typography */}
              <h1
                key={stage.index}
                className="font-display text-[2.5rem] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem]"
              >
                {stage.headlineLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>

              {/* Crisp Supporting Statement */}
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-200/90 sm:text-base font-normal">
                {stage.caption}
              </p>

              {/* Two Architectural Stat Blocks (Mirroring the Reference Lockup) */}
              <div className="mt-7 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/15 pt-5">
                <div>
                  <div className="font-display text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                    {SITE_INFO.googleRating} / 5
                  </div>
                  <div className="mt-0.5 text-[10.5px] font-medium tracking-[0.18em] uppercase text-zinc-300/80">
                    Google Müşteri Puanı ({SITE_INFO.googleReviewCount} Yorum)
                  </div>
                </div>

                <div className="hidden h-9 w-px bg-white/15 sm:block" aria-hidden="true" />

                <div>
                  <div className="font-display text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                    ANKARA SİTELER
                  </div>
                  <div className="mt-0.5 text-[10.5px] font-medium tracking-[0.18em] uppercase text-zinc-300/80">
                    {stage.spec}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom-Right: High-Contrast CTA Pair & Secondary Link */}
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
              <div className="flex items-center gap-2.5">
                <a
                  href="#iletisim"
                  className="inline-flex items-center justify-center bg-white px-7 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-zinc-950 transition-colors duration-200 hover:bg-stone-200 whitespace-nowrap"
                >
                  Showroom Randevusu
                </a>
                <a
                  href="#urunler"
                  aria-label="Koleksiyonu Keşfet"
                  className="inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center border border-white/35 bg-zinc-950/45 text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white hover:text-zinc-950"
                >
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <a
                href="#urunler"
                className="text-[11px] font-medium tracking-[0.2em] uppercase text-white/75 transition-colors hover:text-[#C5A072] whitespace-nowrap"
              >
                Koleksiyonları İncele
              </a>
            </div>
          </div>
        </div>

        {/* Right Architectural Stage Rail (Desktop) */}
        <div className="hidden lg:flex absolute right-8 top-1/2 z-40 -translate-y-1/2 flex-col items-end gap-4">
          <div className="relative h-28 w-px bg-white/20 overflow-hidden mr-1.5">
            <div
              ref={progressBarRef}
              className="absolute inset-x-0 top-0 h-full origin-top bg-[#C5A072]"
              style={{ transform: 'scaleY(0.06)' }}
            />
          </div>
          <div className="flex flex-col gap-2">
            {HERO_STAGES.map((item, idx) => (
              <button
                key={item.index}
                type="button"
                onClick={() => scrollToStage(idx)}
                className={`group flex items-center gap-2 text-right font-display text-[11px] tracking-[0.18em] transition-colors cursor-pointer ${
                  activeStage === idx
                    ? 'font-bold text-[#C5A072]'
                    : 'font-medium text-white/45 hover:text-white/90'
                }`}
                aria-label={`Aşama ${item.index}: ${item.code}`}
              >
                <span
                  className={`h-px transition-all duration-300 ${
                    activeStage === idx ? 'w-5 bg-[#C5A072]' : 'w-2 bg-white/30 group-hover:w-3.5'
                  }`}
                />
                <span>{item.index}</span>
              </button>
            ))}
          </div>
          {/* Minimal Scroll Cue tucked cleanly beneath stage rail (zero overlap with bottom metrics) */}
          <div
            ref={scrollCueRef}
            className="pointer-events-none mt-4 flex flex-col items-end gap-2"
          >
            <span className="relative mr-1.5 h-8 w-px overflow-hidden bg-white/25">
              <span className="animate-scroll-line absolute inset-x-0 top-0 h-full bg-[#C5A072]" />
            </span>
            <span className="text-[9.5px] font-medium tracking-[0.22em] uppercase text-white/65">
              Kaydır
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
