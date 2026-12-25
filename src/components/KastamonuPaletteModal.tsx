import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { Check, Search, SwatchBook, X } from 'lucide-react'
import {
  KASTAMONU_CATEGORIES,
  KASTAMONU_DECORS,
  type KastamonuCategory,
  type KastamonuDecor,
} from '../data/kastamonuKartela'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export interface KastamonuPaletteModalProps {
  open: boolean
  selectedCode?: string | null
  pieceTitle?: string
  initialCategory?: 'tumu' | KastamonuCategory
  onSelect: (decor: KastamonuDecor) => void
  onClearSelection?: () => void
  onClose: () => void
}

function normalizeSearchText(raw: string): string {
  return raw
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .trim()
}

export function KastamonuPaletteModal({
  open,
  selectedCode = null,
  pieceTitle,
  initialCategory = 'tumu',
  onSelect,
  onClearSelection,
  onClose,
}: KastamonuPaletteModalProps) {
  const [activeTab, setActiveTab] = useState<'tumu' | KastamonuCategory>(initialCategory)
  const [query, setQuery] = useState('')
  const searchInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (!open) return
    setActiveTab(initialCategory)
    setQuery('')
  }, [open, initialCategory])

  // Lock body scroll cleanly while preserving parent modal's overflow state on unmount
  useEffect(() => {
    if (!open || typeof document === 'undefined') return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  // Capture-phase Escape so closing the Kartela modal never accidentally dismisses parent Lightbox
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [open, onClose])

  const countsByCategory = useMemo(() => {
    const counts: Record<'tumu' | KastamonuCategory, number> = {
      tumu: KASTAMONU_DECORS.length,
      ahsap: 0,
      tas: 0,
      fantezi: 0,
      duz: 0,
    }
    for (const d of KASTAMONU_DECORS) {
      counts[d.category] += 1
    }
    return counts
  }, [])

  const selectedDecor = useMemo(() => {
    if (!selectedCode) return null
    const upper = selectedCode.trim().toUpperCase()
    return KASTAMONU_DECORS.find((d) => d.code.toUpperCase() === upper) ?? null
  }, [selectedCode])

  const filteredDecors = useMemo(() => {
    const q = normalizeSearchText(query)
    return KASTAMONU_DECORS.filter((decor) => {
      if (activeTab !== 'tumu' && decor.category !== activeTab) return false
      if (!q) return true
      const haystack = normalizeSearchText(
        `${decor.code} ${decor.name} ${decor.surface} ${decor.categoryLabel} ${decor.series}`
      )
      return haystack.includes(q)
    })
  }, [activeTab, query])

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Kastamonu Entegre Vision Kartela 2026 ve Vision Fantasy Colors"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: EASE }}
      onClick={onClose}
      className="h-dvh-safe fixed inset-0 z-[140] flex items-center justify-center bg-[#090807]/90 p-0 text-white backdrop-blur-xl sm:p-5 lg:p-8"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.985 }}
        transition={{ duration: 0.26, ease: EASE }}
        className="flex h-full max-h-full w-full max-w-6xl flex-col overflow-hidden border border-white/15 bg-[#100F0E] shadow-[0_36px_110px_rgba(0,0,0,0.8)] sm:max-h-[90vh]"
      >
        {/* Top Architectural Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 bg-[#0C0B0A] px-5 pb-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-7 sm:py-5">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C5A072]">
              <span className="inline-flex items-center gap-1.5">
                <SwatchBook className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>KASTAMONU ENTEGRE · RESMİ DİJİTAL KARTELA</span>
              </span>
              <span className="hidden text-white/25 sm:inline">|</span>
              <span className="hidden text-stone-400 sm:inline">
                {KASTAMONU_DECORS.length} ÖZGÜN DEKOR
              </span>
            </div>

            <h3 className="mt-1.5 font-display text-2xl font-medium leading-tight text-white sm:text-3xl">
              Vision Kartela 2026 &amp;{' '}
              <span className="italic text-[#C5A072]">Fantasy Colors</span>
            </h3>

            {pieceTitle ? (
              <p className="mt-1 truncate text-xs text-stone-400">
                Seçili parça: <span className="font-medium text-stone-200">{pieceTitle}</span>
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Kastamonu kartela penceresini kapat"
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 border border-white/20 bg-white/5 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:border-[#C5A072] hover:bg-[#C5A072] hover:text-[#100F0E]"
          >
            <X className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Kapat</span>
            <span className="hidden border-l border-current/25 pl-2 text-[10px] opacity-75 md:inline">
              ESC
            </span>
          </button>
        </div>

        {/* Category Filter Tabs + Instant Search Bar */}
        <div className="shrink-0 space-y-3 border-b border-white/10 bg-[#141312] px-5 py-3.5 sm:px-7 sm:py-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Kastamonu kartela kategorileri"
              className="flex min-w-0 items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'tumu'}
                onClick={() => setActiveTab('tumu')}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.11em] transition-colors xl:px-3 xl:text-[10.5px] xl:tracking-[0.12em] ${
                  activeTab === 'tumu'
                    ? 'border-[#C5A072] bg-[#C5A072] text-[#100F0E]'
                    : 'border-white/15 bg-white/[0.04] text-stone-300 hover:border-white/35 hover:text-white'
                }`}
              >
                <span>Tümü</span>
                <span className="font-display text-sm italic leading-none tabular-nums opacity-85">
                  {countsByCategory.tumu}
                </span>
              </button>

              {KASTAMONU_CATEGORIES.map((cat) => {
                const isSelected = activeTab === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(cat.id)}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.11em] transition-colors xl:px-3 xl:text-[10.5px] xl:tracking-[0.12em] ${
                      isSelected
                        ? 'border-[#C5A072] bg-[#C5A072] text-[#100F0E]'
                        : 'border-white/15 bg-white/[0.04] text-stone-300 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="font-display text-sm italic leading-none tabular-nums opacity-85">
                      {countsByCategory[cat.id]}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="relative w-full shrink-0 lg:w-60 xl:w-64">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C5A072]"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Kod veya renk ara (örn. F342, Monet, Kaşmir)"
                aria-label="Kastamonu dekor kodu veya adı ara"
                className="block w-full border border-white/18 bg-[#0C0B0A] py-2 pl-9 pr-8 text-sm text-white placeholder:text-stone-500 focus:border-[#C5A072] focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    searchInputRef.current?.focus()
                  }}
                  aria-label="Aramayı temizle"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer p-0.5 text-stone-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          </div>

          {selectedDecor ? (
            <div className="flex flex-wrap items-center justify-between gap-3 border border-[#C5A072]/45 bg-[#C5A072]/10 px-3.5 py-2 text-xs">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={selectedDecor.image}
                  alt={`${selectedDecor.code} ${selectedDecor.name}`}
                  width={36}
                  height={36}
                  className="h-9 w-9 shrink-0 border border-white/25 object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-medium text-white">
                    <span className="font-mono text-[#F4E4C8]">{selectedDecor.code}</span> ·{' '}
                    {selectedDecor.name}
                  </p>
                  <p className="truncate text-[11px] text-stone-300">
                    {selectedDecor.surface} · {selectedDecor.series}
                  </p>
                </div>
              </div>
              {onClearSelection ? (
                <button
                  type="button"
                  onClick={onClearSelection}
                  className="cursor-pointer whitespace-nowrap text-[10.5px] font-semibold uppercase tracking-[0.14em] text-stone-300 underline underline-offset-4 hover:text-white"
                >
                  Seçimi Kaldır
                </button>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Scrollable 80-Texture Swatch Grid */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7">
          {filteredDecors.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="font-display text-2xl text-stone-200">
                “{query}” için eşleşen dekor bulunamadı.
              </p>
              <p className="mt-2 text-xs text-stone-400">
                Farklı bir kod (örn. A690, F342, D218) veya kategori seçerek tüm 80 rengi
                inceleyebilirsiniz.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setActiveTab('tumu')
                }}
                className="mt-4 cursor-pointer border border-[#C5A072] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4E4C8] hover:bg-[#C5A072] hover:text-[#100F0E]"
              >
                Tüm 80 Dekoru Göster
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filteredDecors.map((decor) => {
                const isSelected = selectedDecor?.code === decor.code
                return (
                  <button
                    key={decor.code}
                    type="button"
                    onClick={() => {
                      onSelect(decor)
                      onClose()
                    }}
                    aria-pressed={isSelected}
                    className={`group relative flex cursor-pointer flex-col overflow-hidden border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#C5A072] ${
                      isSelected
                        ? 'border-[#C5A072] bg-[#1C1A17] shadow-[0_0_24px_rgba(197,160,114,0.28)]'
                        : 'border-white/12 bg-[#161514] hover:border-[#C5A072]/75 hover:bg-[#1B1917]'
                    }`}
                  >
                    {/* Real 160x160 Kastamonu Entegre Texture Tile */}
                    <div
                      className="relative h-0 w-full pb-[100%] overflow-hidden"
                      style={{ backgroundColor: decor.hex }}
                    >
                      <img
                        src={decor.image}
                        alt={`Kastamonu Entegre ${decor.code} ${decor.name} (${decor.surface})`}
                        width={160}
                        height={160}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {decor.isNew ? (
                        <span className="absolute left-2 top-2 border border-[#C5A072]/70 bg-[#100F0E]/88 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F4E4C8]">
                          2026
                        </span>
                      ) : null}

                      {isSelected ? (
                        <span className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center border border-[#F7E8CE] bg-[#C5A072] text-[#100F0E]">
                          <Check className="h-3.5 w-3.5 stroke-[2.6]" aria-hidden="true" />
                        </span>
                      ) : null}
                    </div>

                    {/* Crisp Technical Decor Metadata */}
                    <div className="flex flex-1 flex-col justify-between gap-1 p-2.5 sm:p-3">
                      <div>
                        <div className="flex items-baseline justify-between gap-1.5">
                          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#C5A072]">
                            {decor.code}
                          </span>
                          <span className="truncate text-[9.5px] uppercase tracking-[0.1em] text-stone-400">
                            {decor.surface}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs font-medium text-white group-hover:text-[#F4E4C8]">
                          {decor.name}
                        </p>
                      </div>
                      <p className="truncate text-[9.5px] text-stone-500">{decor.series}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0C0B0A] px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-[11px] text-stone-400 sm:px-7 sm:py-3.5">
          <span>
            Gösterilen:{' '}
            <strong className="font-semibold text-white tabular-nums">
              {filteredDecors.length}
            </strong>{' '}
            / {KASTAMONU_DECORS.length} Kastamonu Entegre Dekoru
          </span>
          <span className="text-[10.5px] text-stone-400">
            Seçtiğiniz kartela kodu WhatsApp ve teklif formuna otomatik eklenir.
          </span>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  )
}

export default KastamonuPaletteModal
