import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { GALLERY_ITEMS } from '../data/siteData'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function WorkshopGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [showAllArchive, setShowAllArchive] = useState(false)

  const featuredItems = GALLERY_ITEMS.filter((item) => item.featured)
  const archiveItems = GALLERY_ITEMS.filter((item) => !item.featured)

  const openLightboxById = (id: string) => {
    const idx = GALLERY_ITEMS.findIndex((item) => item.id === id)
    if (idx !== -1) setLightboxIndex(idx)
  }

  const goPrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    )
  }

  const goNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    )
  }

  return (
    <section
      id="galeri"
      className="bg-[#FAF9F6] py-24 sm:py-28 lg:py-32 text-zinc-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col gap-6 border-b border-stone-200 pb-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold tracking-[0.24em] uppercase text-[#8C6740]">
              Showroom Galerisi
            </p>
            <h2 className="mt-3.5 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Karacakaya Caddesi showroom’umuzdan yüksek çözünürlüklü kareler.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAllArchive((prev) => !prev)}
            className="inline-flex items-center gap-2 border border-zinc-950 bg-zinc-950 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-zinc-800 whitespace-nowrap cursor-pointer self-start lg:self-auto"
          >
            <span>
              {showAllArchive
                ? 'Sadece Vitrin (4 Kare)'
                : `Tüm Arşivi Aç (${GALLERY_ITEMS.length} Kare)`}
            </span>
          </button>
        </motion.div>

        {/* Strict 2x2 Featured Showroom Grid (aspect-[16/10]) with Curtain Reveals */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
              onClick={() => openLightboxById(item.id)}
              className="group relative overflow-hidden border border-stone-200 bg-white cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-zinc-950/0 transition-colors duration-300 group-hover:bg-zinc-950/20" />
                <div className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center bg-zinc-950/75 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
              </div>

              <figcaption className="flex items-start justify-between gap-4 px-5 py-4">
                <div>
                  <div className="font-display text-sm font-bold text-zinc-950">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-600">{item.subtitle}</div>
                </div>
                <span className="shrink-0 font-display text-xs font-semibold tracking-[0.18em] text-[#8C6740]">
                  {item.number}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Expanded Full Archive (All 14 Landscape & Portrait Real Showroom Photos) */}
        <AnimatePresence>
          {showAllArchive && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {archiveItems.map((item) => (
                <figure
                  key={item.id}
                  onClick={() => openLightboxById(item.id)}
                  className="group relative overflow-hidden border border-stone-200 bg-white cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-zinc-950">
                    {item.portrait ? (
                      <>
                        <img
                          src={item.image}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-xl"
                        />
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="relative z-10 mx-auto h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </>
                    ) : (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    )}
                    <div className="absolute right-3 top-3 z-20 inline-flex h-8 w-8 items-center justify-center bg-zinc-950/75 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  <figcaption className="flex items-start justify-between gap-3 px-4 py-3.5">
                    <div>
                      <div className="font-display text-sm font-bold text-zinc-950">
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-xs text-zinc-600">{item.subtitle}</div>
                    </div>
                    <span className="shrink-0 font-display text-xs font-semibold tracking-[0.16em] text-[#8C6740]">
                      {item.number}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Full-Screen Photo Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Showroom Fotoğraf Galerisi"
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/95 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Kapat"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                goPrev()
              }}
              aria-label="Önceki fotoğraf"
              className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-zinc-950/60 text-white hover:bg-white/15 sm:left-6 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl"
            >
              <div className="overflow-hidden border border-white/15 bg-zinc-900">
                <img
                  src={GALLERY_ITEMS[lightboxIndex].image}
                  alt={GALLERY_ITEMS[lightboxIndex].title}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-white">
                <div>
                  <div className="font-display text-base font-semibold">
                    {GALLERY_ITEMS[lightboxIndex].title}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-400">
                    {GALLERY_ITEMS[lightboxIndex].subtitle}
                  </div>
                </div>
                <div className="font-display text-xs tracking-[0.2em] text-[#C5A072]">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(GALLERY_ITEMS.length).padStart(2, '0')}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                goNext()
              }}
              aria-label="Sonraki fotoğraf"
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-zinc-950/60 text-white hover:bg-white/15 sm:right-6 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
