import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CORPORATE_PILLARS, SITE_INFO } from '../data/siteData'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function AboutWorkshop() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <section
      id="hakkimizda"
      ref={sectionRef}
      className="bg-[#FAF9F6] py-24 sm:py-28 lg:py-32 text-zinc-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two-Column Editorial Corporate Introduction */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Copy Column with Masked Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-6 lg:pr-6"
          >
            <p className="font-display text-xs font-semibold tracking-[0.24em] uppercase text-[#8C6740]">
              Ankara Siteler · Kurumsal Tanıtım
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.7rem] lg:leading-[1.12]">
              Doğal ahşabın sıcaklığını{' '}
              <span className="font-editorial font-medium italic text-[#8C6740]">
                mimari disiplinle
              </span>{' '}
              buluşturuyoruz.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-zinc-600">
              Holz Concept olarak Ankara Siteler Karacakaya Caddesi’ndeki showroom’umuzda; yalnızca
              hazır mobilya sergilemiyor, her yaşam alanının ölçüsüne, ışığına ve mimari karakterine
              uygun bütüncül iç mekan çözümleri üretiyoruz.
            </p>

            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              Masif ceviz bazalı oturma gruplarından heykelsi yemek masalarına, duvar boyu TV
              sistemlerinden doğal traverten sehpa ve pirinç aydınlatmalara kadar tüm koleksiyonumuz;
              imalattan doğrudan kontrol edilen malzeme ve işçilik standartlarıyla hazırlanır.
            </p>

            {/* Real Catalog Detail Strip */}
            <div className="mt-9 flex flex-col gap-5 border-t border-stone-200 pt-7 sm:flex-row sm:items-center">
              <div className="h-24 w-36 shrink-0 overflow-hidden border border-stone-200 bg-stone-100">
                <img
                  src="/images/sehpa-katalog.jpg"
                  alt="Holz Concept kurumsal kataloğu ve doğal traverten sehpa detayı"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div>
                <div className="font-display text-xs font-semibold tracking-[0.18em] uppercase text-zinc-900">
                  İmalattan Doğrudan Showroom’a
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                  Kumaş, hakiki deri, masif ahşap cila tonu ve özel ölçülendirme seçeneklerini
                  mimar ekibimizle birlikte showroom’umuzda birebir inceleyebilirsiniz.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Real Showroom Photography with Curtain Reveal + Parallax */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(10% 0 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="relative border border-stone-200 bg-white p-2.5 sm:p-3">
              <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                <motion.img
                  style={{ y: imageY, scale: 1.09 }}
                  src="/images/hero-salon-clean.jpg"
                  alt="Holz Concept Ankara Siteler showroom ana oturma grubu ve aydınlatma alanı"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-zinc-500">
                <span className="font-medium text-zinc-800">Holz Concept Showroom</span>
                <span>{SITE_INFO.addressShort}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 01 - 04 Staggered Architectural Pillar Row */}
        <div className="mt-20 grid grid-cols-1 border-t border-stone-200 sm:grid-cols-2 lg:grid-cols-4">
          {CORPORATE_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
              className="border-b border-stone-200 py-8 sm:px-6 sm:first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#8C6740]">
                {pillar.number}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-zinc-950">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
