import { useState } from 'react'
import { ArrowUpRight, Check, X } from 'lucide-react'
import { COLLECTIONS, type CollectionItem } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'

interface ServicesProps {
  onSelectCollectionForInquiry?: (collectionTitle: string) => void
}

export function Services({ onSelectCollectionForInquiry }: ServicesProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>()
  const [selected, setSelected] = useState<CollectionItem | null>(null)
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)

  const openModal = (item: CollectionItem) => {
    setSelected(item)
    setActivePhotoIndex(0)
  }

  const handleInquiryClick = (title: string) => {
    setSelected(null)
    if (onSelectCollectionForInquiry) {
      onSelectCollectionForInquiry(title)
    }
    const contactEl = document.getElementById('iletisim')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const activeAngle = selected ? selected.angles[activePhotoIndex] ?? selected.angles[0] : null

  return (
    <section
      id="urunler"
      ref={ref}
      className="border-t border-stone-200 bg-white py-24 sm:py-28 lg:py-32 text-zinc-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Heading */}
        <div
          className={`flex flex-col gap-6 border-b border-stone-200 pb-10 lg:flex-row lg:items-end lg:justify-between reveal-fade ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold tracking-[0.24em] uppercase text-[#8C6740]">
              Ürünler &amp; Koleksiyonlar
            </p>
            <h2 className="mt-3.5 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Mekana özel ölçülendirilen zamansız mobilya koleksiyonları.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Tüm ürünlerimiz Ankara Siteler’deki showroom’umuzda gerçek malzeme örnekleriyle
            incelenebilir; ölçü, ahşap cila tonu ve kumaş tercihinize göre özel üretilebilir.
          </p>
        </div>

        {/* 01-06 Architectural 3-Column Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {COLLECTIONS.map((item) => (
            <article
              key={item.id}
              onClick={() => openModal(item)}
              className="group flex flex-col border border-stone-200 bg-[#FAF9F6] transition-colors duration-300 hover:border-zinc-900 cursor-pointer"
            >
              {/* Real Product Photography */}
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute left-0 top-0 bg-zinc-950/85 px-3 py-1.5 font-display text-xs font-semibold tracking-[0.2em] text-[#C5A072]">
                  {item.number}
                </div>
              </div>

              {/* Clean Editorial Content */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-zinc-950">
                      {item.title}
                    </h3>
                    <div className="mt-1 font-display text-xs font-semibold text-[#8C6740]">
                      {item.priceRange}
                    </div>
                  </div>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-950" />
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600">
                  {item.shortDescription}
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-200 pt-4 text-xs text-zinc-500">
                  <span className="truncate">{item.materialLine}</span>
                  <span className="shrink-0 font-medium text-zinc-900 underline-offset-4 group-hover:underline">
                    {item.angles.length} Açı İncele
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Architectural Collection Detail Modal (Smart Portrait + Landscape Framing) */}
      {selected && activeAngle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto border border-stone-200 bg-white lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Kapat"
              className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center bg-zinc-950/85 text-white transition-colors hover:bg-zinc-800 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Photo Switcher Column */}
            <div className="flex flex-col bg-zinc-950 lg:col-span-7">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                {activeAngle.portrait ? (
                  <>
                    <img
                      src={activeAngle.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-xl"
                    />
                    <img
                      src={activeAngle.image}
                      alt={`${selected.title} — ${activeAngle.label}`}
                      className="relative z-10 mx-auto h-full w-auto max-w-full object-contain"
                    />
                  </>
                ) : (
                  <img
                    src={activeAngle.image}
                    alt={`${selected.title} — ${activeAngle.label}`}
                    className="h-full w-full object-cover object-center"
                  />
                )}
                <div className="absolute bottom-3 left-3 z-20 bg-zinc-950/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  {activeAngle.label}
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto border-t border-stone-200 bg-white p-2.5">
                {selected.angles.map((angle, idx) => (
                  <button
                    key={angle.image}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                      activePhotoIndex === idx
                        ? 'border-zinc-950 opacity-100 ring-1 ring-zinc-950'
                        : 'border-stone-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={angle.image}
                      alt={angle.label}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Specification Column */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="font-display text-xs font-semibold tracking-[0.22em] text-[#8C6740]">
                  KOLEKSİYON {selected.number}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950">
                  {selected.title}
                </h3>
                <div className="mt-1.5 font-display text-sm font-bold text-[#8C6740]">
                  {selected.priceRange}
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-zinc-600">
                  {selected.detailDescription}
                </p>

                <div className="mt-6 border-t border-stone-200 pt-5">
                  <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-zinc-500">
                    Öne Çıkan Özellikler
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {selected.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2.5 text-sm text-zinc-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6740]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 border-t border-stone-200 pt-5">
                <button
                  type="button"
                  onClick={() => handleInquiryClick(selected.title)}
                  className="w-full bg-zinc-950 px-5 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-colors hover:bg-zinc-800 cursor-pointer"
                >
                  Bu Koleksiyon İçin Teklif &amp; Randevu Al
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
