import { CORPORATE_PILLARS, SITE_INFO } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function AboutWorkshop() {
  const { ref, visible } = useScrollReveal<HTMLElement>()

  return (
    <section
      id="hakkimizda"
      ref={ref}
      className="bg-[#FAF9F6] py-24 sm:py-28 lg:py-32 text-zinc-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two-Column Editorial Corporate Introduction */}
        <div
          className={`grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center reveal-fade ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* Left Copy Column */}
          <div className="lg:col-span-6 lg:pr-6">
            <p className="font-display text-xs font-semibold tracking-[0.24em] uppercase text-[#8C6740]">
              Ankara Siteler · Kurumsal Tanıtım
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Doğal ahşabın sıcaklığını mimari disiplinle buluşturuyoruz.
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
                  className="h-full w-full object-cover object-center"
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
          </div>

          {/* Right Real Showroom Photography */}
          <div className="lg:col-span-6">
            <div className="relative border border-stone-200 bg-white p-2.5 sm:p-3">
              <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                <img
                  src="/images/salon-genel.jpg"
                  alt="Holz Concept Ankara Siteler showroom ana oturma grubu ve aydınlatma alanı"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-zinc-500">
                <span className="font-medium text-zinc-800">
                  Holz Concept Showroom
                </span>
                <span>{SITE_INFO.addressShort}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 01 - 04 Clean Architectural Pillar Row (Matching Real Catalog: Mimarlık · Üretim · Proje · Tasarım) */}
        <div className="mt-20 grid grid-cols-1 border-t border-stone-200 sm:grid-cols-2 lg:grid-cols-4">
          {CORPORATE_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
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
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
