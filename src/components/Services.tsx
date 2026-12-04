import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Phone, X } from 'lucide-react'
import { CATEGORY_FILTERS, PRODUCTS, SITE_INFO, type Product } from '../data/siteData'

interface ServicesProps {
  openProductId?: string | null
  onProductClosed?: () => void
  onInquiry?: (topic: string) => void
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

function ProductCard({ product, onOpen, index }: { product: Product; onOpen: () => void; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: EASE }}
      className="group cursor-pointer"
      onClick={onOpen}
    >
      <div
        className="relative aspect-[4/3] overflow-hidden"
        style={{ backgroundColor: product.tint }}
      >
        <img
          src={product.render}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-0"
        />
        <img
          src={product.renderHover}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
        />
        <span className="absolute bottom-3 right-3 translate-y-1 bg-[#F4F0EA]/92 px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-zinc-900 opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          Detaylı İncele
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-zinc-500">
            <span className="font-display text-sm italic tracking-normal text-[#8C6740]">
              {product.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{product.collection}</span>
          </div>
          <h3 className="mt-1.5 font-display text-[1.75rem] font-medium leading-tight text-zinc-950 transition-colors group-hover:text-[#8C6740]">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-zinc-600">{product.tagline}</p>
        </div>
        <div className="shrink-0 text-right">
          <div className="font-sans text-[12px] font-semibold tracking-[0.12em] uppercase text-zinc-950">
            {product.price || 'Teklif Alın'}
          </div>
          <ArrowUpRight className="ml-auto mt-2 h-4 w-4 text-zinc-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#8C6740]" />
        </div>
      </div>
    </motion.article>
  )
}

