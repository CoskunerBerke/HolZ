import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Box, Check, Image as ImageIcon, X } from 'lucide-react'
import {
  COLLECTIONS,
  SHOWROOM_3D_PRODUCTS,
  type CollectionCategory,
  type CollectionItem,
} from '../data/siteData'
import { ProductStudio3D } from '../three/ProductStudio3D'

interface ServicesProps {
  selectedStudioProductId?: string
  onSelectCollectionForInquiry?: (collectionTitle: string) => void
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const FILTER_TABS: { id: CollectionCategory; label: string }[] = [
  { id: 'tumu', label: 'Tümü' },
  { id: 'oturma', label: 'Oturma Grupları' },
  { id: 'yemek-tv', label: 'Yemek & TV' },
  { id: 'sehpa-aydinlatma', label: 'Sehpa & Aydınlatma' },
]

export function Services({
  selectedStudioProductId,
  onSelectCollectionForInquiry,
}: ServicesProps) {
  // Interactive 3D Product Studio state
  const [studioProductId, setStudioProductId] = useState(SHOWROOM_3D_PRODUCTS[0].id)
  const [studioMode, setStudioMode] = useState<'3d' | 'photos'>('3d')
  const [studioPhotoIdx, setStudioPhotoIdx] = useState(0)
  const [studioColors, setStudioColors] = useState<Record<string, string>>({})

  // Collection Grid Filter + Modal state
  const [activeFilter, setActiveFilter] = useState<CollectionCategory>('tumu')
  const [selected, setSelected] = useState<CollectionItem | null>(null)
  const [viewTab, setViewTab] = useState<'3d' | 'photos'>('3d')
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (selectedStudioProductId) {
      setStudioProductId(selectedStudioProductId)
      setStudioMode('3d')
      setStudioPhotoIdx(0)
    }
  }, [selectedStudioProductId])

  const studioProduct =
    SHOWROOM_3D_PRODUCTS.find((p) => p.id === studioProductId) ?? SHOWROOM_3D_PRODUCTS[0]
  const currentStudioColor = studioColors[studioProduct.id] ?? studioProduct.swatches[0]?.hex
  const currentStudioPhoto =
    studioProduct.realPhotos[studioPhotoIdx] ?? studioProduct.realPhotos[0]

  const filteredCollections =
    activeFilter === 'tumu'
      ? COLLECTIONS
      : COLLECTIONS.filter((c) => c.category === activeFilter)

  const openModal = (item: CollectionItem) => {
    setSelected(item)
    setViewTab('3d')
    setActivePhotoIndex(0)
    setSelectedColor(item.swatches[0]?.hex)
  }

  const handleInquiryClick = (title: string) => {
    setSelected(null)
    onSelectCollectionForInquiry?.(title)
    document.getElementById('iletisim')?.scrollIntoView({ behavior: 'smooth' })
  }

  const activeAngle = selected ? selected.angles[activePhotoIndex] ?? selected.angles[0] : null

  return (
    <section
      id="urunler"
      className="border-t border-stone-200 bg-white py-24 sm:py-28 lg:py-32 text-zinc-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================================================================ */}
        {/* PART A: INTERACTIVE 3D PRODUCT STUDIO (PHOTO-TEXTURED 3D MODELS) */}
        {/* ================================================================ */}
        <div id="studyo-3d" className="scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col gap-6 border-b border-stone-200 pb-9 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold tracking-[0.24em] uppercase text-[#8C6740]">
                İnteraktif 3D Ürün Stüdyosu
              </p>
              <h2 className="mt-3.5 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Showroom ürünlerimizi{' '}
                <span className="font-editorial font-medium italic text-[#8C6740]">
                  360° 3D olarak
                </span>{' '}
                yakından inceleyin.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-600">
              Gerçek showroom kumaş, hakiki deri, masif ceviz ve traverten dokularıyla modellenen
              ürünlerimizi 360° çevirebilir, doku renklerini canlı deneyebilir ve gerçek
              fotoğraflarıyla karşılaştırabilirsiniz.
            </p>
          </motion.div>

          {/* Full-Width Split 3D Studio Stage */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="mt-10 grid grid-cols-1 border border-stone-200 bg-[#FAF9F6] lg:grid-cols-12"
          >
            {/* Left 7 Cols: Interactive 3D Turntable or Real Photo Comparison */}
            <div className="flex flex-col border-b border-stone-200 lg:col-span-7 lg:border-b-0 lg:border-r">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-white px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setStudioMode('3d')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 font-display text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                      studioMode === '3d'
                        ? 'bg-zinc-950 text-white'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    <Box className="h-3.5 w-3.5" />
                    <span>3D Model (360°)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudioMode('photos')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 font-display text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                      studioMode === 'photos'
                        ? 'bg-zinc-950 text-white'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>Gerçek Fotoğraflar ({studioProduct.realPhotos.length})</span>
                  </button>
                </div>
                <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-[#8C6740]">
                  {studioProduct.code} / 08
                </span>
              </div>

              <div className="relative h-[380px] w-full sm:h-[460px]">
                {studioMode === '3d' ? (
                  <ProductStudio3D
                    key={studioProduct.id}
                    modelKey={studioProduct.modelKey}
                    accentColor={currentStudioColor}
                    defaultTheme="light"
                  />
                ) : (
                  <div className="relative h-full w-full overflow-hidden bg-zinc-950">
                    {currentStudioPhoto.portrait ? (
                      <>
                        <img
                          src={currentStudioPhoto.image}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-xl"
                        />
                        <img
                          src={currentStudioPhoto.image}
                          alt={currentStudioPhoto.label}
                          className="relative z-10 mx-auto h-full w-auto max-w-full object-contain"
                        />
                      </>
                    ) : (
                      <img
                        src={currentStudioPhoto.image}
                        alt={currentStudioPhoto.label}
                        className="h-full w-full object-cover"
                      />
                    )}
                    <div className="absolute bottom-3 left-3 z-20 bg-zinc-950/80 px-3 py-1 text-xs text-white">
                      {currentStudioPhoto.label}
                    </div>
                  </div>
                )}
              </div>

              {/* Photo Thumbnails Bar when in Real Photos tab */}
              {studioMode === 'photos' && (
                <div className="flex gap-2 overflow-x-auto border-t border-stone-200 bg-white p-3">
                  {studioProduct.realPhotos.map((p, idx) => (
                    <button
                      key={p.image}
                      type="button"
                      onClick={() => setStudioPhotoIdx(idx)}
                      className={`h-14 w-20 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                        studioPhotoIdx === idx
                          ? 'border-zinc-950 ring-1 ring-zinc-950 opacity-100'
                          : 'border-stone-200 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={p.image} alt={p.label} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right 5 Cols: Product Info, Live 3D Texture Swatches & Pricing */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="font-display text-xs font-semibold tracking-[0.22em] uppercase text-[#8C6740]">
                  {studioProduct.category}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950">
                  {studioProduct.name}
                </h3>
                <div className="mt-2.5 flex items-baseline gap-2.5">
                  <span className="font-display text-2xl font-extrabold text-[#8C6740]">
                    {studioProduct.price}
                  </span>
                  <span className="text-xs text-zinc-500">Örnek Showroom Fiyatı</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                  {studioProduct.description}
                </p>

                {/* Live 3D Swatches */}
                <div className="mt-6 border-t border-stone-200 pt-5">
                  <div className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-zinc-500">
                    Canlı 3D Doku &amp; Renk Seçeneği
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {studioProduct.swatches.map((swatch) => {
                      const active = currentStudioColor === swatch.hex
                      return (
                        <button
                          key={swatch.name}
                          type="button"
                          onClick={() => {
                            setStudioMode('3d')
                            setStudioColors((prev) => ({
                              ...prev,
                              [studioProduct.id]: swatch.hex,
                            }))
                          }}
                          className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                            active
                              ? 'border-zinc-950 bg-white font-semibold text-zinc-950'
                              : 'border-stone-200 bg-white/70 text-zinc-600 hover:border-zinc-400'
                          }`}
                        >
                          <span
                            className="h-3.5 w-3.5 border border-black/15"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span>{swatch.name}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <dl className="mt-6 space-y-3 border-t border-stone-200 pt-5 text-sm">
                  <div>
                    <dt className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-zinc-500">
                      Standart Ölçü
                    </dt>
                    <dd className="mt-0.5 text-zinc-900">{studioProduct.dimensions}</dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-zinc-500">
                      Malzeme
                    </dt>
                    <dd className="mt-0.5 text-zinc-900">{studioProduct.materials}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-stone-200 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    handleInquiryClick(`${studioProduct.name} (${studioProduct.price})`)
                  }
                  className="w-full bg-zinc-950 px-5 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-colors hover:bg-zinc-800 cursor-pointer"
                >
                  Bu Ürün İçin Teklif &amp; Randevu Al
                </button>
              </div>
            </div>
          </motion.div>

          {/* 8-Product Horizontal Switcher Strip Below 3D Stage */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
            {SHOWROOM_3D_PRODUCTS.map((item) => {
              const isSelected = item.id === studioProduct.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setStudioProductId(item.id)
                    setStudioPhotoIdx(0)
                  }}
                  className={`group flex flex-col overflow-hidden border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-zinc-950 bg-zinc-950 text-white'
                      : 'border-stone-200 bg-[#FAF9F6] text-zinc-800 hover:border-zinc-500'
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-stone-200">
                    <img
                      src={item.thumbnail}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-2">
                    <div
                      className={`font-display text-[10.5px] font-semibold leading-snug line-clamp-2 ${
                        isSelected ? 'text-white' : 'text-zinc-900'
                      }`}
                    >
                      {item.name}
                    </div>
                    <div
                      className={`mt-1 font-display text-[10.5px] font-bold ${
                        isSelected ? 'text-[#C5A072]' : 'text-[#8C6740]'
                      }`}
                    >
                      {item.price}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* ================================================================ */}
        {/* PART B: 01–06 ANIMATED EDITORIAL COLLECTION GRID                 */}
        {/* ================================================================ */}
        <div className="mt-24 border-t border-stone-200 pt-20">
          <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold tracking-[0.24em] uppercase text-[#8C6740]">
                Koleksiyon Grupları · 01–06
              </p>
              <h2 className="mt-3.5 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Mekana özel ölçülendirilen zamansız mobilya koleksiyonları.
              </h2>
            </div>

            {/* Framer Motion Sliding Underline Filter Bar (Single-Row Guarantee) */}
            <div className="flex shrink-0 flex-nowrap items-center gap-1 overflow-x-auto border-b border-stone-200 pb-2">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative shrink-0 px-3 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                      isActive ? 'text-zinc-950' : 'text-zinc-500 hover:text-zinc-800'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.span
                        layoutId="collection-tab-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-x-2 -bottom-2 h-0.5 bg-[#8C6740]"
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredCollections.map((item) => (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  onClick={() => openModal(item)}
                  className="group flex flex-col border border-stone-200 bg-[#FAF9F6] transition-colors duration-300 hover:border-zinc-900 cursor-pointer"
                >
                  {/* Primary + Hover Secondary Photo Crossfade */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <img
                      src={item.hoverImage}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-[1.04]"
                    />
                    <div className="absolute left-0 top-0 z-10 bg-zinc-950/85 px-3 py-1.5 font-display text-xs font-semibold tracking-[0.2em] text-[#C5A072]">
                      {item.number}
                    </div>
                    <div className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 bg-zinc-950/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase text-white backdrop-blur-sm">
                      <Box className="h-3 w-3 text-[#C5A072]" />
                      <span>3D &amp; Detay</span>
                    </div>
                  </div>

                  {/* Editorial Content */}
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
                        İncele
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Spring-Animated Collection Detail Modal (3D Studio + Real Photos) */}
      <AnimatePresence>
        {selected && activeAngle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto border border-stone-200 bg-white lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Kapat"
                className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center bg-zinc-950/90 text-white transition-colors hover:bg-zinc-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left Column */}
              <div className="flex flex-col bg-[#F3EFE9] lg:col-span-7">
                <div className="flex items-center gap-2 border-b border-stone-200 bg-white px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => setViewTab('3d')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-display text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                      viewTab === '3d'
                        ? 'bg-zinc-950 text-white'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    <Box className="h-3.5 w-3.5" />
                    <span>3D Model (360°)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewTab('photos')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-display text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                      viewTab === 'photos'
                        ? 'bg-zinc-950 text-white'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>Gerçek Fotoğraflar ({selected.angles.length})</span>
                  </button>
                </div>

                {viewTab === '3d' ? (
                  <div className="aspect-[4/3] w-full">
                    <ProductStudio3D
                      modelKey={selected.modelKey}
                      accentColor={selectedColor}
                      defaultTheme="light"
                    />
                  </div>
                ) : (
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
                )}

                <div className="border-t border-stone-200 bg-white p-3">
                  {viewTab === '3d' ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mr-1 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-zinc-500">
                        3D Doku:
                      </span>
                      {selected.swatches.map((swatch) => (
                        <button
                          key={swatch.name}
                          type="button"
                          onClick={() => setSelectedColor(swatch.hex)}
                          className={`inline-flex items-center gap-2 border px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                            selectedColor === swatch.hex
                              ? 'border-zinc-950 bg-stone-100 font-semibold text-zinc-950'
                              : 'border-stone-200 text-zinc-600 hover:border-zinc-400'
                          }`}
                        >
                          <span
                            className="h-3.5 w-3.5 border border-black/15"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span>{swatch.name}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex gap-2 overflow-x-auto">
                      {selected.angles.map((angle, idx) => (
                        <button
                          key={angle.image}
                          type="button"
                          onClick={() => setActivePhotoIndex(idx)}
                          className={`relative h-14 w-20 shrink-0 overflow-hidden border transition-all cursor-pointer ${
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
                  )}
                </div>
              </div>

              {/* Right Column */}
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
