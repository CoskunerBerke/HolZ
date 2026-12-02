import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Crosshair,
  Play,
  RotateCcw,
} from 'lucide-react'
import {
  DRONE_PRODUCTS,
  DRONE_ZONES,
  type DroneProduct,
} from '../data/siteData'

type DroneMode = 'entry' | 'loop' | 'diving' | 'focused'

interface HeroProps {
  onSelectProductForInquiry?: (text: string) => void
}

export function Hero({ onSelectProductForInquiry }: HeroProps) {
  const [mode, setMode] = useState<DroneMode>('entry')
  const [zoneIndex, setZoneIndex] = useState(0)
  const [entryProgress, setEntryProgress] = useState(0)
  const [focusedProduct, setFocusedProduct] = useState<DroneProduct | null>(null)
  const [activeAngleIdx, setActiveAngleIdx] = useState(0)
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null)
  const [isMobileViewport, setIsMobileViewport] = useState(false)
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  const entryVideoRef = useRef<HTMLVideoElement | null>(null)
  const diveTimerRef = useRef<number | null>(null)

  // Track viewport size to serve native vertical vs widescreen drone fly-in video
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const sync = () => setIsMobileViewport(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Cleanup any pending drone-dive timer
  useEffect(() => {
    return () => {
      if (diveTimerRef.current) window.clearTimeout(diveTimerRef.current)
    }
  }, [])

  // Continuous infinite Showroom Drone Loop across all 3 zones when in 'loop' mode
  useEffect(() => {
    if (mode !== 'loop') return
    const timer = window.setInterval(() => {
      setZoneIndex((prev) => (prev + 1) % DRONE_ZONES.length)
    }, 7000)
    return () => window.clearInterval(timer)
  }, [mode])

  // Ensure entry video plays smoothly whenever mode === 'entry'
  useEffect(() => {
    if (mode !== 'entry') return
    const vid = entryVideoRef.current
    if (!vid) return
    vid.currentTime = 0
    const playPromise = vid.play()
    if (playPromise) {
      playPromise.catch(() => {
        // Fallback smoothly into interactive showroom loop if autoplay is blocked
        setMode('loop')
      })
    }
  }, [mode, isMobileViewport])

  const handleEntryTimeUpdate = () => {
    const vid = entryVideoRef.current
    if (!vid || !vid.duration) return
    setEntryProgress(Math.min(1, vid.currentTime / vid.duration))
  }

  const handleEntryEnded = () => {
    setEntryProgress(1)
    setZoneIndex(0)
    setMode('loop')
  }

  // Trigger dramatic 3D drone dive straight into the clicked product!
  const flyToProduct = (product: DroneProduct) => {
    if (diveTimerRef.current) window.clearTimeout(diveTimerRef.current)
    setZoneIndex(product.zoneIndex)
    setFocusedProduct(product)
    setActiveAngleIdx(0)
    setMode('diving')

    diveTimerRef.current = window.setTimeout(() => {
      setMode('focused')
    }, 780)
  }

  // Pull drone back out to the continuous showroom loop
  const pullBackToShowroom = () => {
    if (diveTimerRef.current) window.clearTimeout(diveTimerRef.current)
    setMode('loop')
    setFocusedProduct(null)
    setActiveAngleIdx(0)
  }

  const replayDroneEntry = () => {
    if (diveTimerRef.current) window.clearTimeout(diveTimerRef.current)
    setFocusedProduct(null)
    setEntryProgress(0)
    setMode('entry')
  }

  const flyToAdjacentProduct = (delta: number) => {
    if (!focusedProduct) return
    const idx = DRONE_PRODUCTS.findIndex((p) => p.id === focusedProduct.id)
    const nextIdx = (idx + delta + DRONE_PRODUCTS.length) % DRONE_PRODUCTS.length
    flyToProduct(DRONE_PRODUCTS[nextIdx])
  }

  const handleProductInquiry = (product: DroneProduct) => {
    if (onSelectProductForInquiry) {
      onSelectProductForInquiry(`${product.name} (${product.price})`)
    }
    const contactEl = document.getElementById('iletisim')
    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' })
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (mode !== 'loop') return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    setParallax({ x: nx * -1.4, y: ny * -1.0 })
  }

  const currentZone = DRONE_ZONES[zoneIndex]
  const zoneProducts = DRONE_PRODUCTS.filter((p) => p.zoneIndex === zoneIndex)
  const isDivingOrFocused = mode === 'diving' || mode === 'focused'
  const activeAngle = focusedProduct ? focusedProduct.angles[activeAngleIdx] ?? focusedProduct.angles[0] : null

  return (
    <section
      id="top"
      aria-label="Holz Concept İnteraktif Dron Showroom Vitrini"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-zinc-950 text-white"
    >
      {/* ================================================================ */}
      {/* LAYER 1: LIVE DRONE DOOR-ENTRY VIDEO (PLAYS FIRST ON PAGE LOAD!) */}
      {/* ================================================================ */}
      <div
        className={`absolute inset-0 z-10 transition-opacity duration-700 ${
          mode === 'entry' ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <video
          ref={entryVideoRef}
          key={isMobileViewport ? 'mobile-drone' : 'desktop-drone'}
          autoPlay
          muted
          playsInline
          poster="/images/showroom-panorama.jpg"
          onTimeUpdate={handleEntryTimeUpdate}
          onEnded={handleEntryEnded}
          className="h-full w-full object-cover object-center"
        >
          <source
            src={
              isMobileViewport
                ? '/videos/drone-giris-mobil.mp4'
                : '/videos/drone-giris.mp4'
            }
            type="video/mp4"
          />
        </video>
      </div>

      {/* ================================================================ */}
      {/* LAYER 2: CONTINUOUS INTERACTIVE DRONE SHOWROOM LOOP + 3D DIVE    */}
      {/* ================================================================ */}
      <div
        className={`absolute inset-0 z-20 transition-opacity duration-700 ${
          mode === 'entry' ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        {DRONE_ZONES.map((zone, idx) => {
          const isActiveZone = idx === zoneIndex
          const diveOrigin =
            focusedProduct && focusedProduct.zoneIndex === idx
              ? `${focusedProduct.hotspot.x}% ${focusedProduct.hotspot.y}%`
              : '50% 50%'

          const transformStyle =
            isActiveZone && isDivingOrFocused && focusedProduct
              ? 'scale(2.45) translate3d(0, 0, 0)'
              : isActiveZone
                ? `scale(1.06) translate3d(${parallax.x.toFixed(2)}%, ${parallax.y.toFixed(2)}%, 0)`
                : 'scale(1.02)'

          return (
            <div
              key={zone.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                isActiveZone ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <div
                className="relative h-full w-full will-change-transform"
                style={{
                  transformOrigin: diveOrigin,
                  transform: transformStyle,
                  transition:
                    mode === 'diving'
                      ? 'transform 820ms cubic-bezier(0.22, 1, 0.36, 1)'
                      : 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <img
                  src={zone.image}
                  alt={zone.alt}
                  className={`h-full w-full object-cover object-center ${
                    isActiveZone && mode === 'loop' ? 'animate-drone-drift' : ''
                  }`}
                />

                {/* Spatial Clickable Product Hotspots Directly on Real Furniture! */}
                {isActiveZone && mode === 'loop' && (
                  <div className="absolute inset-0 z-30">
                    {zoneProducts.map((product) => {
                      const isHovered = hoveredHotspotId === product.id
                      return (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => flyToProduct(product)}
                          onMouseEnter={() => setHoveredHotspotId(product.id)}
                          onMouseLeave={() => setHoveredHotspotId(null)}
                          style={{
                            left: `${product.hotspot.x}%`,
                            top: `${product.hotspot.y}%`,
                          }}
                          aria-label={`${product.name} — ${product.price} — Yakınlaş`}
                          className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none cursor-pointer"
                        >
                          {/* Subtle Architectural Radar Reticle */}
                          <span className="relative flex h-9 w-9 items-center justify-center sm:h-11 sm:w-11">
                            <span className="absolute inset-0 border border-[#C5A072]/75 animate-ping [animation-duration:2.6s]" />
                            <span className="relative flex h-7 w-7 items-center justify-center border border-white/85 bg-zinc-950/75 text-white backdrop-blur-md transition-all duration-200 group-hover:scale-110 group-hover:border-[#C5A072] group-hover:bg-[#C5A072] group-hover:text-zinc-950 sm:h-8 sm:w-8">
                              <Crosshair className="h-3.5 w-3.5" />
                            </span>
                          </span>

                          {/* Crisp Product Name & Price Label Directly Over the Piece */}
                          <span
                            className={`mt-1.5 flex items-center gap-1.5 border px-2 py-1 text-left backdrop-blur-md transition-all duration-200 whitespace-nowrap sm:gap-2 sm:px-2.5 ${
                              isHovered
                                ? 'border-[#C5A072] bg-zinc-950/95 text-white scale-105'
                                : 'border-white/25 bg-zinc-950/80 text-white/95'
                            }`}
                          >
                            <span className="hidden sm:inline font-display text-[11px] font-semibold tracking-wide">
                              {product.name}
                            </span>
                            <span className="hidden sm:inline h-3 w-px bg-white/25" aria-hidden="true" />
                            <span className="font-display text-[10.5px] font-bold text-[#C5A072] sm:text-[11px]">
                              {product.price}
                            </span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* ================================================================ */}
      {/* LAYER 3: FOCUSED CLOSE-UP PRODUCT REVEAL AFTER DRONE DIVE        */}
      {/* ================================================================ */}
      {focusedProduct && activeAngle && (
        <div
          className={`absolute inset-0 z-30 bg-zinc-950 transition-opacity duration-500 ${
            mode === 'focused' ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          {/* Full-Bleed Crisp Product Close-Up (Smart framing for portrait vs landscape shots!) */}
          <div className="relative h-full w-full overflow-hidden">
            {activeAngle.portrait ? (
              <>
                <img
                  src={activeAngle.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-2xl"
                />
                <img
                  src={activeAngle.image}
                  alt={`${focusedProduct.name} — ${activeAngle.label}`}
                  className="relative z-10 mx-auto h-full w-auto max-w-full object-contain py-20 pb-48 lg:py-24 lg:pb-24"
                />
              </>
            ) : (
              <img
                src={activeAngle.image}
                alt={`${focusedProduct.name} — ${activeAngle.label}`}
                className="h-full w-full object-cover object-center animate-product-focus"
              />
            )}
          </div>
        </div>
      )}

      {/* Atmospheric Readability Gradient Scrims */}
      <div className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-b from-zinc-950/65 via-transparent to-zinc-950/90" />

      {/* ================================================================ */}
      {/* FOREGROUND DRONE HUD & INTERACTIVE CONTROLS                      */}
      {/* pointer-events-none on wrapper so ALL showroom hotspots stay 100% clickable! */}
      {/* ================================================================ */}
      <div className="pointer-events-none relative z-40 mx-auto flex h-full max-w-7xl flex-col justify-between px-4 pb-16 pt-24 sm:px-6 sm:pb-6 lg:px-8">
        {/* TOP HUD BAR: Drone Flight Telemetry & Quick Mode Switcher */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex items-center gap-2.5 border-l-2 border-[#C5A072] bg-zinc-950/75 px-3 py-2 backdrop-blur-md">
            <span className="h-2 w-2 shrink-0 bg-[#C5A072] animate-pulse" aria-hidden="true" />
            <span className="font-display text-[10.5px] font-semibold tracking-[0.18em] uppercase text-white sm:text-[11px]">
              {mode === 'entry' && 'DRON GİRİŞİ · SHOWROOMA GİRİLİYOR'}
              {mode === 'loop' &&
                `DRON TURU · ${currentZone.code}/03 · ${currentZone.title}`}
              {mode === 'diving' &&
                `DRON YAKLAŞIYOR · ${focusedProduct?.name ?? ''}`}
              {mode === 'focused' &&
                `ÜRÜN YAKIN PLAN · ${focusedProduct?.category ?? ''}`}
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
                <span>Showroom’a Dön</span>
              </button>
            )}

            {mode === 'entry' ? (
              <button
                type="button"
                onClick={() => setMode('loop')}
                className="inline-flex items-center gap-1.5 border border-white/35 bg-zinc-950/75 px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-white backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-zinc-950 whitespace-nowrap cursor-pointer"
              >
                <span>Ürün Turuna Geç</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={replayDroneEntry}
                className="inline-flex items-center gap-1.5 border border-white/25 bg-zinc-950/75 px-3 py-2 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-white/90 backdrop-blur-md transition-colors hover:border-[#C5A072] hover:text-white whitespace-nowrap cursor-pointer sm:text-[11px]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#C5A072]" />
                <span>Dron Girişini İzle</span>
              </button>
            )}

            {mode === 'loop' && (
              <div className="flex items-center border border-white/25 bg-zinc-950/75 backdrop-blur-md">
                {DRONE_ZONES.map((z, idx) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setZoneIndex(idx)}
                    className={`px-2.5 py-2 font-display text-[10.5px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap sm:px-3 sm:text-[11px] ${
                      zoneIndex === idx
                        ? 'bg-white text-zinc-950'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {z.code}
                    <span className="hidden md:inline"> · {z.title.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM HUD AREA: Adapts cleanly to Entry / Loop / Focused Mode */}
        {mode === 'focused' && focusedProduct ? (
          /* ---- FOCUSED PRODUCT PRICE & SPECS SHOWCASE ---- */
          <div className="pointer-events-auto flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-5">
            <div className="max-h-[44vh] overflow-y-auto max-w-xl border border-white/15 bg-zinc-950/85 p-4 backdrop-blur-md sm:max-h-none sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-3.5">
                <div>
                  <div className="font-display text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C5A072]">
                    {focusedProduct.code} · {focusedProduct.category}
                  </div>
                  <h1 className="mt-1 font-display text-xl font-bold tracking-tight text-white sm:text-3xl">
                    {focusedProduct.name}
                  </h1>
                </div>
                <div className="text-left sm:text-right">
                  <div className="font-display text-2xl font-extrabold tracking-tight text-[#C5A072] sm:text-3xl">
                    {focusedProduct.price}
                  </div>
                  <div className="text-[10px] tracking-[0.12em] uppercase text-zinc-400">
                    Örnek Showroom Fiyatı
                  </div>
                </div>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-zinc-200">
                {focusedProduct.description}
              </p>

              <div className="mt-3.5 grid grid-cols-1 gap-2 border-t border-white/10 pt-3 text-xs text-zinc-300 sm:grid-cols-2">
                <div>
                  <span className="text-zinc-500 uppercase tracking-wider text-[10px] block">
                    Ölçü
                  </span>
                  {focusedProduct.dimensions}
                </div>
                <div>
                  <span className="text-zinc-500 uppercase tracking-wider text-[10px] block">
                    Malzeme
                  </span>
                  {focusedProduct.materials}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={pullBackToShowroom}
                  className="inline-flex items-center gap-2 border border-white/30 bg-white/10 px-3.5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-white hover:text-zinc-950 cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Geri Çekil</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleProductInquiry(focusedProduct)}
                  className="inline-flex items-center gap-2 bg-white px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-zinc-950 transition-colors hover:bg-stone-200 cursor-pointer whitespace-nowrap"
                >
                  <span>Bilgi &amp; Teklif Al</span>
                </button>
                <button
                  type="button"
                  onClick={() => flyToAdjacentProduct(1)}
                  className="inline-flex items-center gap-1.5 border border-[#C5A072]/60 px-3.5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C5A072] transition-colors hover:bg-[#C5A072] hover:text-zinc-950 cursor-pointer whitespace-nowrap"
                >
                  <span>Sonraki Ürün</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Multi-Angle Close-Up Switcher */}
            <div className="flex flex-col items-start gap-2 lg:items-end">
              <div className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-zinc-300">
                Ürün Açıları ({activeAngleIdx + 1} / {focusedProduct.angles.length})
              </div>
              <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
                {focusedProduct.angles.map((angle, idx) => (
                  <button
                    key={angle.image}
                    type="button"
                    onClick={() => setActiveAngleIdx(idx)}
                    className={`group relative shrink-0 overflow-hidden border transition-all cursor-pointer ${
                      activeAngleIdx === idx
                        ? 'border-[#C5A072] ring-1 ring-[#C5A072]'
                        : 'border-white/25 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={angle.image}
                      alt={angle.label}
                      className="h-14 w-20 object-cover sm:h-16 sm:w-24"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-zinc-950/80 px-1 py-0.5 text-[9px] font-medium text-white truncate">
                      {angle.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* ---- ENTRY & COMPACT UNOBSTRUCTED LOOP CONSOLE ---- */
          <div className="pointer-events-auto flex flex-col gap-3.5">
            {/* Full Editorial Welcome Headline ONLY during Drone Entry (keeps Loop Mode 100% open for clicking furniture!) */}
            {mode === 'entry' && (
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <h1 className="font-display text-3xl font-extrabold uppercase leading-[0.98] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.5rem]">
                    HOLZ CONCEPT.
                    <span className="block text-[#C5A072]">SHOWROOMA HOŞ GELDİNİZ.</span>
                  </h1>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-200/90 sm:text-[15px]">
                    Dron kameramızla Ankara Siteler Karacakaya Caddesi showroom’umuza giriş yapıyorsunuz.
                    İstediğiniz an aşağıdaki ürünlere tıklayarak yakından inceleyebilirsiniz.
                  </p>

                  <div className="mt-4 max-w-sm">
                    <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.18em] uppercase text-zinc-300">
                      <span>Showroom Giriş Uçuşu</span>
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

            {/* Compact Docked Interactive Product Loop Strip (Zero Hotspot Overlap!) */}
            <div className="border border-white/15 bg-zinc-950/75 p-3 backdrop-blur-md sm:p-3.5">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-zinc-200">
                <span className="inline-flex items-center gap-2">
                  <Play className="h-3 w-3 shrink-0 fill-current text-[#C5A072]" />
                  <span>
                    {mode === 'loop'
                      ? 'Ürüne Tıklayın — Dron Yaklaşıp Fiyat & Detay Göstersin'
                      : `Ürün Seçin — Dron Üzerine Yaklaşsın (${DRONE_PRODUCTS.length} Ürün)`}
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
                {DRONE_PRODUCTS.map((product) => {
                  const inCurrentZone = mode === 'loop' && product.zoneIndex === zoneIndex
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => flyToProduct(product)}
                      className={`group flex shrink-0 items-center gap-2.5 border px-2 py-1.5 text-left transition-all cursor-pointer sm:gap-3 sm:px-2.5 sm:py-2 ${
                        inCurrentZone
                          ? 'border-[#C5A072]/85 bg-zinc-900/90 text-white hover:bg-zinc-800'
                          : 'border-white/15 bg-zinc-950/65 text-white/80 hover:border-white/50 hover:text-white'
                      }`}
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
                          <span className="text-zinc-400 whitespace-nowrap">
                            · Yakınlaş
                          </span>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
