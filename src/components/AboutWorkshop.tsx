import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CORPORATE_PILLARS, MATERIAL_SWATCHES, SITE_INFO } from '../data/siteData'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function AboutWorkshop() {
  const ref = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  return (
    <section
      id="hakkimizda"
      ref={ref}
      className="bg-[#F4F0EA] py-24 text-zinc-950 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="lg:col-span-6"
          >
            <p className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#8C6740]">
              Hakkımızda
            </p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[1.02] tracking-[-0.01em] sm:text-6xl">
              Doğal ahşabın sıcaklığı,{' '}
              <span className="italic text-[#8C6740]">mimari bir disiplinle.</span>
            </h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-600">
              Holz Concept, Ankara Siteler Karacakaya Caddesi’ndeki showroom’unda hazır mobilya
              sergilemekle yetinmez. Her yaşam alanının ölçüsüne, ışığına ve karakterine uygun
              bütüncül çözümler tasarlar ve kendi atölyesinde üretir.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600">
              Masif ceviz bazalı koltuklardan heykelsi yemek masalarına, duvar boyu TV
              sistemlerinden pirinç aydınlatmalara kadar tüm koleksiyon imalattan doğrudan
              kontrol edilen malzeme ve işçilik standartlarıyla hazırlanır.
            </p>

            <div className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-6 border-t border-black/10 pt-8 sm:grid-cols-4">
              {MATERIAL_SWATCHES.map((m) => (
                <div key={m.name}>
                  <div
                    className="aspect-square w-full border border-black/10"
                    style={{
                      backgroundImage: `url(${m.texture})`,
                      backgroundSize: '220%',
                      backgroundPosition: 'center',
                    }}
                    role="img"
                    aria-label={m.name}
                  />
                  <div className="mt-2.5 text-[12.5px] font-semibold text-zinc-900">{m.name}</div>
                  <div className="text-[11.5px] leading-snug text-zinc-500">{m.note}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: full-bleed photorealistic architectural craftsmanship vignette */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="mx-auto max-w-[540px]">
              <div className="relative aspect-[3/3.75] w-full overflow-hidden rounded-t-[999px] bg-[#E5DDD0]">
                <motion.img
                  style={{ y: imgY }}
                  src="/renders/about-atelier.webp"
                  alt="Masif Amerikan ceviz konsol, doğal traverten kase ve krem bukle berjer atölye detayı"
                  loading="lazy"
                  className="h-[108%] w-full -translate-y-[4%] object-cover object-center"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/10 pt-3.5 text-[12px] text-zinc-600">
                <span className="font-medium text-zinc-900">Holz Concept · Özel Ölçü Üretim</span>
                <span>{SITE_INFO.addressShort}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 01 – 04 */}
        <div className="mt-24 grid grid-cols-1 border-t border-black/10 sm:grid-cols-2 lg:grid-cols-4">
          {CORPORATE_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
              className="border-b border-black/10 py-9 sm:px-6 sm:first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="font-display text-3xl italic text-[#B58E63]">{pillar.number}</span>
              <h3 className="mt-4 font-display text-[1.7rem] font-medium leading-none text-zinc-950">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
