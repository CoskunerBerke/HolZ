import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Maximize2,
  MessageCircle,
  Phone,
  RotateCcw,
  SwatchBook,
  X,
} from 'lucide-react'
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  type CatalogCategory,
  type CatalogPhotoItem,
} from '../data/catalog'
import {
  KASTAMONU_DECORS,
  getRecommendedKastamonuDecors,
  type KastamonuDecor,
} from '../data/kastamonuKartela'
import { SITE_INFO } from '../data/siteData'
import { buildWhatsAppUrl, type SelectedQuoteItem } from '../lib/roomImages'
import { getFinishVisualLayers } from '../lib/visualFinishPreview'
import type { InquiryAttachmentPayload } from '../App'
import { KastamonuPaletteModal } from './KastamonuPaletteModal'
import { HolzPosterFrame } from './HolzPosterFrame'
import { BlurRevealText, MagneticButton } from './effects'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export interface CatalogShowcaseProps {
  onSelectCatalogPiece: (prefillMessage: string, extra?: InquiryAttachmentPayload) => void
}

function buildCatalogWhatsAppMessage(
  item: CatalogPhotoItem,
  selectedDecor: KastamonuDecor | null = null
): string {
  const kartelaPart = selectedDecor
    ? ` · Kastamonu Vision Kartela seçimi: ${selectedDecor.code} ${selectedDecor.name} (${selectedDecor.surface})`
    : ''
  return `Merhaba HOLZ, Katalog No. ${item.number} — "${item.title}" (${item.categoryLabel}${kartelaPart}) modeli hakkında bilgi, ölçü ve kumaş seçeneklerini öğrenmek istiyorum.`
}

function buildCatalogQuoteItem(
  item: CatalogPhotoItem,
  selectedDecor: KastamonuDecor | null = null
): SelectedQuoteItem {
  return {
    id: `catalog::${item.id}`,
    roomNumber: 'KATALOG',
    roomTitle: `No. ${item.number}`,
    name: item.title,
    dimensionsCm: `${item.categoryLabel} · Kumaş & Kartela Seçenekli`,
    swatchName: selectedDecor
      ? `Kastamonu ${selectedDecor.code} ${selectedDecor.name}`
      : 'Kumaş & Ahşap Kartelası',
    swatchMaterial: selectedDecor
      ? `${selectedDecor.surface} (${selectedDecor.series})`
      : undefined,
  }
}

interface CatalogCardProps {
  item: CatalogPhotoItem
  sizes: string
  frameMode: 'wide' | 'poster'
  featured?: boolean
  onOpenLightbox: (item: CatalogPhotoItem) => void
  onRequestInfo: (item: CatalogPhotoItem) => void
}

