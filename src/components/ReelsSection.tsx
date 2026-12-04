import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { CINEMA_REELS, PRODUCTION_FIELDS, type CinemaReelItem } from '../data/products'
import { SITE_INFO } from '../data/siteData'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface ReelsSectionProps {
  onOpenProduct?: (productId: string) => void
}

function ReelVideoCard({
  reel,
  index,
  onOpenProduct,
}: {
  reel: CinemaReelItem
  index: number
  onOpenProduct?: (productId: string) => void
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.defaultMuted = true
    v.setAttribute('playsinline', '')
    v.setAttribute('webkit-playsinline', 'true')

    const tryPlay = () => {
      if (document.visibilityState !== 'hidden' && v.paused) {
        v.muted = true
        void v.play().catch(() => {})
      }
    }

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              if (entries[0]?.isIntersecting) tryPlay()
            },
            { threshold: 0.15 }
          )
        : null

    observer?.observe(v)
    tryPlay()

    return () => {
      observer?.disconnect()
    }
  }, [])

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
      className="group flex flex-col border border-white/12 bg-zinc-900/60"
    >
      <button
        type="button"
        onClick={() => onOpenProduct?.(reel.productId)}
        className="relative aspect-[9/16] w-full overflow-hidden bg-zinc-900 text-left cursor-pointer"
        aria-label={`${reel.title} koleksiyonunu incele`}
      >
        <video
          ref={videoRef}
          className="pointer-events-none select-none h-full w-full object-cover"
          src={reel.videoSrc}
          poster={reel.posterSrc}
          autoPlay
          loop
          muted
          playsInline
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          preload="metadata"
          onTimeUpdate={(e) => {
            const v = e.currentTarget
            if (v.duration && Number.isFinite(v.duration)) {
              setProgress(((v.currentTime % v.duration) / v.duration) * 100)
            }
          }}
          onPause={(e) => {
            const v = e.currentTarget
            if (document.visibilityState !== 'hidden') {
              v.muted = true
              void v.play().catch(() => {})
            }
          }}
          onContextMenu={(e) => e.preventDefault()}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950/90 via-zinc-950/35 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
          <span className="font-display text-2xl italic text-[#C5A072]">{reel.number}</span>
          <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-white/80">
            {reel.views} izlenme
          </span>
        </div>
        {/* Subtle live motion bar showing continuous playback */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/15">
          <div
            className="h-full bg-[#C5A072] transition-[width] duration-300 ease-linear"
            style={{ width: `${Math.max(4, progress)}%` }}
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
            <ReelVideoCard key={reel.id} reel={reel} index={i} onOpenProduct={onOpenProduct} />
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
