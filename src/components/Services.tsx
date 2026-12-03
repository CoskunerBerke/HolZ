import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Phone, X } from 'lucide-react'
import { CATEGORY_FILTERS, PRODUCTS, SITE_INFO, type Product } from '../data/siteData'
import { ProductViewer3D } from '../three/ProductViewer3D'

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
        className="relative aspect-[4/3.3] overflow-hidden"
        style={{ backgroundColor: product.tint }}
      >
        <img
          src={product.render}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-5 transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-0"
        />
        <img
          src={product.renderHover}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-5 opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
        />
        <span className="absolute left-4 top-3 font-display text-2xl italic text-[#8C6740]">
          {product.number}
        </span>
        <span className="absolute bottom-3 right-4 translate-y-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-zinc-800 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          3D İncele
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <div className="text-[11px] font-medium tracking-[0.2em] uppercase text-zinc-500">
            {product.collection}
          </div>
          <h3 className="mt-1.5 font-display text-[1.75rem] font-medium leading-tight text-zinc-950">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-zinc-600">{product.tagline}</p>
        </div>
        <div className="shrink-0 text-right">
          <div className="font-sans text-[15px] font-semibold tracking-tight tabular-nums text-zinc-950">
            {product.price}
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
  const [color, setColor] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (!openProductId) return
    const found = PRODUCTS.find((p) => p.id === openProductId)
    if (found) {
      setSelected(found)
      setColor(found.swatches[0]?.hex)
    }
  }, [openProductId])

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    if (!selected) return () => { document.body.style.overflow = '' }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null)
        onProductClosed?.()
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
    setColor(p.swatches[0]?.hex)
  }
  const close = () => {
    setSelected(null)
    onProductClosed?.()
  }
  const inquire = (p: Product) => {
    onInquiry?.(`${p.name} (${p.price})`)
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
            Her ürün 3D modelinden incelenebilir; kumaş ve renk seçimini canlı deneyebilir,
            ölçü ve fiyat için showroom’umuzdan teklif alabilirsiniz.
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

      {/* Product detail dialog with live 3D viewer */}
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/70 p-3 backdrop-blur-sm sm:p-6"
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

              <div className="h-[340px] sm:h-[460px] lg:col-span-7 lg:h-auto lg:min-h-[640px]">
                <ProductViewer3D
                  key={selected.id}
                  modelKey={selected.modelKey}
                  accentColor={color}
                  poster={selected.render}
                  tint={selected.tint}
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
                <div>
                  <div className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8C6740]">
                    {selected.number} · {selected.collection}
                  </div>
                  <h3 className="mt-3 font-display text-4xl font-medium leading-[1.05] text-zinc-950 sm:text-5xl">
                    {selected.name}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="font-sans text-2xl font-semibold tracking-tight tabular-nums text-zinc-950">
                      {selected.price}
                    </span>
                    <span className="text-xs text-zinc-500">örnek showroom fiyatı</span>
                  </div>
                  <p className="mt-5 text-[15px] leading-relaxed text-zinc-600">
                    {selected.description}
                  </p>

                  <div className="mt-7 border-t border-black/10 pt-6">
                    <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-zinc-500">
                      Renk &amp; Kumaş
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selected.swatches.map((s) => {
                        const active = (color ?? selected.swatches[0].hex) === s.hex
                        return (
                          <button
                            key={s.name}
                            type="button"
                            onClick={() => setColor(s.hex)}
                            className={`inline-flex items-center gap-2.5 border px-3 py-2 text-[13px] transition-colors cursor-pointer ${
                              active
                                ? 'border-zinc-950 bg-white font-semibold text-zinc-950'
                                : 'border-black/15 text-zinc-600 hover:border-zinc-600'
                            }`}
                          >
                            <span
                              className="h-4 w-4 rounded-full border border-black/15"
                              style={{ backgroundColor: s.hex === '#FFFFFF' ? '#EFE8DA' : s.hex }}
                            />
                            <span>{s.name}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <dl className="mt-7 space-y-4 border-t border-black/10 pt-6 text-sm">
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

                  <ul className="mt-6 space-y-2 border-t border-black/10 pt-6">
                    {selected.specs.map((s) => (
                      <li key={s} className="flex items-start gap-2.5 text-sm text-zinc-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6740]" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9 flex flex-col gap-2.5 sm:flex-row">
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
