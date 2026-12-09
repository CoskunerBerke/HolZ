import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SITE_INFO } from '../data/siteData'
import { DEMO_ROOMS } from '../data/rooms'
import type { CinemaMotionKind } from '../data/products'
import { BlurRevealText, BorderBeam, MagneticButton } from './effects'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const HERO_STEP_MS = 5500

const MOTION_CYCLE: readonly CinemaMotionKind[] = [
  'dolly-in',
  'pan-right',
  'dolly-out',
  'pan-left',
  'dolly-in',
  'pan-right',
  'dolly-out',
]

const MOTION_CLASS: Record<CinemaMotionKind, string> = {
  'dolly-in': 'cinema-dolly-in',
  'dolly-out': 'cinema-dolly-out',
  'pan-right': 'cinema-pan-right',
  'pan-left': 'cinema-pan-left',
}

const HERO_MARQUEE_ITEMS = [
  '7 Konsept Demo Odası',
  'Pinterest’ten Birebir Özel Üretim',
  'Evinize Özel Santimetre Ölçü',
  'Masif Amerikan Ceviz',
  'Doğal Traverten & Calacatta Mermer',
  'Ankara Siteler Atölye İşçiliği',
] as const

export interface HeroProps {
  onSelectRoom: (roomIndex: number) => void
}

export function Hero({ onSelectRoom }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [step, setStep] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])

  // Preload all 7 curated concept room frames for zero-flicker GPU cross-dissolves
  useEffect(() => {
    DEMO_ROOMS.forEach((room) => {
      const img = new Image()
      img.src = room.mainImage
    })
  }, [])

  // Continuous unstoppable GPU compositor showroom sequence (zero pause control, zero <video>)
  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((s) => s + 1)
    }, HERO_STEP_MS)
    return () => window.clearInterval(id)
  }, [])

  const totalRooms = DEMO_ROOMS.length
  const activeIdx = step % totalRooms
  const prevIdx = step > 0 ? (step - 1) % totalRooms : null
  const activeRoom = DEMO_ROOMS[activeIdx]

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Holz Concept"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#141413] text-white"
    >
      {/* Full-bleed Native GPU Compositor Cinema Film across all 7 real showroom concept rooms */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 -z-20 overflow-hidden bg-[#141413]"
      >
        {DEMO_ROOMS.map((room, i) => {
          const isActive = i === activeIdx
          const isPrev = prevIdx !== null && i === prevIdx
          if (!isActive && !isPrev) return null

          const layerCycle = isActive
            ? Math.floor(step / totalRooms)
            : Math.floor((step - 1) / totalRooms)
          const motionKind = MOTION_CYCLE[i % MOTION_CYCLE.length]

          return (
            <div
              key={`${room.id}-${layerCycle}`}
              className={`cinema-layer absolute inset-0 ${
                isActive
                  ? step > 0
                    ? 'z-10 cinema-fade-in'
                    : 'z-10 opacity-100'
                  : 'z-0 opacity-100'
              }`}
            >
              <img
                src={room.mainImage}
                alt=""
                decoding="async"
                fetchPriority={i === 0 ? 'high' : 'auto'}
                className={`cinema-layer h-full w-full object-cover object-center ${MOTION_CLASS[motionKind]}`}
              />
            </div>
          )
        })}
      </div>

      {/* Cinematic obsidian readability scrim */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#141413]/88 via-[#141413]/56 to-[#141413]/22" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-[#141413]/75 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-[#141413]/92 via-[#141413]/48 to-transparent" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-20 pt-28 sm:px-6 md:pb-24 lg:px-8 lg:pb-28 lg:pt-28 2xl:max-w-[1560px]">
        <div className="grid w-full grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <motion.div style={{ y: textY }} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#C5A072] shrink-0" aria-hidden="true" />
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#C5A072] sm:text-[11.5px]">
                Ankara Siteler · {SITE_INFO.tagline}
              </p>
            </motion.div>

            <h1 className="mt-5 font-display text-[2.85rem] font-medium leading-[1.03] tracking-[-0.01em] text-white sm:mt-6 sm:text-6xl lg:text-[5rem] 2xl:text-[5.75rem]">
              <BlurRevealText
                as="span"
                text="Siz hayal edin,"
                immediate
                delay={0.08}
                stagger={0.055}
                className="block"
              />
              <BlurRevealText
                as="span"
                text="biz ölçünüze göre üretelim."
                immediate
                delay={0.28}
                stagger={0.055}
                className="block italic text-[#C5A072]"
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.52, ease: EASE }}
              className="mt-6 max-w-xl text-[14.5px] leading-relaxed text-white/85 sm:mt-7 sm:text-[15.5px]"
            >
              Sabit katalog satmıyoruz — showroom’umuzdaki 7 konsept oda ustalık örneklerimizdir.
              Pinterest’ten beğendiğiniz bir tasarımı getirin ya da hayalinizdeki odayı tarif edin;
              evinizin ölçüsüne göre Siteler atölyemizde sıfırdan üretelim.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.64, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-9"
            >
              <MagneticButton
                href="#odalar"
                shimmer
                variant="custom"
                className="border border-[#F4F0EA] bg-[#F4F0EA] px-6 py-3.5 text-[#141413] hover:border-[#C5A072] hover:bg-[#C5A072]"
              >
                <span>7 Konsept Odayı Keşfet</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>

              <MagneticButton
                href="#ozel-uretim"
                variant="ghost"
                className="backdrop-blur-xs"
              >
                <span>Pinterest ile Özel Üretim</span>
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Non-stoppable live ODA 01 / 07 architectural indicator with BorderBeam & GPU progress bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.62, ease: EASE }}
            className="hidden md:col-span-12 md:flex md:justify-end lg:col-span-5"
          >
            <div className="relative w-full max-w-xs border border-white/20 bg-[#141413]/72 p-5 backdrop-blur-md">
              <BorderBeam duration={10} borderWidth={1} />
              <div className="relative z-10">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#C5A072]">
                    Konsept Demo · {activeRoom.styleTag}
                  </span>
                  <span className="font-display text-lg italic text-white/90 tabular-nums whitespace-nowrap">
                    ODA {activeRoom.number} / 0{totalRooms}
                  </span>
                </div>
                <div className="mt-2 font-display text-2xl leading-snug text-white">
                  {activeRoom.title}
                </div>
                <div className="mt-4 h-[2px] w-full overflow-hidden bg-white/15">
                  <div key={`bar-${step}`} className="cinema-bar-fill h-full w-full bg-[#C5A072]" />
                </div>
                <div className="mt-3.5 flex items-center justify-between gap-3 text-[12px] text-white/75">
                  <span>{activeRoom.hotspots.length} İnteraktif Parça</span>
                  <button
                    type="button"
                    onClick={() => onSelectRoom(activeIdx)}
                    className="cursor-pointer whitespace-nowrap font-semibold tracking-[0.1em] uppercase text-[#C5A072] transition-colors hover:text-white"
                  >
                    Odayı İncele →
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom architectural bespoke marquee */}
      <div className="relative z-10 border-y border-white/12 bg-[#141413]/82 py-3.5 backdrop-blur-sm">
        <div className="animate-marquee-slow">
          {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map(
            (item, i) => (
              <span
                key={`${item}-${i}`}
                className="flex shrink-0 items-center gap-8 pr-8 font-display text-xl italic text-white/85"
              >
                <span>{item}</span>
                <span className="text-[#C5A072]" aria-hidden="true">
                  ✦
                </span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  )
}
