import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Box, Image as ImageIcon, Plus, X } from 'lucide-react'
import {
  HERO_SCENES,
  SHOWROOM_3D_PRODUCTS,
  SITE_INFO,
  type Showroom3DProduct,
} from '../data/siteData'
import { ProductStudio3D } from '../three/ProductStudio3D'

interface HeroProps {
  onSelectProductForInquiry?: (text: string) => void
  onOpenProductInStudio?: (productId: string) => void
}

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function Hero({
  onSelectProductForInquiry,
  onOpenProductInStudio,
}: HeroProps) {
  const [sceneIdx, setSceneIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null)
  const [activeProduct, setActiveProduct] = useState<Showroom3DProduct | null>(null)
  const [modalTab, setModalTab] = useState<'3d' | 'photos'>('3d')
  const [modalPhotoIdx, setModalPhotoIdx] = useState(0)
  const [swatchHex, setSwatchHex] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (paused || activeProduct) return
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length)
    }, 7500)
    return () => window.clearInterval(timer)
  }, [paused, activeProduct])

  const currentScene = HERO_SCENES[sceneIdx]

  const openHotspotProduct = (productId: string) => {
    const found = SHOWROOM_3D_PRODUCTS.find((p) => p.id === productId)
    if (!found) return
    setActiveProduct(found)
    setModalTab('3d')
    setModalPhotoIdx(0)
    setSwatchHex(found.swatches[0]?.hex)
  }

  const handleInquiry = (product: Showroom3DProduct) => {
    setActiveProduct(null)
    onSelectProductForInquiry?.(`${product.name} (${product.price})`)
    document.getElementById('iletisim')?.scrollIntoView({ behavior: 'smooth' })
  }

  const jumpTo3DStudio = () => {
    if (activeProduct) {
      onOpenProductInStudio?.(activeProduct.id)
      setActiveProduct(null)
    }
    document.getElementById('studyo-3d')?.scrollIntoView({ behavior: 'smooth' })
  }

  const activePhoto =
    activeProduct && modalTab === 'photos'
      ? activeProduct.realPhotos[modalPhotoIdx] ?? activeProduct.realPhotos[0]
      : null

  return (
    <section
      id="top"
      aria-label="Holz Concept Mimari Showroom Vitrini"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-[100svh] min-h-[650px] w-full overflow-hidden bg-zinc-950 text-white"
    >
      {/* ==================================================================== */}
      {/* CINEMATIC ANIMATED SHOWROOM PHOTOGRAPHY LAYER (ARCHITECTURAL DIGEST) */}
      {/* ==================================================================== */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentScene.id}
          initial={{ opacity: 0, scale: 1.09 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 1.35, ease: EASE_EDITORIAL }}
          className="absolute inset-0 z-10"
        >
          <img
            src={currentScene.image}
            alt={currentScene.alt}
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Refined Gallery Scrims Ensuring Razor-Sharp Editorial Contrast */}
      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-zinc-950/60 via-zinc-950/10 to-zinc-950/90" />
      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-zinc-950/65 via-zinc-950/15 to-transparent" />

      {/* ==================================================================== */}
      {/* INTERACTIVE CLICKABLE FURNITURE HOTSPOTS DIRECTLY ON REAL SHOWROOM   */}
      {/* ==================================================================== */}
      <div className="pointer-events-none absolute inset-0 z-40">
        {currentScene.hotspots.map((spot) => {
          const product = SHOWROOM_3D_PRODUCTS.find((p) => p.id === spot.productId)
          if (!product) return null
          const isHovered = hoveredHotspotId === product.id

          return (
            <motion.button
              key={`${currentScene.id}-${product.id}`}
              type="button"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.35, ease: EASE_EDITORIAL }}
              onClick={() => openHotspotProduct(product.id)}
              onMouseEnter={() => setHoveredHotspotId(product.id)}
              onMouseLeave={() => setHoveredHotspotId(null)}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              aria-label={`${product.name} — ${product.price} — 3D ve detay incele`}
              className="pointer-events-auto group absolute -translate-x-1/2 -translate-y-1/2 flex items-center focus:outline-none cursor-pointer"
            >
              {/* Minimal Architectural Bronze Target */}
              <span className="relative flex h-8 w-8 items-center justify-center sm:h-9 sm:w-9">
                <span className="absolute inset-0 border border-[#C5A072]/70 animate-ping [animation-duration:3s]" />
                <span
                  className={`relative flex h-7 w-7 items-center justify-center border backdrop-blur-md transition-all duration-300 ${
                    isHovered
                      ? 'scale-110 border-[#C5A072] bg-[#C5A072] text-zinc-950 rotate-45'
                      : 'border-white/80 bg-zinc-950/70 text-white group-hover:scale-110 group-hover:border-[#C5A072] group-hover:bg-[#C5A072] group-hover:text-zinc-950'
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" />
                </span>
              </span>

              {/* Clean Glass Product Tooltip (Desktop Always Subtle, Expands on Hover) */}
              <span
                className={`ml-2 hidden md:flex items-center gap-2 border px-2.5 py-1.5 text-left backdrop-blur-md transition-all duration-200 whitespace-nowrap ${
                  isHovered
                    ? 'border-[#C5A072] bg-zinc-950/95 text-white translate-x-0.5'
                    : 'border-white/25 bg-zinc-950/72 text-white/95'
                }`}
              >
                <span className="font-display text-[11px] font-semibold tracking-wide">
                  {product.name.split(' ').slice(0, 3).join(' ')}
                </span>
                <span className="h-3 w-px bg-white/25" aria-hidden="true" />
                <span className="font-display text-[11px] font-bold text-[#C5A072]">
                  {product.price}
                </span>
              </span>
            </motion.button>
          )
        })}
      </div>

      {/* ==================================================================== */}
      {/* FOREGROUND MASKED EDITORIAL HERO COMPOSITION                         */}
      {/* pointer-events-none wrapper lets users click any furniture hotspot!  */}
      {/* ==================================================================== */}
      <div className="pointer-events-none relative z-30 mx-auto flex h-full max-w-7xl flex-col justify-between px-4 pb-20 pt-24 sm:px-6 sm:pb-12 lg:px-8">
        {/* Top Architectural Chapter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="pointer-events-auto inline-flex items-center gap-3 border-l-2 border-[#C5A072] bg-zinc-950/60 px-3.5 py-2 backdrop-blur-md">
            <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-[#C5A072]">
              {currentScene.index} / 03
            </span>
            <span className="h-3 w-px bg-white/25" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-white/90">
              {currentScene.label}
            </span>
          </div>

          <button
            type="button"
            onClick={jumpTo3DStudio}
            className="pointer-events-auto inline-flex items-center gap-2 border border-white/25 bg-zinc-950/60 px-3.5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-white backdrop-blur-md transition-colors hover:border-[#C5A072] hover:text-[#C5A072] whitespace-nowrap cursor-pointer"
          >
            <Box className="h-3.5 w-3.5 text-[#C5A072]" />
            <span>3D Ürün Stüdyosu</span>
          </button>
        </div>

        {/* Lower Editorial Lockup & Scene Switcher */}
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScene.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              >
                <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#D8B688]">
                  {SITE_INFO.tagline} · Ankara Siteler
                </p>

                <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.025em] text-white sm:text-5xl lg:text-[4rem]">
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                    >
                      {currentScene.headlineTop}
                    </motion.span>
                  </span>
                  <span className="mt-1 block overflow-hidden">
                    <motion.span
                      className="block font-editorial text-[2.25rem] font-medium normal-case italic leading-[1.06] tracking-normal text-[#E5C89E] sm:text-5xl lg:text-[3.65rem]"
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.75, delay: 0.08, ease: EASE_EDITORIAL }}
                    >
                      {currentScene.headlineAccent}
                    </motion.span>
                  </span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-200/90 sm:text-[15px]">
                  {currentScene.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary High-Contrast CTAs */}
            <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#studyo-3d"
                className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-zinc-950 transition-colors hover:bg-stone-200 whitespace-nowrap"
              >
                <Box className="h-3.5 w-3.5 text-[#8C6740]" />
                <span>3D Ürünleri İncele</span>
              </a>
              <a
                href="#urunler"
                className="inline-flex items-center gap-2 border border-white/35 bg-zinc-950/55 px-5 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase text-white backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-zinc-950 whitespace-nowrap"
              >
                <span>Koleksiyonlar</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Scene Chapter Progress Controls */}
          <div className="pointer-events-auto flex flex-col items-start gap-3 lg:items-end">
            <div className="hidden sm:block text-[10.5px] font-medium tracking-[0.18em] uppercase text-zinc-300">
              Mobilyaların üzerindeki <span className="text-[#C5A072]">+</span> noktalarına tıklayarak 3D inceleyin
            </div>
            <div className="grid grid-cols-3 gap-2 w-full sm:w-auto">
              {HERO_SCENES.map((scene, idx) => {
                const isActive = idx === sceneIdx
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setSceneIdx(idx)}
                    className={`group flex flex-col items-start border px-3 py-2 text-left backdrop-blur-md transition-colors cursor-pointer sm:min-w-[132px] ${
                      isActive
                        ? 'border-[#C5A072] bg-zinc-950/85 text-white'
                        : 'border-white/20 bg-zinc-950/55 text-white/65 hover:border-white/45 hover:text-white'
                    }`}
                  >
                    <span className="font-display text-[10px] font-semibold tracking-[0.2em] text-[#C5A072]">
                      {scene.index}
                    </span>
                    <span className="mt-0.5 text-[11px] font-medium truncate w-full">
                      {scene.label.split(',')[0]}
                    </span>
                    <span className="mt-2 h-0.5 w-full bg-white/15 overflow-hidden">
                      {isActive && (
                        <motion.span
                          key={`${scene.id}-bar-${paused}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: paused ? 0.3 : 7.5, ease: 'linear' }}
                          className="block h-full origin-left bg-[#C5A072]"
                        />
                      )}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* INTERACTIVE PRODUCT INSPECTOR MODAL (3D MODEL + REAL PHOTOS)         */}
      {/* ==================================================================== */}
      <AnimatePresence>
        {activeProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeProduct.name}
            onClick={() => setActiveProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto border border-stone-200 bg-white text-zinc-950 lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label="Kapat"
                className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center bg-zinc-950/90 text-white hover:bg-zinc-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left Visual Column: 360° Photo-Textured 3D Model OR Real Photos */}
              <div className="flex flex-col bg-[#F3EFE9] lg:col-span-7">
                <div className="flex items-center gap-2 border-b border-stone-200 bg-white px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => setModalTab('3d')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-display text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                      modalTab === '3d'
                        ? 'bg-zinc-950 text-white'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    <Box className="h-3.5 w-3.5" />
                    <span>3D Model (360°)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalTab('photos')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-display text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                      modalTab === 'photos'
                        ? 'bg-zinc-950 text-white'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>Gerçek Fotoğraflar ({activeProduct.realPhotos.length})</span>
                  </button>
                </div>

                {modalTab === '3d' ? (
                  <div className="aspect-[4/3] w-full">
                    <ProductStudio3D
                      modelKey={activeProduct.modelKey}
                      accentColor={swatchHex}
                      defaultTheme="light"
                    />
                  </div>
                ) : (
                  activePhoto && (
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                      {activePhoto.portrait ? (
                        <>
                          <img
                            src={activePhoto.image}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-xl"
                          />
                          <img
                            src={activePhoto.image}
                            alt={activePhoto.label}
                            className="relative z-10 mx-auto h-full w-auto max-w-full object-contain"
                          />
                        </>
                      ) : (
                        <img
                          src={activePhoto.image}
                          alt={activePhoto.label}
                          className="h-full w-full object-cover"
                        />
                      )}
                      <div className="absolute bottom-3 left-3 z-20 bg-zinc-950/80 px-3 py-1 text-xs text-white">
                        {activePhoto.label}
                      </div>
                    </div>
                  )
                )}

                <div className="border-t border-stone-200 bg-white p-3">
                  {modalTab === '3d' ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mr-1 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-zinc-500">
                        3D Doku:
                      </span>
                      {activeProduct.swatches.map((s) => (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => setSwatchHex(s.hex)}
                          className={`inline-flex items-center gap-2 border px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                            swatchHex === s.hex
                              ? 'border-zinc-950 bg-stone-100 font-semibold text-zinc-950'
                              : 'border-stone-200 text-zinc-600 hover:border-zinc-400'
                          }`}
                        >
                          <span
                            className="h-3.5 w-3.5 border border-black/15"
                            style={{ backgroundColor: s.hex }}
                          />
                          <span>{s.name}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex gap-2 overflow-x-auto">
                      {activeProduct.realPhotos.map((p, idx) => (
                        <button
                          key={p.image}
                          type="button"
                          onClick={() => setModalPhotoIdx(idx)}
                          className={`h-14 w-20 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                            modalPhotoIdx === idx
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
              </div>

              {/* Right Details Column */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="font-display text-xs font-semibold tracking-[0.22em] text-[#8C6740]">
                    ÜRÜN {activeProduct.code} · {activeProduct.category}
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950">
                    {activeProduct.name}
                  </h2>
                  <div className="mt-2 flex items-baseline gap-2.5">
                    <span className="font-display text-2xl font-extrabold text-[#8C6740]">
                      {activeProduct.price}
                    </span>
                    <span className="text-[11px] text-zinc-500">Örnek Showroom Fiyatı</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                    {activeProduct.description}
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-stone-200 pt-5 text-sm">
                    <div>
                      <dt className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-zinc-500">
                        Ölçüler
                      </dt>
                      <dd className="mt-0.5 text-zinc-900">{activeProduct.dimensions}</dd>
                    </div>
                    <div>
                      <dt className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-zinc-500">
                        Malzeme &amp; İşçilik
                      </dt>
                      <dd className="mt-0.5 text-zinc-900">{activeProduct.materials}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex flex-col gap-2.5 border-t border-stone-200 pt-5">
                  <button
                    type="button"
                    onClick={() => handleInquiry(activeProduct)}
                    className="w-full bg-zinc-950 px-5 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-colors hover:bg-zinc-800 cursor-pointer"
                  >
                    Bu Ürün İçin Teklif &amp; Randevu Al
                  </button>
                  <button
                    type="button"
                    onClick={jumpTo3DStudio}
                    className="w-full border border-stone-300 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-zinc-800 transition-colors hover:border-zinc-950 cursor-pointer"
                  >
                    Tüm 3D Stüdyoyu Gör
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