export function Services({ openProductId, onProductClosed, onInquiry }: ServicesProps) {
  const [filter, setFilter] = useState<(typeof CATEGORY_FILTERS)[number]['id']>('tumu')
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState<Product | null>(null)
  const [swatchName, setSwatchName] = useState<string>('')
  const [imageIndex, setImageIndex] = useState(0)

  useEffect(() => {
    if (!openProductId) return
    const found = PRODUCTS.find((p) => p.id === openProductId)
    if (found) {
      setSelected(found)
      setSwatchName(found.swatches[0]?.name ?? '')
      setImageIndex(0)
    }
  }, [openProductId])

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    if (!selected) return () => { document.body.style.overflow = '' }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null)
        onProductClosed?.()
      } else if (e.key === 'ArrowRight' && selected.gallery.length > 1) {
        setImageIndex((prev) => (prev + 1) % selected.gallery.length)
      } else if (e.key === 'ArrowLeft' && selected.gallery.length > 1) {
        setImageIndex((prev) => (prev - 1 + selected.gallery.length) % selected.gallery.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected, onProductClosed])

  const filtered = PRODUCTS.filter((p) => filter === 'tumu' || p.category === filter)
  const visible = showAll || filter !== 'tumu' ? filtered : filtered.slice(0, 6)

  const open = (p: Product) => {
    setSelected(p)
    setSwatchName(p.swatches[0]?.name ?? '')
    setImageIndex(0)
  }
  const close = () => {
    setSelected(null)
    onProductClosed?.()
  }
  const inquire = (p: Product) => {
    const chosen = swatchName ? ` — ${swatchName}` : ''
    onInquiry?.(`${p.name}${chosen}${p.price ? ` (${p.price})` : ''}`)
    close()
    window.setTimeout(() => {
      document.getElementById('iletisim')?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
  }

  return (
    <section id="urunler" className="bg-[#FBF9F5] py-24 text-zinc-950 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#8C6740]">
              Koleksiyon
            </p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[1.02] tracking-[-0.01em] sm:text-6xl">
              Mekanınıza göre <span className="italic text-[#8C6740]">ölçülen</span> parçalar.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-zinc-600">
            Her parçayı stüdyo ve mekan kurgusuyla inceleyin; kumaş ve ahşap kartelasını seçip
            showroom’umuzdan özel ölçü teklifi alın.
          </p>
        </motion.div>

        {/* Filter row – single line, sliding underline */}
        <div className="mt-12 flex flex-nowrap items-center gap-1 overflow-x-auto border-b border-black/10">
          {CATEGORY_FILTERS.map((tab) => {
            const active = filter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`relative shrink-0 whitespace-nowrap px-4 py-3.5 text-[12.5px] font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                  active ? 'text-zinc-950' : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                {tab.label}
                {active && (
                  <motion.span
                    layoutId="product-filter-underline"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    className="absolute inset-x-3 -bottom-px h-0.5 bg-[#8C6740]"
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* 3 column grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onOpen={() => open(p)} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filter === 'tumu' && filtered.length > 6 && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="inline-flex items-center gap-2 border border-zinc-950/70 px-8 py-3.5 text-[12.5px] font-semibold tracking-[0.12em] uppercase text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white cursor-pointer"
            >
              {showAll ? 'Daha Az Göster' : `Tüm Koleksiyon (${filtered.length})`}
            </button>
          </div>
        )}
      </div>

      {/* Product detail dialog with editorial multi-angle render gallery */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
            onClick={close}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/75 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.4, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[94vh] w-full max-w-6xl grid-cols-1 overflow-y-auto bg-[#FBF9F5] lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Kapat"
                className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center bg-zinc-950 text-white transition-colors hover:bg-[#8C6740] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left: photorealistic gallery stage (uncropped studio & interior views) */}
              <div
                className="relative flex flex-col justify-between lg:col-span-7"
                style={{ backgroundColor: selected.tint }}
              >
                <div className="relative flex flex-1 items-center justify-center overflow-hidden">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={selected.gallery[imageIndex]?.src}
                        src={selected.gallery[imageIndex]?.src}
                        alt={`${selected.name} — ${selected.gallery[imageIndex]?.label}`}
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="h-full w-full object-cover"
                      />
                    </AnimatePresence>
                  </div>

                  {/* View switcher arrows */}
                  {selected.gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Önceki görsel"
                        onClick={() =>
                          setImageIndex(
                            (prev) => (prev - 1 + selected.gallery.length) % selected.gallery.length
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center bg-[#F4F0EA]/92 text-zinc-950 backdrop-blur-sm transition-colors hover:bg-zinc-950 hover:text-white cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Sonraki görsel"
                        onClick={() =>
                          setImageIndex((prev) => (prev + 1) % selected.gallery.length)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center bg-[#F4F0EA]/92 text-zinc-950 backdrop-blur-sm transition-colors hover:bg-zinc-950 hover:text-white cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Dedicated bottom view selector bar (never overlaps the furniture) */}
                <div className="flex items-center justify-between gap-3 border-t border-black/10 bg-[#F4F0EA]/85 px-4 py-3.5 backdrop-blur-sm sm:px-6">
                  <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-zinc-700">
                    {selected.gallery[imageIndex]?.label}
                  </span>

                  {selected.gallery.length > 1 && (
                    <div className="flex items-center gap-2">
                      {selected.gallery.map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setImageIndex(idx)}
                          aria-label={img.label}
                          className={`h-11 w-16 overflow-hidden border transition-all cursor-pointer ${
                            idx === imageIndex
                              ? 'border-zinc-950 ring-1 ring-zinc-950'
                              : 'border-black/15 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={img.src}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right: editorial specification sheet */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8C6740]">
                    {selected.number} · {selected.collection}
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-medium leading-[1.06] text-zinc-950 sm:text-4xl">
                    {selected.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="font-sans text-sm font-semibold tracking-[0.12em] uppercase text-zinc-950">
                      {selected.price || 'Fiyat için teklif alın'}
                    </span>
                    <span className="text-xs text-zinc-500">özel ölçü üretim</span>
                  </div>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-zinc-600">
                    {selected.description}
                  </p>

                  <div className="mt-5 border-t border-black/10 pt-5">
                    <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-zinc-500">
                      Renk &amp; Malzeme Kartelası
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {selected.swatches.map((s) => {
                        const active = swatchName === s.name
                        return (
                          <button
                            key={s.name}
                            type="button"
                            onClick={() => setSwatchName(s.name)}
                            className={`inline-flex items-center gap-2 border px-3 py-1.5 text-[12.5px] transition-colors cursor-pointer ${
                              active
                                ? 'border-zinc-950 bg-white font-semibold text-zinc-950'
                                : 'border-black/15 text-zinc-600 hover:border-zinc-600'
                            }`}
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-black/15"
                              style={{ backgroundColor: s.hex }}
                            />
                            <span>{s.name}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <dl className="mt-5 space-y-3 border-t border-black/10 pt-5 text-sm">
                    <div>
                      <dt className="text-[11px] font-semibold tracking-[0.18em] uppercase text-zinc-500">
                        Ölçü
                      </dt>
                      <dd className="mt-1 text-zinc-900">{selected.dimensions}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold tracking-[0.18em] uppercase text-zinc-500">
                        Malzeme
                      </dt>
                      <dd className="mt-1 text-zinc-900">{selected.materials}</dd>
                    </div>
                  </dl>

                  <ul className="mt-5 space-y-1.5 border-t border-black/10 pt-5">
                    {selected.specs.map((s) => (
                      <li key={s} className="flex items-start gap-2.5 text-[13.5px] text-zinc-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6740]" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => inquire(selected)}
                    className="flex-1 whitespace-nowrap bg-zinc-950 px-6 py-4 text-[12.5px] font-semibold tracking-[0.12em] uppercase text-white transition-colors hover:bg-[#8C6740] cursor-pointer"
                  >
                    Teklif &amp; Randevu Al
                  </button>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-zinc-950/70 px-6 py-4 text-[12.5px] font-semibold tracking-[0.12em] uppercase text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Ara</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
