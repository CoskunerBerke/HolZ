import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HERO_SHOWCASE, MARQUEE_ITEMS, SITE_INFO } from '../data/siteData'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface HeroProps {
  onOpenProduct: (productId: string) => void
}

export function Hero({ onOpenProduct }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const current = HERO_SHOWCASE[activeIndex]

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%'])

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SHOWCASE.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Holz Concept"
      className="relative overflow-hidden bg-[#F1ECE4]"
    >
      <div className="mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-0 px-4 pb-24 pt-28 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-28 lg:pt-24">
        {/* Left editorial copy */}
        <motion.div style={{ y: textY }} className="relative z-10 lg:col-span-5">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#8C6740]"
          >
            Ankara Siteler · {SITE_INFO.tagline}
          </motion.p>

          <h1 className="mt-6 font-display text-[3.3rem] font-medium leading-[0.95] tracking-[-0.01em] text-zinc-950 sm:text-7xl lg:text-[5.5rem]">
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
                className="block italic text-[#8C6740]"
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
            transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
            className="mt-7 max-w-md text-[15px] leading-relaxed text-zinc-600"
          >
            Masif ceviz, hakiki deri ve doğal taşı mekanınızın ölçüsüne göre üretiyoruz.
            Koltuktan yemek odasına, TV ünitesinden aydınlatmaya her parça kendi atölyemizden
            showroom’umuza gelir.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#urunler"
              className="inline-flex items-center gap-2 whitespace-nowrap bg-zinc-950 px-6 py-3.5 text-[12px] font-semibold tracking-[0.11em] uppercase text-white transition-colors hover:bg-[#8C6740]"
            >
              <span>Koleksiyonu Keşfet</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#iletisim"
              className="inline-flex items-center whitespace-nowrap border border-zinc-950/70 px-6 py-3.5 text-[12px] font-semibold tracking-[0.11em] uppercase text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white"
            >
              Showroom Randevusu
            </a>
          </motion.div>
        </motion.div>

        {/* Right: full-bleed architectural studio showcase inside arch frame */}
        <div
          className="relative mt-12 lg:col-span-7 lg:mt-0"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative mx-auto h-[500px] w-full max-w-[640px] sm:h-[600px] lg:h-[660px]">
            {/* Outer architectural arch border */}
            <div className="pointer-events-none absolute -inset-2.5 rounded-t-[999px] border border-black/10" />

            {/* Arched photograph stage */}
            <div className="relative h-full w-full overflow-hidden rounded-t-[999px] bg-[#E4DBCC]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: EASE }}
                  style={{ y: imageY }}
                  className="absolute inset-0 h-full w-full"
                >
                  <img
                    src={current.image}
                    alt={current.alt}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: current.objectPosition ?? 'center center' }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Soft bottom gradient for architectural card legibility */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />

              {/* Clean architectural product caption & showcase switcher */}
              <div className="absolute inset-x-4 bottom-4 bg-[#F4F0EA]/95 px-5 py-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:px-6">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#8C6740]">
                      {current.collection} · {current.number}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenProduct(current.productId)}
                      className="mt-1 text-left font-display text-2xl font-medium leading-none text-zinc-950 transition-colors hover:text-[#8C6740] cursor-pointer sm:text-[1.7rem]"
                    >
                      {current.name}
                    </button>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-sans text-lg font-semibold tracking-tight tabular-nums leading-none text-zinc-950">
                      {current.price}
                    </div>
                    <div className="mt-1.5 text-[11px] text-zinc-500">{current.materialNote}</div>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-black/10 pt-3">
                  <div className="flex items-center gap-2" role="tablist" aria-label="Öne çıkan koleksiyonlar">
                    {HERO_SHOWCASE.map((item, idx) => {
                      const active = idx === activeIndex
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => {
                            setActiveIndex(idx)
                            setPaused(true)
                          }}
                          className={`px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                            active
                              ? 'bg-zinc-950 text-white'
                              : 'text-zinc-500 hover:bg-black/5 hover:text-zinc-950'
                          }`}
                        >
                          {item.number}
                        </button>
                      )
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProduct(current.productId)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11.5px] font-semibold tracking-[0.12em] uppercase text-zinc-950 transition-colors hover:text-[#8C6740] cursor-pointer"
                  >
                    <span>Ürünü İncele</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Material marquee */}
      <div className="absolute inset-x-0 bottom-0 border-y border-black/10 bg-[#F4F0EA]/80 py-3.5 backdrop-blur-sm">
        <div className="animate-marquee-slow">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex shrink-0 items-center gap-8 pr-8 font-display text-xl italic text-zinc-700"
            >
              <span>{item}</span>
              <span className="text-[#B58E63]" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
