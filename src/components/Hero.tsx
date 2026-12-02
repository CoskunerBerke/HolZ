import { useCallback, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Box,
  ChevronRight,
  Image as ImageIcon,
  RotateCcw,
  X,
} from 'lucide-react'
import {
  SHOWROOM_3D_PRODUCTS,
  type Showroom3DProduct,
} from '../data/siteData'
import { ShowroomScene, type Showroom3DMode } from '../three/ShowroomScene'

interface HeroProps {
  onSelectProductForInquiry?: (text: string) => void
}

export function Hero({ onSelectProductForInquiry }: HeroProps) {
  const [mode, setMode] = useState<Showroom3DMode>('entry')
  const [entryProgress, setEntryProgress] = useState(0)
  const [focusedProduct, setFocusedProduct] = useState<Showroom3DProduct | null>(null)
  const [customColors, setCustomColors] = useState<Record<string, string>>({})
  const [showRealPhotos, setShowRealPhotos] = useState(false)
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)

  const handleEntryComplete = useCallback(() => {
    setEntryProgress(1)
    setMode('loop')
  }, [])

  const handleEntryProgress = useCallback((p: number) => {
    setEntryProgress((prev) => (Math.abs(p - prev) > 0.02 || p >= 1 ? p : prev))
  }, [])

  const flyToProduct = useCallback((product: Showroom3DProduct) => {
    setFocusedProduct(product)
    setShowRealPhotos(false)
    setActivePhotoIdx(0)
    setMode('focused')
  }, [])

  const pullBackToShowroom = () => {
    setFocusedProduct(null)
    setShowRealPhotos(false)
    setMode('loop')
  }

  const replayDroneEntry = () => {
    setFocusedProduct(null)
    setShowRealPhotos(false)
    setEntryProgress(0)
    setMode('entry')
  }

  const flyToAdjacentProduct = (delta: number) => {
    if (!focusedProduct) return
    const idx = SHOWROOM_3D_PRODUCTS.findIndex((p) => p.id === focusedProduct.id)
    const nextIdx = (idx + delta + SHOWROOM_3D_PRODUCTS.length) % SHOWROOM_3D_PRODUCTS.length
    flyToProduct(SHOWROOM_3D_PRODUCTS[nextIdx])
  }

  const handleSelectSwatch = (productId: string, hex: string) => {
    setCustomColors((prev) => ({ ...prev, [productId]: hex }))
  }

  const handleProductInquiry = (product: Showroom3DProduct) => {
    if (onSelectProductForInquiry) {
      onSelectProductForInquiry(`${product.name} (${product.price})`)
    }
    const contactEl = document.getElementById('iletisim')
    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' })
  }

  const activePhoto =
    focusedProduct && showRealPhotos
      ? focusedProduct.realPhotos[activePhotoIdx] ?? focusedProduct.realPhotos[0]
      : null

  return (
    <section
      id="top"
      aria-label="Holz Concept 3D İnteraktif Dron Showroom"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#0E0E0D] text-white"
    >
      {/* ==================================================================== */}
      {/* FULL-SCREEN 60FPS REAL-TIME 3D WEBGL ARCHITECTURAL SHOWROOM          */}
      {/* ==================================================================== */}
      <div className="absolute inset-0 z-10">
        <ShowroomScene
          mode={mode}
          focusedProduct={focusedProduct}
          customColors={customColors}
          onEntryComplete={handleEntryComplete}
          onEntryProgress={handleEntryProgress}
          onSelectProduct={flyToProduct}
        />
      </div>

      {/* Subtle Top & Bottom Architectural Scrims for Whisper-Quiet Readability */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-32 bg-gradient-to-b from-zinc-950/75 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-zinc-950/88 via-zinc-950/35 to-transparent" />

      {/* ==================================================================== */}
      {/* FOREGROUND EDITORIAL 3D DRONE HUD                                    */}
      {/* pointer-events-none wrapper preserves 100% direct 3D drag & click!   */}
      {/* ==================================================================== */}
      <div className="pointer-events-none relative z-30 mx-auto flex h-full max-w-7xl flex-col justify-between px-4 pb-16 pt-24 sm:px-6 sm:pb-6 lg:px-8">
        {/* TOP HUD BAR */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex items-center gap-2.5 border-l-2 border-[#C5A072] bg-zinc-950/75 px-3.5 py-2 backdrop-blur-md">
            <Box className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
            <span className="font-display text-[10.5px] font-semibold tracking-[0.18em] uppercase text-white sm:text-[11px]">
              {mode === 'entry' && '3D DRON GİRİŞİ · HOLZ SHOWROOM'}
              {mode === 'loop' && '3D SHOWROOM DRON TURU · ÜRÜN SEÇİP YAKINLAŞIN'}
              {mode === 'focused' &&
                `3D ÜRÜN İNCELEME · 360° SÜRÜKLEYEREK DÖNDÜRÜN`}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mode === 'focused' && (
              <button
                type="button"
                onClick={pullBackToShowroom}
                className="inline-flex items-center gap-1.5 border border-white/35 bg-zinc-950/80 px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-white backdrop-blur-md transition-colors hover:bg-white hover:text-zinc-950 whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>3D Dron Turuna Dön</span>
              </button>
            )}

            {mode === 'entry' ? (
              <button
                type="button"
                onClick={handleEntryComplete}
                className="inline-flex items-center gap-1.5 border border-white/35 bg-zinc-950/75 px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-white backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-zinc-950 whitespace-nowrap cursor-pointer"
              >
                <span>Showroom Turuna Geç</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={replayDroneEntry}
                className="inline-flex items-center gap-1.5 border border-white/25 bg-zinc-950/75 px-3 py-2 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-white/90 backdrop-blur-md transition-colors hover:border-[#C5A072] hover:text-white whitespace-nowrap cursor-pointer sm:text-[11px]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#C5A072]" />
                <span>3D Girişi Tekrar İzle</span>
              </button>
            )}
          </div>
        </div>

        {/* BOTTOM HUD AREA */}
        {mode === 'focused' && focusedProduct ? (
          /* ---- FOCUSED 3D PRODUCT PANEL (PRICE + LIVE 3D SWATCHES + REAL PHOTOS) ---- */
          <div className="pointer-events-auto flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-h-[44vh] overflow-y-auto max-w-md border border-white/15 bg-zinc-950/85 p-4 backdrop-blur-md sm:max-h-none sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-3.5">
                <div>
                  <div className="font-display text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#C5A072]">
                    3D MODEL {focusedProduct.code} · {focusedProduct.category}
                  </div>
                  <h1 className="mt-1 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {focusedProduct.name}
                  </h1>
                </div>
                <div className="text-left sm:text-right">
                  <div className="font-display text-2xl font-extrabold tracking-tight text-[#C5A072]">
                    {focusedProduct.price}
                  </div>
                  <div className="text-[10px] tracking-[0.12em] uppercase text-zinc-400">
                    Örnek Showroom Fiyatı
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                {focusedProduct.description}
              </p>

              {/* Live 3D Material / Upholstery Swatch Configurator */}
              <div className="mt-4 border-t border-white/10 pt-3.5">
                <div className="text-[10px] font-semibold tracking-[0.18em] uppercase text-zinc-400">
                  3D Canlı Renk &amp; Doku Seçimi
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {focusedProduct.swatches.map((swatch) => {
                    const currentHex =
                      customColors[focusedProduct.id] ?? focusedProduct.swatches[0].hex
                    const isSelected = currentHex === swatch.hex
                    return (
                      <button
                        key={swatch.name}
                        type="button"
                        onClick={() => handleSelectSwatch(focusedProduct.id, swatch.hex)}
                        className={`inline-flex items-center gap-2 border px-2.5 py-1.5 text-[11px] transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#C5A072] bg-white/10 text-white'
                            : 'border-white/15 bg-zinc-900/60 text-zinc-300 hover:border-white/40'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 border border-white/30"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span>{swatch.name}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2 border-t border-white/10 pt-3 text-xs text-zinc-300 sm:grid-cols-2">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
                    Ölçü
                  </span>
                  {focusedProduct.dimensions}
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
                    Malzeme
                  </span>
                  {focusedProduct.materials}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowRealPhotos(true)}
                  className="inline-flex items-center gap-1.5 border border-[#C5A072]/70 bg-[#C5A072]/15 px-3.5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E6C79C] transition-colors hover:bg-[#C5A072] hover:text-zinc-950 cursor-pointer whitespace-nowrap"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>Gerçek Fotoğraflar ({focusedProduct.realPhotos.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleProductInquiry(focusedProduct)}
                  className="inline-flex items-center gap-1.5 bg-white px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-zinc-950 transition-colors hover:bg-stone-200 cursor-pointer whitespace-nowrap"
                >
                  <span>Teklif &amp; Bilgi Al</span>
                </button>
                <button
                  type="button"
                  onClick={() => flyToAdjacentProduct(1)}
                  className="inline-flex items-center gap-1.5 border border-white/25 px-3.5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-white hover:text-zinc-950 cursor-pointer whitespace-nowrap"
                >
                  <span>Sonraki 3D Ürün</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Subtle 360° Drag Cue on Desktop */}
            <div className="hidden lg:block border border-white/15 bg-zinc-950/75 px-4 py-2.5 text-right backdrop-blur-md">
              <div className="font-display text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A072]">
                360° İnteraktif 3D Model
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-300">
                Fareyle sürükleyerek ürünü her açıdan çevirebilirsiniz
              </div>
            </div>
          </div>
        ) : (
          /* ---- ENTRY & LOOP BOTTOM CONSOLE ---- */
          <div className="pointer-events-auto flex flex-col gap-3.5">
            {mode === 'entry' && (
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <h1 className="font-display text-3xl font-extrabold uppercase leading-[0.98] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.6rem]">
                    HOLZ CONCEPT.
                    <span className="block font-editorial font-medium normal-case italic tracking-normal text-[#D4B082]">
                      3D Mimari Showroom.
                    </span>
                  </h1>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-200/90 sm:text-[15px]">
                    3D dron kameramız cam kapılardan içeri süzülerek Ankara Siteler showroom’umuzdaki
                    tüm mobilya koleksiyonlarını gerçek ölçülerinde sunuyor.
                  </p>

                  <div className="mt-4 max-w-xs">
                    <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.18em] uppercase text-zinc-300">
                      <span>3D Giriş Uçuşu</span>
                      <span>%{Math.round(entryProgress * 100)}</span>
                    </div>
                    <div className="mt-1.5 h-0.5 w-full bg-white/20 overflow-hidden">
                      <div
                        className="h-full bg-[#C5A072] transition-[width] duration-150"
                        style={{ width: `${Math.round(entryProgress * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href="#iletisim"
                    className="inline-flex items-center justify-center bg-white px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase text-zinc-950 transition-colors hover:bg-stone-200 whitespace-nowrap"
                  >
                    Showroom Randevusu
                  </a>
                  <a
                    href="#urunler"
                    className="inline-flex items-center gap-2 border border-white/35 bg-zinc-950/60 px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-zinc-950 whitespace-nowrap"
                  >
                    <span>Koleksiyonlar</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}

            {/* Interactive 8-Product 3D Loop Dock */}
            <div className="border border-white/15 bg-zinc-950/78 p-3 backdrop-blur-md sm:p-3.5">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-zinc-200">
                <span className="inline-flex items-center gap-2">
                  <Box className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
                  <span>
                    3D Ürüne Tıklayın — Dron Yaklaşsın, 360° İnceleyin ({SHOWROOM_3D_PRODUCTS.length} Model)
                  </span>
                </span>
                {mode === 'loop' && (
                  <div className="hidden sm:flex items-center gap-2">
                    <a
                      href="#iletisim"
                      className="bg-white px-3.5 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-zinc-950 transition-colors hover:bg-stone-200 whitespace-nowrap"
                    >
                      Randevu Al
                    </a>
                    <a
                      href="#urunler"
                      className="inline-flex items-center gap-1 border border-white/30 px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-950 whitespace-nowrap"
                    >
                      <span>Koleksiyonlar</span>
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
                {SHOWROOM_3D_PRODUCTS.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => flyToProduct(product)}
                    className="group flex shrink-0 items-center gap-2.5 border border-white/15 bg-zinc-900/75 px-2.5 py-2 text-left transition-all hover:border-[#C5A072] hover:bg-zinc-900 cursor-pointer"
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.name}
                      className="h-9 w-12 shrink-0 object-cover sm:h-10 sm:w-14"
                    />
                    <div className="pr-1">
                      <div className="font-display text-[10.5px] font-semibold leading-tight text-white whitespace-nowrap sm:text-[11px]">
                        {product.name}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[10px] sm:text-[10.5px]">
                        <span className="font-display font-bold text-[#C5A072]">
                          {product.price}
                        </span>
                        <span className="text-zinc-400 whitespace-nowrap">· 3D Yaklaş</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Real Showroom Photo Comparison Overlay (Triggered from Focused 3D Product) */}
      {focusedProduct && showRealPhotos && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${focusedProduct.name} Gerçek Showroom Fotoğrafları`}
          onClick={() => setShowRealPhotos(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/92 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl border border-white/15 bg-zinc-950 p-4 sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <div className="font-display text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C5A072]">
                  Gerçek Showroom Fotoğrafları · {focusedProduct.price}
                </div>
                <div className="font-display text-base font-bold text-white sm:text-lg">
                  {focusedProduct.name}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowRealPhotos(false)}
                aria-label="Kapat"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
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

            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {focusedProduct.realPhotos.map((p, idx) => (
                <button
                  key={p.image}
                  type="button"
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`relative h-16 w-24 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                    activePhotoIdx === idx
                      ? 'border-[#C5A072] ring-1 ring-[#C5A072]'
                      : 'border-white/20 opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={p.image} alt={p.label} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