function CatalogCard({
  item,
  sizes,
  frameMode,
  featured = false,
  onOpenLightbox,
  onRequestInfo,
}: CatalogCardProps) {
  const isWideFrame = featured || frameMode === 'wide'
  // Uniform architectural aspect ratios so every card in the same row has the exact same photo & card height
  const uniformAspectPct = isWideFrame ? '56.25%' : '108%'

  return (
    <article className="group flex h-full flex-col border border-black/10 bg-white transition-colors duration-300 hover:border-[#B58E63]/80">
      {/* Official HOLZ Architectural Poster Frame wrapping every catalog photograph cleanly */}
      <button
        type="button"
        onClick={() => onOpenLightbox(item)}
        aria-label={`Katalog No. ${item.number} ${item.title} fotoğrafını büyüt`}
        className="relative block w-full shrink-0 cursor-pointer overflow-hidden bg-white p-0 text-left focus-visible:outline-2 focus-visible:outline-[#8C6740]"
      >
        <HolzPosterFrame variant={isWideFrame ? 'wide' : 'poster'}>
          <div
            className="relative h-0 w-full overflow-hidden bg-[#161514]"
            style={{ paddingBottom: uniformAspectPct }}
          >
            <img
              src={featured || item.width <= 640 ? item.image : item.thumb}
              srcSet={item.width > 640 ? `${item.thumb} 640w, ${item.image} ${item.width}w` : undefined}
              sizes={item.width > 640 ? sizes : undefined}
              width={item.width}
              height={item.height}
              alt={`HOLZ Katalog No. ${item.number} — ${item.title}`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 block h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {/* Subtle hover-only expand indicator inside the inner photo corner */}
            <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center border border-white/30 bg-[#100F0E]/70 text-white/95 opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:border-[#C5A072] group-hover:bg-[#C5A072] group-hover:text-[#100F0E] group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </HolzPosterFrame>
      </button>

      {/* Editorial caption & actions */}
      <div className="flex flex-1 flex-col justify-between gap-4 border-t border-black/8 p-4 sm:p-5">
        <div>
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6740]">
            <span className="font-display text-xs italic tabular-nums text-zinc-500">
              No. {item.number}
            </span>
            <span aria-hidden="true" className="text-black/20">
              ·
            </span>
            <span>{item.categoryLabel}</span>
          </p>
          <h3 className="mt-1.5 line-clamp-2 font-display text-[1.28rem] font-medium leading-snug text-zinc-950 transition-colors group-hover:text-[#7A5632] sm:text-[1.42rem]">
            <button
              type="button"
              onClick={() => onOpenLightbox(item)}
              className="cursor-pointer text-left hover:underline hover:decoration-[#B58E63] hover:underline-offset-4"
            >
              {item.title}
            </button>
          </h3>
          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-zinc-600">
            {item.description}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-black/10 pt-3.5">
          <button
            type="button"
            onClick={() => onOpenLightbox(item)}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-700 transition-colors hover:text-zinc-950"
          >
            <span>Büyüt</span>
            <Maximize2 className="h-3 w-3 shrink-0 text-[#8C6740]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onRequestInfo(item)}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap border border-black/15 bg-[#F4F0EA] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-950 transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-white"
          >
            <span>Bilgi Al</span>
            <ArrowRight className="h-3 w-3 shrink-0 text-[#8C6740]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

interface CatalogLightboxModalProps {
  items: ReadonlyArray<CatalogPhotoItem>
  activeIndex: number
  selectedDecor: KastamonuDecor | null
  onSelectDecor: (decor: KastamonuDecor | null) => void
  onStep: (delta: number) => void
  onSelectIndex: (index: number) => void
  onRequestInfo: (item: CatalogPhotoItem, decor: KastamonuDecor | null) => void
  onClose: () => void
}

function CatalogLightboxModal({
  items,
  activeIndex,
  selectedDecor,
  onSelectDecor,
  onStep,
  onSelectIndex,
  onRequestInfo,
  onClose,
}: CatalogLightboxModalProps) {
  const touchStartXRef = useRef<number | null>(null)
  const touchStartYRef = useRef<number | null>(null)
  const [kartelaModalOpen, setKartelaModalOpen] = useState(false)
  const [visualPreviewEnabled, setVisualPreviewEnabled] = useState(true)

  useEffect(() => {
    if (selectedDecor) setVisualPreviewEnabled(true)
  }, [selectedDecor])

  const finishLayers = useMemo(
    () => (selectedDecor ? getFinishVisualLayers(selectedDecor.hex) : null),
    [selectedDecor]
  )

  const safeIdx = items.length > 0 ? Math.max(0, Math.min(items.length - 1, activeIndex)) : 0
  const item = items[safeIdx]
  const hasMultiple = items.length > 1

  const recommendedDecors = useMemo(
    () => (item ? getRecommendedKastamonuDecors(item.category).slice(0, 6) : []),
    [item]
  )

  useEffect(() => {
    if (typeof document === 'undefined') return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  useEffect(() => {
    if (kartelaModalOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        e.preventDefault()
        onStep(1)
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        e.preventDefault()
        onStep(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [hasMultiple, kartelaModalOpen, onClose, onStep])

  // Preload adjacent full-resolution frames for instant navigation
  useEffect(() => {
    if (!hasMultiple || typeof window === 'undefined') return
    const nextItem = items[(safeIdx + 1) % items.length]
    const prevItem = items[(safeIdx - 1 + items.length) % items.length]
    ;[nextItem, prevItem].forEach((adj) => {
      if (!adj) return
      const img = new Image()
      img.src = adj.image
    })
  }, [hasMultiple, items, safeIdx])

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return
    touchStartXRef.current = e.touches[0].clientX
    touchStartYRef.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || touchStartXRef.current === null || touchStartYRef.current === null) return
    const touch = e.changedTouches[0]
    if (!touch) return
    const dx = touch.clientX - touchStartXRef.current
    const dy = touch.clientY - touchStartYRef.current
    touchStartXRef.current = null
    touchStartYRef.current = null
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      onStep(dx < 0 ? 1 : -1)
    }
  }

  if (typeof document === 'undefined' || !item) return null

  const whatsappHref = buildWhatsAppUrl(buildCatalogWhatsAppMessage(item, selectedDecor))

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Katalog No. ${item.number} ${item.title} — Tam Ekran Görünüm`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: EASE }}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="h-dvh-safe fixed inset-0 z-[120] flex w-full flex-col justify-between overflow-hidden bg-[#090807]/96 text-white backdrop-blur-xl"
    >
      {/* Top Lightbox Header */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#0D0C0B]/92 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-7 sm:py-4"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#C5A072]">
            <span>KATALOG KOLEKSİYONU · NO. {item.number}</span>
            <span className="hidden text-white/25 sm:inline">|</span>
            <span className="hidden text-stone-400 sm:inline">{item.categoryLabel}</span>
          </div>
          <h3 className="mt-1 truncate font-display text-lg font-medium text-white sm:text-2xl">
            {item.title}
          </h3>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="hidden border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium tabular-nums tracking-[0.14em] text-stone-300 sm:inline-block">
            {String(safeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Katalog penceresini kapat"
            className="inline-flex cursor-pointer items-center gap-2 border border-white/20 bg-white/5 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:border-[#C5A072] hover:bg-[#C5A072] hover:text-[#100F0E]"
          >
            <X className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Kapat</span>
            <span className="hidden border-l border-current/25 pl-2 text-[10px] opacity-75 md:inline">
              ESC
            </span>
          </button>
        </div>
      </div>

      {/* Main Full-Resolution Photo Canvas */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-3 sm:px-16 sm:py-5">
        {hasMultiple ? (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onStep(-1)
              }}
              aria-label="Önceki katalog fotoğrafı"
              className="absolute left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/20 bg-[#121110]/85 text-white backdrop-blur-md transition-colors hover:border-[#C5A072] hover:bg-[#C5A072] hover:text-[#100F0E] sm:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onStep(1)
              }}
              aria-label="Sonraki katalog fotoğrafı"
              className="absolute right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/20 bg-[#121110]/85 text-white backdrop-blur-md transition-colors hover:border-[#C5A072] hover:bg-[#C5A072] hover:text-[#100F0E] sm:inline-flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        ) : null}

        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.97, opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="relative flex max-h-full max-w-full flex-col items-center"
        >
          <div className="relative overflow-hidden border border-white/15 bg-[#0D0C0B] p-1.5 shadow-[0_32px_100px_rgba(0,0,0,0.75)] sm:p-2.5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1 top-1 z-10 h-3 w-3 border-l border-t border-[#C5A072]/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-1 top-1 z-10 h-3 w-3 border-r border-t border-[#C5A072]/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 left-1 z-10 h-3 w-3 border-b border-l border-[#C5A072]/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 right-1 z-10 h-3 w-3 border-b border-r border-[#C5A072]/80"
            />

            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={item.id}
                src={item.image}
                alt={`HOLZ Katalog No. ${item.number} — ${item.title}`}
                decoding="async"
                draggable={false}
                initial={{ opacity: 0, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.26, ease: EASE }}
                className="max-h-[calc(100vh-340px)] block w-auto max-w-[calc(100vw-2rem)] object-contain select-none sm:max-h-[calc(100vh-310px)] sm:max-w-[min(86vw,1380px)]"
              />
            </AnimatePresence>

            {/* Live Kastamonu Color & Tone Preview Overlay over Catalog Photo */}
            {selectedDecor && finishLayers && visualPreviewEnabled ? (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 z-[6] transition-all duration-300 sm:inset-2.5"
                  style={{
                    background: `radial-gradient(ellipse 68% 62% at 50% 54%, ${finishLayers.colorHex} 0%, ${finishLayers.colorHex} 52%, transparent 94%)`,
                    mixBlendMode: 'color',
                    opacity: finishLayers.colorOpacity,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 z-[7] transition-all duration-300 sm:inset-2.5"
                  style={{
                    background: `radial-gradient(ellipse 64% 58% at 50% 54%, ${finishLayers.toneHex} 0%, ${finishLayers.toneHex} 46%, transparent 90%)`,
                    mixBlendMode: finishLayers.toneBlendMode,
                    opacity: finishLayers.toneOpacity,
                  }}
                />
              </>
            ) : null}

            {/* Floating Live Finish Preview Badge inside Catalog Lightbox */}
            {selectedDecor ? (
              <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2.5 border border-[#C5A072]/75 bg-[#100F0E]/92 px-2.5 py-2 text-white shadow-[0_14px_36px_rgba(0,0,0,0.65)] backdrop-blur-md sm:bottom-4 sm:left-4">
                <img
                  src={selectedDecor.image}
                  alt={`${selectedDecor.code} ${selectedDecor.name}`}
                  width={44}
                  height={44}
                  className="h-10 w-10 shrink-0 border border-[#F4E4C8]/45 object-cover"
                />
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#C5A072]">
                    {visualPreviewEnabled ? 'Renk Önizlemesi' : 'Orijinal Görünüm'}
                  </p>
                  <p className="truncate text-[11.5px] font-medium text-white">
                    {selectedDecor.code} · {selectedDecor.name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setVisualPreviewEnabled((prev) => !prev)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 border border-white/20 bg-white/[0.06] px-2 py-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#F4E4C8] transition-colors hover:border-[#C5A072] hover:text-white"
                >
                  {visualPreviewEnabled ? (
                    <>
                      <RotateCcw className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Orijinal</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Önizle</span>
                    </>
                  )}
                </button>
              </div>
            ) : null}
          </div>

          <p className="mt-3 max-w-2xl px-2 text-center text-xs leading-relaxed text-stone-300">
            {item.description}
          </p>
        </motion.div>
      </div>

      {/* Bottom Kastamonu Vision Swatch Strip + Action Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="shrink-0 border-t border-white/10 bg-[#0D0C0B]/95 px-4 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] sm:px-7 sm:py-3.5"
      >
        <div className="mx-auto max-w-5xl space-y-3">
          {/* Kastamonu Vision 2026 Quick Swatch Picker + Full 80-Color Modal Trigger */}
          <div className="flex flex-col gap-2 border-b border-white/10 pb-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A072]">
                Kastamonu Kartela:
              </span>
              {recommendedDecors.map((decor) => {
                const isPicked = selectedDecor?.code === decor.code
                return (
                  <button
                    key={decor.code}
                    type="button"
                    onClick={() => onSelectDecor(isPicked ? null : decor)}
                    aria-pressed={isPicked}
                    title={`${decor.code} ${decor.name} (${decor.surface})`}
                    className={`group inline-flex shrink-0 cursor-pointer items-center gap-1.5 border px-1.5 py-1 text-left transition-colors ${
                      isPicked
                        ? 'border-[#C5A072] bg-[#C5A072]/20 text-white'
                        : 'border-white/15 bg-white/[0.04] text-stone-300 hover:border-[#C5A072]/70 hover:text-white'
                    }`}
                  >
                    <span
                      className="relative block h-5 w-5 shrink-0 overflow-hidden border border-white/25"
                      style={{ backgroundColor: decor.hex }}
                    >
                      <img
                        src={decor.image}
                        alt={`${decor.code} ${decor.name}`}
                        width={40}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                      {isPicked ? (
                        <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-[#F7E8CE]">
                          <Check className="h-3 w-3 stroke-[2.8]" aria-hidden="true" />
                        </span>
                      ) : null}
                    </span>
                    <span className="font-mono text-[10px] font-medium whitespace-nowrap">
                      {decor.code}
                    </span>
                  </button>
                )
              })}

              {selectedDecor && !recommendedDecors.some((d) => d.code === selectedDecor.code) ? (
                <span className="inline-flex shrink-0 items-center gap-1.5 border border-[#C5A072] bg-[#C5A072]/20 px-2 py-1 text-[10px] text-[#F4E4C8]">
                  <img
                    src={selectedDecor.image}
                    alt={`${selectedDecor.code} ${selectedDecor.name}`}
                    width={20}
                    height={20}
                    className="h-4 w-4 border border-white/25 object-cover"
                  />
                  <span className="font-mono font-semibold">{selectedDecor.code}</span>
                  <span>{selectedDecor.name}</span>
                  <button
                    type="button"
                    onClick={() => onSelectDecor(null)}
                    aria-label="Kastamonu seçimini kaldır"
                    className="ml-0.5 cursor-pointer text-stone-300 hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => setKartelaModalOpen(true)}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap border border-[#C5A072]/70 bg-white/[0.05] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4E4C8] transition-colors hover:border-[#C5A072] hover:bg-[#C5A072] hover:text-[#100F0E]"
            >
              <SwatchBook className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Kastamonu Kartelası ({KASTAMONU_DECORS.length} Renk)</span>
            </button>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center justify-between gap-2 lg:justify-start">
              {hasMultiple ? (
                <div className="flex items-center gap-1.5 sm:hidden">
                  <button
                    type="button"
                    onClick={() => onStep(-1)}
                    aria-label="Önceki parça"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/20 bg-white/5 text-white hover:border-[#C5A072]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="px-1.5 text-[11px] font-medium tabular-nums text-stone-300">
                    {String(safeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onStep(1)}
                    aria-label="Sonraki parça"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/20 bg-white/5 text-white hover:border-[#C5A072]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              ) : null}

              {/* Quick nearby thumbnail jump dots on desktop */}
              <div className="hidden items-center gap-1.5 overflow-x-auto [scrollbar-width:none] sm:flex">
                {items
                  .slice(Math.max(0, safeIdx - 3), Math.min(items.length, safeIdx + 4))
                  .map((thumbItem) => {
                    const idx = items.findIndex((x) => x.id === thumbItem.id)
                    const isCurrent = idx === safeIdx
                    return (
                      <button
                        key={thumbItem.id}
                        type="button"
                        onClick={() => onSelectIndex(idx)}
                        aria-label={`Katalog No. ${thumbItem.number} ${thumbItem.title}`}
                        aria-pressed={isCurrent}
                        className={`relative h-10 w-14 shrink-0 cursor-pointer overflow-hidden border transition-all ${
                          isCurrent
                            ? 'border-[#C5A072] opacity-100'
                            : 'border-white/15 opacity-55 hover:border-white/45 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={thumbItem.thumb}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    )
                  })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap border border-[#C5A072] bg-[#C5A072] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141413] transition-colors hover:bg-[#D8B88A] sm:flex-none"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <span>Bayiyi Ara · {SITE_INFO.phoneCompact}</span>
              </a>

              <button
                type="button"
                onClick={() => onRequestInfo(item, selectedDecor)}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap border border-white/25 bg-white/10 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#C5A072] hover:bg-white/15 sm:flex-none"
              >
                <span>Bilgi Al</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap border border-white/20 bg-transparent px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-200 transition-colors hover:border-[#C5A072] hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Kastamonu Entegre 80-Color Palette Modal layered cleanly above Lightbox */}
      <AnimatePresence>
        {kartelaModalOpen ? (
          <KastamonuPaletteModal
            open={kartelaModalOpen}
            selectedCode={selectedDecor?.code ?? null}
            pieceTitle={`Katalog No. ${item.number} · ${item.title}`}
            onSelect={(decor) => onSelectDecor(decor)}
            onClearSelection={() => onSelectDecor(null)}
            onClose={() => setKartelaModalOpen(false)}
          />
        ) : null}
      </AnimatePresence>
    </motion.div>,
    document.body
  )
}

export function CatalogShowcase({ onSelectCatalogPiece }: CatalogShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<'tumu' | CatalogCategory>('tumu')
  const [lightboxItemId, setLightboxItemId] = useState<string | null>(null)
  const [selectedDecorsByItem, setSelectedDecorsByItem] = useState<
    Record<string, KastamonuDecor | null>
  >({})

  const categoryCounts = useMemo(() => {
    const counts: Record<'tumu' | CatalogCategory, number> = {
      tumu: CATALOG_ITEMS.length,
      oturma: 0,
      kose: 0,
      berjer: 0,
      sehpa: 0,
    }
    for (const item of CATALOG_ITEMS) {
      counts[item.category] += 1
    }
    return counts
  }, [])

  const filteredItems = useMemo(() => {
    if (activeCategory === 'tumu') return CATALOG_ITEMS
    return CATALOG_ITEMS.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  // Group all horizontal spreads (wide 1.84 & landscape 1.73) into uniform 16:9 2-column rows,
  // and all portrait/square studio plates (0.82–1.00) into strictly equal-height 10:11 grid rows
  const wideItems = useMemo(
    () =>
      filteredItems.filter(
        (item) => item.orientation === 'wide' || item.orientation === 'landscape'
      ),
    [filteredItems]
  )
  const studioItems = useMemo(
    () =>
      filteredItems.filter(
        (item) => item.orientation !== 'wide' && item.orientation !== 'landscape'
      ),
    [filteredItems]
  )

  const lightboxIndex = useMemo(() => {
    if (!lightboxItemId) return -1
    return filteredItems.findIndex((item) => item.id === lightboxItemId)
  }, [filteredItems, lightboxItemId])

  const handleOpenLightbox = useCallback((item: CatalogPhotoItem) => {
    setLightboxItemId(item.id)
  }, [])

  const handleStepLightbox = useCallback(
    (delta: number) => {
      if (filteredItems.length === 0) return
      setLightboxItemId((curId) => {
        const curIdx = filteredItems.findIndex((item) => item.id === curId)
        const base = curIdx >= 0 ? curIdx : 0
        const nextIdx = (base + delta + filteredItems.length) % filteredItems.length
        return filteredItems[nextIdx]?.id ?? null
      })
    },
    [filteredItems]
  )

  const handleSelectLightboxIndex = useCallback(
    (index: number) => {
      const target = filteredItems[index]
      if (target) setLightboxItemId(target.id)
    },
    [filteredItems]
  )

  const handleRequestPieceInfo = useCallback(
    (item: CatalogPhotoItem, decor: KastamonuDecor | null = null) => {
      const activeDecor = decor ?? selectedDecorsByItem[item.id] ?? null
      const kartelaPart = activeDecor
        ? ` (Kastamonu Vision Kartela: ${activeDecor.code} ${activeDecor.name} — ${activeDecor.surface})`
        : ''
      setLightboxItemId(null)
      onSelectCatalogPiece(
        `Katalog No. ${item.number} (${item.title} — ${item.categoryLabel})${kartelaPart} modeli hakkında bilgi, kumaş kartelası ve teslimat detaylarını öğrenmek istiyorum.`,
        {
          item: buildCatalogQuoteItem(item, activeDecor),
          scrollToForm: true,
        }
      )
    },
    [onSelectCatalogPiece, selectedDecorsByItem]
  )

  const leadWideSpansFull = wideItems.length === 1 || (wideItems.length >= 3 && wideItems.length % 2 === 1)

  return (
    <section
      aria-label="Katalog Koleksiyonu"
      className="border-b border-black/10 bg-[#FBF9F5] py-16 text-zinc-950 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        {/* Editorial Section Header + Direct Bayiyi Ara CTA */}
        <div className="flex flex-col gap-6 border-b border-black/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B58E63]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8C6740]">
                Stüdyo Arşivi · {CATALOG_ITEMS.length} Seçili Model
              </span>
            </div>

            <BlurRevealText
              as="h2"
              text="Katalog Koleksiyonu."
              className="font-display text-4xl font-medium leading-[1.06] tracking-tight text-zinc-950 sm:text-5xl lg:text-[56px]"
            />

            <p className="max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
              Oturma gruplarından köşe koltuklara, heykelsi berjerlerden sehpalara uzanan HOLZ
              katalog seçkisi. Tüm modellerde kumaş ve Kastamonu Vision kartela seçenekleri sunulur.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <MagneticButton
              href={SITE_INFO.phoneHref}
              variant="primary"
              shimmer
              className="whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
              <span>Bayiyi Ara · {SITE_INFO.phoneCompact}</span>
            </MagneticButton>
            <p className="text-xs text-zinc-500">
              <a href={SITE_INFO.mobileHref} className="font-semibold tabular-nums text-zinc-800 hover:text-[#8C6740]">
                {SITE_INFO.mobileDisplay}
              </a>
              <span className="mx-1.5 text-zinc-300">·</span>
              <a href={SITE_INFO.emailHref} className="font-medium text-zinc-700 hover:text-[#8C6740]">
                {SITE_INFO.email}
              </a>
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Katalog kategorileri"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CATALOG_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id
              const count = categoryCounts[cat.id]
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(cat.id)
                    setLightboxItemId(null)
                  }}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isSelected
                      ? 'border-[#141413] bg-[#141413] text-white'
                      : 'border-black/12 bg-white text-zinc-700 hover:border-[#8C6740] hover:text-zinc-950'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-display text-sm italic leading-none tabular-nums ${
                      isSelected ? 'text-[#C5A072]' : 'text-zinc-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500 tabular-nums whitespace-nowrap">
            Gösterilen: <span className="font-semibold text-zinc-900">{filteredItems.length}</span>{' '}
            Model
          </div>
        </div>

        {/* Tier 1: Uniform 16:9 Horizontal Salon Spreads (equal-height 2-column rows) */}
        {wideItems.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            {wideItems.map((item, idx) => {
              const isLeadFull = leadWideSpansFull && idx === 0
              return (
                <div key={item.id} className={isLeadFull ? 'h-full md:col-span-2' : 'h-full'}>
                  <CatalogCard
                    item={item}
                    frameMode="wide"
                    featured={isLeadFull}
                    sizes={
                      isLeadFull
                        ? '(max-width: 768px) 100vw, 1360px'
                        : '(max-width: 768px) 100vw, 680px'
                    }
                    onOpenLightbox={handleOpenLightbox}
                    onRequestInfo={handleRequestPieceInfo}
                  />
                </div>
              )
            })}
          </div>
        ) : null}

        {/* Tier 2: Uniform 10:11 Portrait & Square Detail Plates (strict equal-height architectural grid) */}
        {studioItems.length > 0 ? (
          <div
            className={`mt-6 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 ${
              studioItems.length <= 2
                ? ''
                : studioItems.length <= 3
                  ? 'lg:grid-cols-3'
                  : 'lg:grid-cols-3 xl:grid-cols-4'
            }`}
          >
            {studioItems.map((item) => (
              <div key={item.id} className="h-full">
                <CatalogCard
                  item={item}
                  frameMode="poster"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 340px"
                  onOpenLightbox={handleOpenLightbox}
                  onRequestInfo={handleRequestPieceInfo}
                />
              </div>
            ))}
          </div>
        ) : null}

        {/* Bottom Subtle Dealer Prompt Strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-7 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-relaxed text-zinc-600">
            Katalog seçkimizdeki tüm modellerde ölçü, kumaş dokusu, ahşap ve metal kaplama
            seçenekleri evinize göre uyarlanır.
          </p>
          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap border border-[#141413] bg-[#141413] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#8C6740] hover:bg-[#8C6740]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
            <span>Bayiyi Ara · {SITE_INFO.phoneCompact}</span>
          </a>
        </div>
      </div>

      {/* Full-Screen Catalog Gallery Lightbox */}
      <AnimatePresence>
        {lightboxIndex >= 0 ? (
          <CatalogLightboxModal
            items={filteredItems}
            activeIndex={lightboxIndex}
            selectedDecor={
              filteredItems[lightboxIndex]
                ? (selectedDecorsByItem[filteredItems[lightboxIndex].id] ?? null)
                : null
            }
            onSelectDecor={(decor) => {
              const cur = filteredItems[lightboxIndex]
              if (!cur) return
              setSelectedDecorsByItem((prev) => ({ ...prev, [cur.id]: decor }))
            }}
            onStep={handleStepLightbox}
            onSelectIndex={handleSelectLightboxIndex}
            onRequestInfo={handleRequestPieceInfo}
            onClose={() => setLightboxItemId(null)}
          />
        ) : null}
      </AnimatePresence>
    </section>
  )
}

export default CatalogShowcase
