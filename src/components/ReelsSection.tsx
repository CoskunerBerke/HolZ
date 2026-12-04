import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import {
  CINEMA_REELS,
  PRODUCTION_FIELDS,
  type CinemaMotionKind,
  type CinemaReelItem,
} from '../data/products'
import { SITE_INFO } from '../data/siteData'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const REEL_STEP_MS = 4600

interface ReelsSectionProps {
  onOpenProduct?: (productId: string) => void
}

const REEL_MOTION_CLASS: Record<CinemaMotionKind, string> = {
  'dolly-in': 'cinema-reel-dolly-in',
  'dolly-out': 'cinema-reel-dolly-out',
  'pan-right': 'cinema-reel-pan-right',
  'pan-left': 'cinema-reel-pan-left',
}

function ReelCinemaCard({
  reel,
  index,
  onOpenProduct,
}: {
  reel: CinemaReelItem
  index: number
  onOpenProduct?: (productId: string) => void
}) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    reel.frames.forEach((f) => {
      const img = new Image()
      img.src = f.src
    })
  }, [reel.frames])

  // Staggered continuous GPU cycle so all 4 vertical showcases glide smoothly without 30fps video judder
  useEffect(() => {
    let intervalId: number | null = null
    const startId = window.setTimeout(() => {
      setStep((s) => s + 1)
      intervalId = window.setInterval(() => {
        setStep((s) => s + 1)
      }, REEL_STEP_MS)
    }, REEL_STEP_MS + reel.startDelayMs)

    return () => {
      window.clearTimeout(startId)
      if (intervalId !== null) window.clearInterval(intervalId)
    }
  }, [reel.startDelayMs])

  const len = reel.frames.length
  const activeIdx = step % len
  const prevIdx = step > 0 ? (step - 1) % len : null
  const currentStepDurationMs = step === 0 ? REEL_STEP_MS + reel.startDelayMs : REEL_STEP_MS
  const firstMotionDurationMs = REEL_STEP_MS + reel.startDelayMs + 1800

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
      className="group flex flex-col border border-white/12 bg-zinc-900/60"
    >
      <button
        type="button"
        onClick={() => onOpenProduct?.(reel.productId)}
        className="relative aspect-[9/16] w-full overflow-hidden bg-zinc-900 text-left cursor-pointer"
        aria-label={`${reel.title} koleksiyonunu incele`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden bg-zinc-950"
        >
          {reel.frames.map((frame, i) => {
            const isActive = i === activeIdx
            const isPrev = prevIdx !== null && i === prevIdx
            if (!isActive && !isPrev) return null

            const cycle = isActive ? Math.floor(step / len) : Math.floor((step - 1) / len)
            const isInitialMountFrame = cycle === 0 && i === 0
            return (
              <div
                key={`${frame.src}-${cycle}`}
                className={`cinema-layer absolute inset-0 ${
                  isActive
                    ? step > 0
                      ? 'z-10 cinema-reel-fade-in'
                      : 'z-10 opacity-100'
                    : 'z-0 opacity-100'
                }`}
              >
                <img
                  src={frame.src}
                  alt=""
                  loading="eager"
                  decoding="async"
                  style={{
                    objectPosition: frame.objectPosition || 'center center',
                    animationDuration: isInitialMountFrame ? `${firstMotionDurationMs}ms` : undefined,
                  }}
                  className={`cinema-layer h-full w-full object-cover ${REEL_MOTION_CLASS[frame.motion]}`}
                />
              </div>
            )
          })}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-zinc-950/90 via-zinc-950/35 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between gap-2">
          <span className="font-display text-2xl italic text-[#C5A072]">{reel.number}</span>
          <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-white/85">
            {reel.views} izlenme
          </span>
        </div>

        {/* Continuous GPU bronze motion progress line */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] overflow-hidden bg-white/15">
          <div
            key={`rbar-${step}`}
            style={{ animationDuration: `${currentStepDurationMs}ms` }}
            className="cinema-reel-bar-fill h-full w-full bg-[#C5A072]"
          />
        </div>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-2xl font-medium leading-tight text-white transition-colors group-hover:text-[#C5A072]">
            {reel.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-white/65">{reel.subtitle}</p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-3.5 text-[11px]">
          <button
            type="button"
            onClick={() => onOpenProduct?.(reel.productId)}
            className="whitespace-nowrap font-semibold tracking-[0.12em] uppercase text-white transition-colors hover:text-[#C5A072] cursor-pointer"
          >
            Ürünü İncele
          </button>
          <a
            href={reel.instagramReelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap font-medium tracking-[0.1em] uppercase text-white/65 transition-colors hover:text-white"
          >
            <span>Reels</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export function ReelsSection({ onOpenProduct }: ReelsSectionProps) {
  return (
    <section
      id="showroom"
      className="overflow-hidden border-y border-white/10 bg-zinc-950 py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-[1560px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#C5A072]">
              Showroom Filmleri · {SITE_INFO.instagramHandle}
            </p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[1.02] tracking-[-0.01em] sm:text-6xl">
              Mekânlardan <span className="italic text-[#C5A072]">hareketli kareler.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-[15px] leading-relaxed text-white/70 lg:text-right">
              Oturma gruplarından el işçiliği Chester’lara, yatak ve giyinme odasından atölye
              üretimine öne çıkan koleksiyon filmlerimiz.
            </p>
            <a
              href={SITE_INFO.instagramReelsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap border border-white/30 px-5 py-3 text-[11.5px] font-semibold tracking-[0.12em] uppercase text-white transition-colors hover:bg-white hover:text-zinc-950"
            >
              <span>Instagram · 81,2 B Takipçi</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CINEMA_REELS.map((reel, i) => (
            <ReelCinemaCard key={reel.id} reel={reel} index={i} onOpenProduct={onOpenProduct} />
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 border-t border-white/12 sm:grid-cols-3 lg:grid-cols-6">
          {PRODUCTION_FIELDS.map((field, i) => (
            <div
              key={field}
              className="border-b border-white/12 py-6 pr-4 lg:border-b-0 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="font-display text-lg italic text-[#C5A072]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="mt-2 font-display text-lg text-white">{field}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
