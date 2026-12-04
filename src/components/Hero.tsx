import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { MARQUEE_ITEMS, SITE_INFO } from '../data/siteData'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface HeroProps {
  onOpenProduct: (productId: string) => void
}

export function Hero({ onOpenProduct }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [paused, setPaused] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])

  const togglePlayback = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      void v.play()
      setPaused(false)
    } else {
      v.pause()
      setPaused(true)
    }
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Holz Concept"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-zinc-950 text-white"
    >
      {/* Full-bleed 16:9 Architectural Cinema Showroom Film */}
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        src="/video/holz-hero.mp4"
        poster="/video/holz-hero-poster.webp"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-label="Holz Concept showroom ve koleksiyon tanıtım filmi"
      />
      {/* Cinematic readability scrim (keeps architecture glowing on right, copy razor sharp on left) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-zinc-950/84 via-zinc-950/48 to-zinc-950/18" />
      <div className="absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-zinc-950/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-zinc-950/90 via-zinc-950/45 to-transparent" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-28 pt-28 sm:px-6 lg:px-8 lg:pb-32 lg:pt-28">
        <div className="grid w-full grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <motion.div style={{ y: textY }} className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#C5A072]"
            >
              Ankara Siteler · {SITE_INFO.tagline}
            </motion.p>

            <h1 className="mt-6 font-display text-[3.2rem] font-medium leading-[0.95] tracking-[-0.01em] sm:text-7xl lg:text-[5.75rem]">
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
              className="mt-7 max-w-lg text-[15px] leading-relaxed text-white/82"
            >
              Masif Amerikan ceviz, hakiki İtalyan deri, doğal Nero mermer ve traverteni
              mekânınızın ölçüsüne göre Siteler’deki atölyemizde üretiyoruz.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-3"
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

          {/* Subtle architectural film control & signature quick-open on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
            className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-end"
          >
            <div className="w-full max-w-xs border border-white/20 bg-zinc-950/55 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-3">
                <div>
                  <div className="text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#C5A072]">
                    Showroom Filmi
                  </div>
                  <div className="mt-1 font-display text-xl text-white">2026 Koleksiyonu</div>
                </div>
                <button
                  type="button"
                  onClick={togglePlayback}
                  aria-label={paused ? 'Filmi oynat' : 'Filmi duraklat'}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-zinc-950"
                >
                  {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 text-[12px] text-white/75">
                <span>12 Özel Tasarım Seri</span>
                <button
                  type="button"
                  onClick={() => onOpenProduct('modena')}
                  className="whitespace-nowrap font-semibold tracking-[0.1em] uppercase text-[#C5A072] transition-colors hover:text-white cursor-pointer"
                >
                  Modena Köşe →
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
