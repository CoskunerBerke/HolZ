import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CORPORATE_PILLARS, MATERIAL_SWATCHES, SITE_INFO } from '../data/siteData'
import {
  BlurRevealText,
  NumberTicker,
  Perspective3DCard,
  Perspective3DLayer,
  SpotlightCard,
} from './effects'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const WORKSHOP_METRICS = [
  {
    no: '01',
    value: 7,
    decimals: 0,
    prefix: '0',
    suffix: '',
    label: 'Konsept Demo Odası',
    detail: 'Showroom işçilik örnekleri',
  },
  {
    no: '02',
    value: 100,
    decimals: 0,
    prefix: '%',
    suffix: '',
    label: 'Özel Ölçü Üretim',
    detail: 'Sabit kalıp yerine mekâna özel',
  },
  {
    no: '03',
    value: 4.8,
    decimals: 1,
    prefix: '',
    suffix: ' / 5',
    label: 'Google Puanı',
    detail: 'Doğrulanmış müşteri memnuniyeti',
  },
  {
    no: '04',
    value: SITE_INFO.googleReviewCount,
    decimals: 0,
    prefix: '',
    suffix: '+',
    label: 'Gerçek Yorum',
    detail: 'Ankara Siteler showroom',
  },
] as const

export function AboutWorkshop() {
  const ref = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  return (
    <section
      id="hakkimizda"
      ref={ref}
      className="border-t border-black/10 bg-[#F4F0EA] py-24 text-zinc-950 sm:py-32"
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
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B58E63]" aria-hidden="true" />
              <p className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#8C6740]">
                Atölye &amp; Ustalık
              </p>
            </div>

            <BlurRevealText
              as="h2"
              text="Doğal ahşabın sıcaklığı, mimari bir disiplinle."
              className="mt-5 font-display text-4xl font-medium leading-[1.06] tracking-[-0.01em] text-zinc-950 sm:text-5xl lg:text-6xl"
            />

            <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-600">
              Holz Concept, Ankara Siteler Karacakaya Caddesi’ndeki showroom’unda sabit bir katalog
              satmakla yetinmez. Sergilediğimiz 7 konsept oda, ustalık kalitemizin canlı birer
              örneğidir; her yaşam alanının ölçüsüne, ışığına ve karakterine uygun parçaları kendi
              atölyemizde sıfırdan üretiriz.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600">
              Masif ceviz bazalı koltuklardan heykelsi yemek masalarına, Pinterest’ten getirdiğiniz
              özel tasarım fikirlerinden duvar boyu TV sistemlerine kadar tüm üretim imalattan
              doğrudan kontrol edilen malzeme standartlarıyla yürütülür.
            </p>

            {/* Real Material Swatches */}
            <div className="mt-10 grid max-w-xl grid-cols-2 gap-x-5 gap-y-6 border-t border-black/10 pt-8 sm:grid-cols-4">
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

          {/* Right: 3D Perspective photorealistic architectural craftsmanship vignette */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="mx-auto max-w-[540px]">
              <Perspective3DCard
                tone="light"
                maxTilt={8}
                glare
                cursorLabel="İNCELE"
                className="bg-[#FBF9F5] p-3.5 sm:p-5"
              >
                <Perspective3DLayer translateZ={24}>
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-t-[999px] border border-black/10 bg-[#E5DDD0]">
                    <motion.img
                      style={{ y: imgY }}
                      src="/rooms/room-02-alt2.webp"
                      alt="Holz Concept Ankara Siteler showroom masif ahşap yemek masası ve mimari kitaplık gerçek çekimi"
                      loading="lazy"
                      className="h-[108%] w-full -translate-y-[4%] object-cover object-center"
                    />
                  </div>
                </Perspective3DLayer>
                <Perspective3DLayer translateZ={36}>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/10 pt-3.5 text-[12px] text-zinc-600">
                    <span className="font-medium text-zinc-900">Holz Concept · Gerçek Showroom Çekimi</span>
                    <span>{SITE_INFO.addressShort}</span>
                  </div>
                </Perspective3DLayer>
              </Perspective3DCard>
            </div>
          </motion.div>
        </div>

        {/* Architectural NumberTicker Metrics Strip */}
        <div className="mt-20 grid grid-cols-2 border border-black/10 bg-[#FBF9F5] lg:grid-cols-4">
          {WORKSHOP_METRICS.map((metric, idx) => (
            <div
              key={metric.no}
              className={`p-6 sm:p-8 ${
                idx % 2 === 0 ? 'border-r border-black/10' : ''
              } ${idx < 2 ? 'border-b border-black/10 lg:border-b-0' : ''} ${
                idx === 1 ? 'lg:border-r lg:border-black/10' : ''
              }`}
            >
              <div className="font-display text-4xl font-medium leading-none text-zinc-950 sm:text-5xl">
                <NumberTicker
                  value={metric.value}
                  decimals={metric.decimals}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </div>
              <div className="mt-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#8C6740]">
                {metric.label}
              </div>
              <div className="mt-1 text-xs text-zinc-500">{metric.detail}</div>
            </div>
          ))}
        </div>

        {/* 01 – 04 Craftsmanship Pillars with SpotlightCard */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORPORATE_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
              className="h-full"
            >
              <SpotlightCard tone="light" className="h-full p-7 sm:p-8">
                <div className="flex h-full flex-col justify-between gap-5">
                  <div>
                    <span className="font-display text-3xl italic text-[#B58E63]">
                      {pillar.number}
                    </span>
                    <h3 className="mt-4 font-display text-[1.7rem] font-medium leading-none text-zinc-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-3.5 text-sm leading-relaxed text-zinc-600">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="h-[1px] w-10 bg-[#B58E63]/50" aria-hidden="true" />
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
