import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HERO_SWATCHES, MARQUEE_ITEMS, PRODUCTS, SITE_INFO } from '../data/siteData'
import { HeroSofa3D } from '../three/HeroSofa3D'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface HeroProps {
  onOpenProduct: (productId: string) => void
}

export function Hero({ onOpenProduct }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [swatch, setSwatch] = useState(HERO_SWATCHES[0])
  const [ready, setReady] = useState(false)
  const siena = PRODUCTS[0]

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const scrollYaw = useTransform(scrollYProgress, [0, 1], [0, 1.1])

  const archY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Holz Concept"
      className="relative overflow-hidden bg-[#F1ECE4]"
    >
      <div className="mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-0 px-4 pb-24 pt-28 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pb-28 lg:pt-24">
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

          <h1 className="mt-6 font-display text-[3.3rem] font-medium leading-[0.95] tracking-[-0.01em] text-zinc-950 sm:text-7xl lg:text-[5.6rem]">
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

        {/* Right: live 3D sofa on an arch */}
        <div className="relative mt-12 h-[460px] sm:h-[560px] lg:col-span-7 lg:mt-0 lg:h-[680px]">
          <motion.div
            style={{ y: archY }}
            className="absolute inset-x-[8%] bottom-0 top-[4%] rounded-t-[999px] bg-[#E4DBCC] sm:inset-x-[12%]"
          >
            <div className="absolute inset-3 rounded-t-[999px] border border-white/60" />
          </motion.div>

          {/* Instant static render until the live scene is ready */}
          <img
            src={siena.render}
            alt="Siena üçlü koltuk"
            className={`absolute inset-0 h-full w-full object-contain object-bottom transition-opacity duration-700 ${
              ready ? 'opacity-0' : 'opacity-100'
            }`}
          />

          <div
            className={`absolute inset-0 transition-opacity duration-700 ${
              ready ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <HeroSofa3D
              color={swatch.hex}
              scrollYaw={scrollYaw}
              onReady={() => setReady(true)}
            />
          </div>

          {/* Product caption + live fabric swatches */}
          <div className="absolute bottom-2 left-1/2 w-[min(92%,440px)] -translate-x-1/2 bg-[#F4F0EA]/92 px-5 py-4 backdrop-blur-sm">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-[10.5px] font-medium tracking-[0.2em] uppercase text-zinc-500">
                  {siena.collection} · 01
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProduct(siena.id)}
                  className="mt-1 text-left font-display text-2xl font-medium leading-none text-zinc-950 transition-colors hover:text-[#8C6740] cursor-pointer"
                >
                  {siena.name}
                </button>
              </div>
              <div className="text-right">
                <div className="font-sans text-lg font-semibold tracking-tight tabular-nums leading-none text-zinc-950">
                  {siena.price}
                </div>
                <div className="mt-1.5 text-[10.5px] text-zinc-500">{swatch.name}</div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-black/10 pt-3">
              <div className="flex items-center gap-2" role="group" aria-label="Kumaş seçimi">
                {HERO_SWATCHES.map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => setSwatch(s)}
                    aria-label={s.name}
                    aria-pressed={swatch.name === s.name}
                    className={`h-6 w-6 rounded-full border transition-all cursor-pointer ${
                      swatch.name === s.name
                        ? 'border-zinc-950 ring-2 ring-zinc-950/20 ring-offset-1 ring-offset-[#F4F0EA]'
                        : 'border-black/20 hover:border-zinc-950/60'
                    }`}
                    style={{ backgroundColor: s.hex === '#FFFFFF' ? '#EFE8DA' : s.hex }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenProduct(siena.id)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11.5px] font-semibold tracking-[0.1em] uppercase text-zinc-950 transition-colors hover:text-[#8C6740] cursor-pointer"
              >
                <span>3D İncele</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Material marquee */}
      <div className="absolute inset-x-0 bottom-0 border-y border-black/10 bg-[#F4F0EA]/70 py-3.5 backdrop-blur-sm">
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
