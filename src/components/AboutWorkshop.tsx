import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CORPORATE_PILLARS, MATERIAL_SWATCHES, SITE_INFO } from '../data/siteData'
import { HolzEmblem } from './BrandLogo'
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
    value: 100,
    decimals: 0,
    prefix: '%',
    suffix: '',
    label: 'Yerli Üretim',
    detail: 'Ankara Siteler atölye kalitesi',
  },
  {
    no: '02',
    value: 25,
    decimals: 0,
    prefix: '',
    suffix: '–35',
    label: 'İş Günü Teslim',
    detail: 'Siteler’den anahtar teslim kurulum',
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
      ref={ref}
      className="border-t border-black/10 bg-[#F4F0EA] py-16 text-zinc-950 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#B58E63]" aria-hidden="true" />
                <p className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#8C6740]">
                  Atölye &amp; Ustalık
                </p>
              </div>
              <HolzEmblem className="h-24 w-24 sm:h-32 sm:w-32" spinRing />
            </div>

            <BlurRevealText
              as="h2"
              text="Değişmeyecek tek şey, doğal ahşabın kendisidir."
              className="mt-5 font-display text-4xl font-medium leading-[1.06] tracking-[-0.01em] text-zinc-950 sm:text-5xl lg:text-6xl"
            />

            <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-600">
              Almancada “ahşap” anlamına gelen HOLZ, mesleğimizin özünü taşır. Ankara Siteler
              Karacakaya Caddesi’ndeki showroom’umuzda oturma gruplarından yemek ve yatak odalarına,
              özel giyinme odalarından duvar boyu TV sistemlerine kadar bir evin içindeki tüm
              mobilyaları kendi mimar ve üretim ekibimizle A’dan Z’ye imal ediyoruz.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600">
              İtalyan tasarım kültürünü kendi özgün bakış açımızla harmanladığımız Modern Luxury
              çizgimizde her zaman mühendislik ve ergonomi önce gelir. Çünkü mobilya yalnızca bir
              madde değil; dokunularak seçilen, doğru iletişim ve satış sonrası güvenle yıllarca
              yaşanan bir hizmettir.
            </p>

            {/* Real Material Swatches */}
            <div className="mt-10 grid max-w-xl grid-cols-2 gap-x-5 gap-y-6 border-t border-black/10 pt-8 sm:grid-cols-4">
              {MATERIAL_SWATCHES.map((m) => (
                <div key={m.name}>
                  <div
                    className="relative h-0 w-full pb-[100%] border border-black/10"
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

          {/* Right: 3D Perspective framed 2.5K authentic showroom exhibition print */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="mx-auto max-w-[560px]">
              <Perspective3DCard
                tone="light"
                maxTilt={8}
                glare
                className="border-black/15 bg-[#FBF9F5] p-4 sm:p-6"
              >
                <Perspective3DLayer translateZ={24}>
                  <div className="relative bg-[#100F0E] p-2.5 sm:p-3">
                    {/* Subtle architectural bronze corner marks */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1.5 top-1.5 h-3 w-3 border-l border-t border-[#C5A072]/70"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-1.5 top-1.5 h-3 w-3 border-r border-t border-[#C5A072]/70"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-[#C5A072]/70"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-[#C5A072]/70"
                    />

                    <div className="relative isolate h-0 w-full pb-[105%] overflow-hidden rounded-t-[999px] border border-white/10 bg-[#1A1816] [-webkit-mask-image:-webkit-radial-gradient(white,black)]">
                      <motion.img
                        style={{ y: imgY }}
                        src="/rooms/room-02-alt2.webp"
                        alt="HOLZ Ankara Siteler showroom masif ahşap yemek masası ve mimari kitaplık 2.5K gerçek çekimi"
                        loading="lazy"
                        decoding="async"
                        className="absolute -top-[4%] left-0 block h-[108%] w-full object-cover object-[50%_58%]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(16,15,14,0.28) 0%, rgba(16,15,14,0) 24%, rgba(16,15,14,0) 72%, rgba(16,15,14,0.42) 100%)',
                        }}
                      />
                    </div>
                  </div>
                </Perspective3DLayer>
                <Perspective3DLayer translateZ={36}>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-3.5 text-[11px]">
                    <span className="font-semibold tracking-[0.18em] uppercase text-[#8C6740]">
                      SİTELER SHOWROOM · ANKARA
                    </span>
                    <span className="text-zinc-600">{SITE_INFO.addressShort}</span>
                  </div>
                </Perspective3DLayer>
              </Perspective3DCard>
            </div>
          </motion.div>
        </div>

        {/* Kurucu Hikayesi · Osman Gazi Koyuncu & HOLZ'un Doğuşu */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-16 border border-black/15 bg-[#141312] p-6 text-[#F4F0EA] sm:mt-24 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Founder manifesto & signature */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:border-r lg:border-white/10 lg:pr-10">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-[#C5A072]" aria-hidden="true" />
                  <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#C5A072]">
                    Kurucu Hikayesi · HOLZ’un Doğuşu
                  </p>
                </div>

                <blockquote className="mt-6 font-display text-[1.75rem] font-medium leading-[1.2] tracking-[-0.01em] text-white sm:text-[2.15rem]">
                  “Tarz nereye giderse gitsin, hangi lüks materyal eklenirse eklensin; değişmeyecek
                  tek şey <span className="italic text-[#C5A072]">Holz</span> — doğal ahşabın,
                  masifin kendisidir.”
                </blockquote>

                <p className="mt-5 text-sm leading-relaxed text-stone-300">
                  İşin mutfağından vitrine uzanan bu yolculukta en büyük önceliğimiz ergonomiyi
                  keyfi heveslerin önüne koymak; müşterilerimizin hayallerini bozmadan en doğru,
                  sağlam ve yaşanabilir noktada buluşturmaktır.
                </p>
              </div>

              <div className="border-t border-white/10 pt-5">
                <div className="font-display text-2xl font-medium text-white">
                  Osman Gazi Koyuncu
                </div>
                <div className="mt-1 text-[11px] font-medium tracking-[0.18em] uppercase text-[#C5A072]">
                  Kurucu · Orman Endüstri Mühendisi
                </div>
              </div>
            </div>

            {/* Right: 4-Stage Authentic Journey Timeline */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-7">
              <div className="border-t border-white/12 pt-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-xl italic text-[#C5A072]">01</span>
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-white">
                    Almanya Yılları
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-stone-300">
                  1982 doğumlu Osman Gazi Koyuncu, liseden sonra sırtına çantasını alıp üniversite
                  eğitimi için Almanya’ya gitti. Üç yıllık mücadelesinin ardından Türkiye’ye
                  döndüğünde, markaya adını veren Almanca <em className="text-white">Holz</em>{' '}
                  (ahşap) kelimesi bu yolculuğun kalıcı imzası oldu.
                </p>
              </div>

              <div className="border-t border-white/12 pt-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-xl italic text-[#C5A072]">02</span>
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-white">
                    Mühendislik Temeli
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-stone-300">
                  İstanbul Üniversitesi Orman Endüstri Mühendisliği’nden mezun olarak mobilya
                  üretiminin bilimsel ve teknik temelini sağlam tuttu; ergonomiyi her tasarımın
                  değişmez başlangıç noktası haline getirdi.
                </p>
              </div>

              <div className="border-t border-white/12 pt-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-xl italic text-[#C5A072]">03</span>
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-white">
                    10 Yıl İşin Mutfağında
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-stone-300">
                  Sektörün öncü mobilya firmalarında yaklaşık 10 yıl Üretim Müdürlüğü yaparak ham
                  maddeden döşemeye, atölye disiplininden kalite sürekliliğine kadar tüm süreçleri
                  bizzat sahada yönetti.
                </p>
              </div>

              <div className="border-t border-white/12 pt-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-xl italic text-[#C5A072]">04</span>
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-white">
                    Ankara Siteler’de HOLZ
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-stone-300">
                  Biriktirdiği tecrübe ve birlikte yürüdüğü usta-mimar kadrosuyla sektörün kalbi
                  Ankara Siteler’de HOLZ’u kurdu. Bugün özel konutlardan giyinme odalarına, otel ve
                  mimari projelere uzanan köklü bir üretim ve güven markası olarak yoluna devam
                  ediyor.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Architectural NumberTicker Metrics Strip */}
        <div className="mt-14 grid grid-cols-2 border border-black/10 bg-[#FBF9F5] sm:mt-20 lg:grid-cols-4">
          {WORKSHOP_METRICS.map((metric, idx) => (
            <div
              key={metric.no}
              className={`p-5 sm:p-8 ${
                idx % 2 === 0 ? 'border-r border-black/10' : ''
              } ${idx < 2 ? 'border-b border-black/10 lg:border-b-0' : ''} ${
                idx === 1 ? 'lg:border-r lg:border-black/10' : ''
              }`}
            >
              <div className="whitespace-nowrap font-display text-[1.9rem] font-medium leading-none text-zinc-950 min-[375px]:text-[2.2rem] sm:text-5xl">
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
