import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { DEMO_ROOMS } from '../data/rooms'
import { getRoomImageSrcSet, getRoomImageVariant } from '../lib/roomImages'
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

const ROOM_HERO_FOCAL: Record<string, string> = {
  'room-01': 'object-[56%_62%]',
  'room-02': 'object-[50%_62%]',
  'room-03': 'object-[52%_62%]',
  'room-04': 'object-[46%_64%]',
  'room-05': 'object-[56%_58%]',
  'room-06': 'object-[54%_60%]',
  'room-07': 'object-[54%_68%]',
}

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

  // Dramatic physical scroll depth parallax (GPU-composited transform & opacity only)
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.18])

  const totalRooms = DEMO_ROOMS.length
  const activeIdx = step % totalRooms
  const prevIdx = step > 0 ? (step - 1) % totalRooms : null
  const activeRoom = DEMO_ROOMS[activeIdx]

  // Preload ONLY the next upcoming Hero slide at viewport-matched width (cuts initial load from 4.19 MB to ~110 KB!)
  useEffect(() => {
    if (typeof window === 'undefined' || totalRooms < 2) return
    const nextRoom = DEMO_ROOMS[(activeIdx + 1) % totalRooms]
    if (!nextRoom) return
    const targetW: 960 | 1600 = window.innerWidth < 1024 ? 960 : 1600
    const timer = window.setTimeout(() => {
      const img = new Image()
      img.src = getRoomImageVariant(nextRoom.mainImage, targetW)
    }, step === 0 ? 1400 : 250)
    return () => window.clearTimeout(timer)
  }, [activeIdx, step, totalRooms])

  // Unstoppable continuous showroom cinema sequence (0 <video>, 0 pause controls)
  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((s) => s + 1)
    }, HERO_STEP_MS)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="HOLZ"
      className="min-h-svh-safe relative isolate flex flex-col justify-between overflow-hidden bg-[#100F0E] text-white"
    >
      {/* Full-bleed Native GPU Compositor Cinema Film across all 7 authentic showroom rooms + scroll depth parallax */}
      <motion.div
        aria-hidden="true"
        style={{ scale: bgScale, y: bgY }}
        className="pointer-events-none select-none absolute inset-0 -z-20 overflow-hidden bg-[#100F0E] will-change-transform"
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
                src={getRoomImageVariant(room.mainImage, 1600)}
                srcSet={getRoomImageSrcSet(room.mainImage)}
                sizes="100vw"
                alt=""
                decoding="async"
                fetchPriority={i === 0 ? 'high' : 'auto'}
                className={`cinema-layer h-full w-full object-cover ${
                  ROOM_HERO_FOCAL[room.id] ?? 'object-center'
                } ${MOTION_CLASS[motionKind]}`}
              />
            </div>
          )
        })}
      </motion.div>

      {/* Refined obsidian directional scrims + soft architectural ceiling-glare vignette */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#100F0E]/88 via-[#100F0E]/54 to-[#100F0E]/18" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-[#100F0E]/85 via-[#100F0E]/36 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-52 bg-gradient-to-t from-[#100F0E]/94 via-[#100F0E]/50 to-transparent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 84% 78% at 62% 58%, rgba(16,15,14,0) 44%, rgba(16,15,14,0.46) 100%)',
        }}
      />

      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-24 pt-24 sm:px-6 md:pb-20 md:pt-28 lg:px-8 lg:pb-24 lg:pt-28 2xl:max-w-[1560px]">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="grid w-full grid-cols-1 items-end gap-10 lg:grid-cols-12 will-change-transform"
        >
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="flex items-center gap-3"
            >
              <span className="h-[1px] w-7 bg-[#C5A072] shrink-0 sm:w-9" aria-hidden="true" />
              <p className="text-[10.5px] font-medium tracking-[0.2em] uppercase text-[#C5A072] sm:text-[11.5px] sm:tracking-[0.24em]">
                <span>İÇ MİMARİ · PROJE · MOBİLYA · ÜRETİM</span>
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
              className="mt-4 font-display text-xl italic leading-snug text-white/85 sm:mt-5 sm:text-2xl lg:text-[1.75rem]"
            >
              En büyük amacımız;
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE }}
              className="mt-2 font-display text-[2.6rem] font-medium leading-[1.04] tracking-[-0.015em] text-white sm:mt-2.5 sm:text-6xl lg:text-[5.1rem] 2xl:text-[5.75rem]"
            >
              <BlurRevealText
                as="span"
                text="Kalıcı bir estetiği"
                immediate
                delay={0.14}
                stagger={0.055}
                className="block"
              />
              <BlurRevealText
                as="span"
                text="miras bırakmak."
                immediate
                delay={0.32}
                stagger={0.055}
                className="block italic text-[#C5A072]"
              />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.5, ease: EASE }}
              className="mt-5 max-w-xl text-[14px] leading-[1.68] text-white/85 sm:mt-6 sm:text-[15.5px] sm:leading-relaxed"
            >
              Ankara Siteler atölyemizde masif ahşap, doğal taş ve rafine döşeme işçiliğini mimari
              oranlarla buluşturuyor; showroom koleksiyonlarımızı ve hayalinizdeki özel tasarımları
              evinizin gerçek ölçüsüne göre üretiyoruz.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.62, ease: EASE }}
              className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <div className="w-full sm:w-auto">
                <MagneticButton
                  href="#odalar"
                  shimmer
                  variant="custom"
                  className="w-full justify-center border border-[#F4F0EA] bg-[#F4F0EA] px-6 py-3.5 text-[#100F0E] hover:border-[#C5A072] hover:bg-[#C5A072] sm:w-auto sm:px-7 sm:py-4"
                >
                  <span>Odaları Keşfet</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </MagneticButton>
              </div>

              <div className="w-full sm:w-auto">
                <MagneticButton
                  href="#ozel-uretim"
                  variant="ghost"
                  className="w-full justify-center px-6 py-3.5 backdrop-blur-xs sm:w-auto sm:py-4"
                >
                  <span>Özel Üretim Atölyesi</span>
                </MagneticButton>
              </div>
            </motion.div>
          </div>

          {/* Clickable live ODA 01 / 07 architectural glass HUD with bright BorderBeam */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.6, ease: EASE }}
            className="hidden md:col-span-12 md:flex md:justify-end lg:col-span-5"
          >
            <button
              type="button"
              onClick={() => onSelectRoom(activeIdx)}
              className="group relative block w-full max-w-[340px] cursor-pointer border border-white/20 bg-[#100F0E]/72 p-5 text-left backdrop-blur-md transition-colors hover:border-[#C5A072]/70"
            >
              <BorderBeam duration={5.5} borderWidth={2} />
              <div className="relative z-10 w-full">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#C5A072]">
                    Showroom · {activeRoom.styleTag}
                  </span>
                  <span className="font-display text-lg italic text-white/95 tabular-nums whitespace-nowrap">
                    ODA {activeRoom.number}
                  </span>
                </div>
                <div className="mt-2 font-display text-2xl leading-snug text-white transition-colors group-hover:text-[#F4E4C8]">
                  {activeRoom.title}
                </div>
                <div className="mt-4 h-[2px] w-full overflow-hidden bg-white/15">
                  <div key={`bar-${step}`} className="cinema-bar-fill h-full w-full bg-[#C5A072]" />
                </div>
                <div className="mt-3.5 flex items-center justify-between gap-3 text-[12px] text-white/75">
                  <span>{activeRoom.hotspots.length} İnteraktif Parça</span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap font-semibold tracking-[0.12em] uppercase text-[#C5A072] transition-colors group-hover:text-white">
                    <span>Odayı Aç</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Poliform-style architectural room datum rail + scroll cue (md+: avoids overlapping mobile QuickBar) */}
      <div className="relative z-10 hidden border-t border-white/12 bg-[#100F0E]/82 backdrop-blur-md md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8 2xl:max-w-[1560px]">
          <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:gap-1.5">
            {DEMO_ROOMS.map((room, idx) => {
              const isCurrent = idx === activeIdx
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => onSelectRoom(idx)}
                  className={`group flex shrink-0 cursor-pointer items-center gap-1.5 border px-2 py-1.5 text-[10px] font-medium tracking-[0.07em] uppercase transition-colors whitespace-nowrap xl:px-2.5 xl:text-[10.5px] xl:tracking-[0.09em] ${
                    isCurrent
                      ? 'border-[#C5A072]/70 bg-white/10 text-white'
                      : 'border-transparent text-white/55 hover:border-white/15 hover:text-white'
                  }`}
                >
                  <span
                    className={`font-display text-sm italic tabular-nums ${
                      isCurrent ? 'text-[#C5A072]' : 'text-white/45 group-hover:text-[#C5A072]'
                    }`}
                  >
                    {room.number}
                  </span>
                  <span className="hidden lg:inline">{room.shortTitle}</span>
                </button>
              )
            })}
          </div>

          <a
            href="#manifesto"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap text-[10px] font-medium tracking-[0.18em] uppercase text-white/65 transition-colors hover:text-[#C5A072] sm:inline-flex"
          >
            <span>Keşfet</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#C5A072]" />
          </a>
        </div>
      </div>
    </section>
  )
}
