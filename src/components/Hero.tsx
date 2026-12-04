import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { MARQUEE_ITEMS, SITE_INFO } from '../data/siteData'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface HeroProps {
  onOpenProduct: (productId: string) => void
}

const HERO_CHAPTERS = [
  { number: '01', title: 'Showroom Ana Galeri', productId: 'modena', cta: 'Modena Köşe' },
  { number: '02', title: 'Modena Kavisli Köşe', productId: 'modena', cta: 'Modena Köşe' },
  { number: '03', title: 'Savona Deri Chester', productId: 'savona', cta: 'Savona Chester' },
  { number: '04', title: 'Aurelia Yemek Odası', productId: 'aurelia', cta: 'Aurelia Masa' },
  { number: '05', title: 'Palazzo Yatak Odası', productId: 'palazzo', cta: 'Palazzo Yatak' },
  { number: '06', title: 'Atelier Giyinme Odası', productId: 'atelier', cta: 'Atelier Dolap' },
] as const

export function Hero({ onOpenProduct }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [chapterIdx, setChapterIdx] = useState(0)
  const [progressPct, setProgressPct] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])

  // Lock continuous muted playback across iOS Safari, iPadOS, Android, Desktop, and Smart TVs (unstoppable)
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.defaultMuted = true
    v.setAttribute('playsinline', '')
    v.setAttribute('webkit-playsinline', 'true')

    const ensurePlay = () => {
      if (document.visibilityState !== 'hidden' && v.paused) {
        v.muted = true
        void v.play().catch(() => {})
      }
    }
    ensurePlay()

    const onVisibility = () => ensurePlay()
    const onFirstTouch = () => ensurePlay()
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('touchstart', onFirstTouch, { passive: true, once: true })
    window.addEventListener('pointerdown', onFirstTouch, { passive: true, once: true })
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('touchstart', onFirstTouch)
      window.removeEventListener('pointerdown', onFirstTouch)
    }
  }, [])

  const handleTimeUpdate = () => {
    const v = videoRef.current
    if (!v || !v.duration || !Number.isFinite(v.duration)) return
    const ratio = (v.currentTime % v.duration) / v.duration
    setProgressPct(ratio * 100)
    const idx = Math.min(HERO_CHAPTERS.length - 1, Math.floor(ratio * HERO_CHAPTERS.length))
    setChapterIdx(idx)
  }

  const activeChapter = HERO_CHAPTERS[chapterIdx]

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Holz Concept"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-zinc-950 text-white"
    >
      {/* Full-bleed 16:9 Architectural Cinema Showroom Film — continuous, unpausable */}
      <video
        ref={videoRef}
        className="pointer-events-none select-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
        src="/video/holz-hero.mp4"
        poster="/video/holz-hero-poster.webp"
        autoPlay
        loop
        muted
        playsInline
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onPause={(e) => {
          const v = e.currentTarget
          if (document.visibilityState !== 'hidden') {
            v.muted = true
            void v.play().catch(() => {})
          }
        }}
        onContextMenu={(e) => e.preventDefault()}
        aria-label="Holz Concept showroom ve koleksiyon tanıtım filmi"
      />
      {/* Cinematic readability scrim */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-zinc-950/84 via-zinc-950/46 to-zinc-950/18" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-zinc-950/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-zinc-950/90 via-zinc-950/45 to-transparent" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-24 pt-28 sm:px-6 md:pb-28 lg:px-8 lg:pb-32 lg:pt-28 2xl:max-w-[1560px]">
        <div className="grid w-full grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <motion.div style={{ y: textY }} className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#C5A072] sm:text-[11.5px]"
            >
              Ankara Siteler · {SITE_INFO.tagline}
            </motion.p>

            <h1 className="mt-5 font-display text-[3.1rem] font-medium leading-[0.95] tracking-[-0.01em] sm:mt-6 sm:text-7xl lg:text-[5.75rem] 2xl:text-[6.5rem]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, ease: EASE }}
                >
                  Zamansız
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block italic text-[#C5A072]"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
                >
                  formlar,
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
                >
                  ustalıkla.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
              className="mt-6 max-w-lg text-[14.5px] leading-relaxed text-white/82 sm:mt-7 sm:text-[15.5px]"
            >
              Masif Amerikan ceviz, hakiki İtalyan deri, doğal Nero mermer ve traverteni
              mekânınızın ölçüsüne göre Siteler’deki atölyemizde üretiyoruz.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9"
            >
              <a
                href="#urunler"
                className="inline-flex items-center gap-2 whitespace-nowrap bg-white px-6 py-3.5 text-[12px] font-semibold tracking-[0.11em] uppercase text-zinc-950 transition-colors hover:bg-[#C5A072]"
              >
                <span>Koleksiyonu Keşfet</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#iletisim"
                className="inline-flex items-center whitespace-nowrap border border-white/70 bg-zinc-950/30 px-6 py-3.5 text-[12px] font-semibold tracking-[0.11em] uppercase text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-zinc-950"
              >
                Showroom Randevusu
              </a>
            </motion.div>
          </motion.div>

          {/* Non-stoppable live scene indicator synced to the continuous showroom film */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
            className="hidden md:col-span-12 md:flex md:justify-end lg:col-span-5"
          >
            <div className="w-full max-w-xs border border-white/20 bg-zinc-950/55 p-5 backdrop-blur-md">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#C5A072]">
                  Showroom · 2026
                </span>
                <span className="font-display text-lg italic text-white/80 tabular-nums">
                  {activeChapter.number} / 0{HERO_CHAPTERS.length}
                </span>
              </div>
              <div className="mt-1.5 font-display text-2xl leading-tight text-white">
                {activeChapter.title}
              </div>
              <div className="mt-4 h-[2px] w-full bg-white/15">
                <div
                  className="h-full bg-[#C5A072] transition-[width] duration-300 ease-linear"
                  style={{ width: `${Math.max(4, progressPct)}%` }}
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between gap-3 text-[12px] text-white/75">
                <span>12 Özel Tasarım Seri</span>
                <button
                  type="button"
                  onClick={() => onOpenProduct(activeChapter.productId)}
                  className="whitespace-nowrap font-semibold tracking-[0.1em] uppercase text-[#C5A072] transition-colors hover:text-white cursor-pointer"
                >
                  {activeChapter.cta} →
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom material marquee */}
      <div className="relative z-10 border-y border-white/12 bg-zinc-950/75 py-3.5 backdrop-blur-sm">
        <div className="animate-marquee-slow">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex shrink-0 items-center gap-8 pr-8 font-display text-xl italic text-white/80"
            >
              <span>{item}</span>
              <span className="text-[#C5A072]" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
