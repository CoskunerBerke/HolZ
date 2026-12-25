import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Layers,
  Maximize2,
  MessageCircle,
  Palette,
  Phone,
  Plus,
  RotateCcw,
  Ruler,
  SwatchBook,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { SITE_INFO } from '../data/siteData'
import {
  DEMO_ROOMS,
  type DemoRoom,
  type RoomAngle,
  type RoomHotspot,
  type RoomSwatch,
} from '../data/rooms'
import {
  KASTAMONU_DECORS,
  getRecommendedKastamonuDecors,
  type KastamonuDecor,
} from '../data/kastamonuKartela'
import {
  buildWhatsAppUrl,
  getRoomImageSrcSet,
  getRoomImageVariant,
  type SelectedQuoteItem,
} from '../lib/roomImages'
import { getFinishVisualLayers } from '../lib/visualFinishPreview'
import type { InquiryAttachmentPayload } from '../App'
import { KastamonuPaletteModal } from './KastamonuPaletteModal'
import {
  BlurRevealText,
  BorderBeam,
  ContainerScrollStage,
  FloatingRoomDock,
  HoverRoomTrailIndex,
  MagneticButton,
  SpotlightCard,
  type FloatingRoomDockItem,
  type HoverRoomTrailItem,
} from './effects'

export interface InteractiveRoomsExplorerProps {
  onRequestBespoke: (prefillMessage: string, extra?: InquiryAttachmentPayload) => void
  externalRoomIndex?: number
  externalAngleIndex?: number
  externalAngleVersion?: number
  onRoomChange?: (index: number) => void
  selectedQuoteItems?: SelectedQuoteItem[]
  onAddQuoteItem?: (item: SelectedQuoteItem) => void
  /** Geriye uyumlu opsiyonel prop (externalRoomIndex önceliklidir) */
  activeRoomIndex?: number
  /** Geriye uyumlu opsiyonel prop */
  onActiveRoomChange?: (index: number) => void
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return false
  const r = parseInt(clean.slice(0, 2), 16)
  const g = parseInt(clean.slice(2, 4), 16)
  const b = parseInt(clean.slice(4, 6), 16)
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.62
}

function getAngleCaption(angle: RoomAngle | undefined): string | undefined {
  const text = angle?.caption?.trim()
  return text && text.length > 0 ? text : undefined
}

function buildBespokeMessage(
  room: DemoRoom,
  hotspot: RoomHotspot,
  selectedSwatch: RoomSwatch | null,
  selectedKastamonu: KastamonuDecor | null = null
): string {
  const swatchPart = selectedSwatch
    ? `, seçilen kumaş/malzeme tonu: ${selectedSwatch.name} (${selectedSwatch.material})`
    : ''
  const kartelaPart = selectedKastamonu
    ? `, Kastamonu Vision Kartela seçimi: ${selectedKastamonu.code} ${selectedKastamonu.name} (${selectedKastamonu.surface})`
    : ''
  return `Oda ${room.number} (${room.title}) içindeki "${hotspot.name}" parçasını (örnek ölçü: ${hotspot.dimensionsCm}${swatchPart}${kartelaPart}) kendi evimin ölçüsüne ve renk tercihime göre Ankara Siteler atölyenizde sıfırdan ürettirmek istiyorum.`
}

interface DetailCardBodyProps {
  room: DemoRoom
  hotspot: RoomHotspot
  hotspotIndex: number
  totalHotspots: number
  selectedSwatchIndex: number
  onSelectSwatch: (index: number) => void
  selectedKastamonu: KastamonuDecor | null
  onSelectKastamonu: (decor: KastamonuDecor | null) => void
  onOpenKastamonuModal: () => void
  onSelectSibling: (delta: number) => void
  onRequestBespoke: () => void
  onAddToQuoteList?: () => void
  isInQuoteList?: boolean
  quoteListCount?: number
  onClose: () => void
}

function HotspotDetailCard({
  room,
  hotspot,
  hotspotIndex,
  totalHotspots,
  selectedSwatchIndex,
  onSelectSwatch,
  selectedKastamonu,
  onSelectKastamonu,
  onOpenKastamonuModal,
  onSelectSibling,
  onRequestBespoke,
  onAddToQuoteList,
  isInQuoteList = false,
  quoteListCount = 0,
  onClose,
}: DetailCardBodyProps) {
  const swatches = hotspot.swatches ?? []
  const safeSwatchIdx =
    swatches.length > 0 ? clamp(selectedSwatchIndex, 0, swatches.length - 1) : 0
  const activeSwatch: RoomSwatch | null = swatches[safeSwatchIdx] ?? null
  const recommendedDecors = useMemo(
    () => getRecommendedKastamonuDecors(hotspot.category).slice(0, 6),
    [hotspot.category]
  )
  const whatsappItemHref = buildWhatsAppUrl(
    buildBespokeMessage(room, hotspot, activeSwatch, selectedKastamonu)
  )
  const accentHex = selectedKastamonu?.hex ?? activeSwatch?.hex

  return (
    <div
      className="relative overflow-hidden border border-white/18 bg-[#121110]/94 text-white shadow-[0_28px_72px_rgba(0,0,0,0.62)] backdrop-blur-xl"
    >
      <BorderBeam duration={5.5} colorFrom="#C5A072" colorTo="#F7E8CE" borderWidth={2} />

      {/* Subtle live swatch accent hairline at top edge */}
      {accentHex ? (
        <div
          aria-hidden="true"
          className="h-[2px] w-full transition-colors duration-300"
          style={{
            background: `linear-gradient(90deg, #C5A072 0%, ${accentHex} 52%, rgba(197,160,114,0.35) 100%)`,
          }}
        />
      ) : null}

      <div className="relative z-10 p-5 sm:p-5">
        {/* Top editorial meta + piece switcher + close */}
        <div className="flex items-center justify-between gap-2 border-b border-white/12 pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-[1px] w-3.5 shrink-0 bg-[#C5A072]" aria-hidden="true" />
            <span className="truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A072] sm:text-[9.5px] sm:tracking-[0.18em]">
              <span className="sm:hidden">ODA {room.number} · ÖZEL ÖLÇÜ</span>
              <span className="hidden sm:inline">ODA {room.number} · ÖRNEK İŞÇİLİK · ÖLÇÜNÜZE ÖZEL</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => onSelectSibling(-1)}
              aria-label="Önceki mobilya parçası"
              className="inline-flex h-7 w-7 items-center justify-center border border-white/15 bg-white/5 text-stone-300 transition-colors hover:border-[#C5A072] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="px-1 text-[10px] font-medium tabular-nums text-stone-300">
              {String(hotspotIndex + 1).padStart(2, '0')} / {String(totalHotspots).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => onSelectSibling(1)}
              aria-label="Sonraki mobilya parçası"
              className="inline-flex h-7 w-7 items-center justify-center border border-white/15 bg-white/5 text-stone-300 transition-colors hover:border-[#C5A072] hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Odaya geri dön"
              className="ml-0.5 inline-flex h-7 w-7 items-center justify-center border border-white/15 bg-white/5 text-stone-300 transition-colors hover:border-white hover:bg-white hover:text-[#141413] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Piece title & category */}
        <div className="mt-2.5 space-y-0.5">
          <p className="text-[10px] uppercase tracking-[0.18em] text-stone-400">
            Parça {hotspot.code} · {hotspot.category}
          </p>
          <h3 className="font-display text-xl font-medium leading-[1.1] tracking-tight text-white sm:text-[23px]">
            {hotspot.name}
          </h3>
        </div>

        {/* Interactive Material / Fabric Swatch Selector */}
        {swatches.length > 0 ? (
          <div className="mt-3 border-t border-white/12 pt-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-stone-400">
                <Palette className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" aria-hidden="true" />
                <span>Kumaş / Malzeme Tonu</span>
              </span>
              {activeSwatch ? (
                <span className="truncate text-[11px] font-medium text-[#F4E4C8]">
                  {activeSwatch.name}
                </span>
              ) : null}
            </div>

            <div
              role="radiogroup"
              aria-label="Özel üretim kumaş ve malzeme tonu seçimi"
              className="mt-2.5 grid grid-cols-2 gap-2 sm:mt-2 sm:grid-cols-4 sm:gap-1.5"
            >
              {swatches.map((swatch, idx) => {
                const isSelected = idx === safeSwatchIdx
                const lightTone = isLightHex(swatch.hex)
                return (
                  <button
                    key={`${hotspot.id}-swatch-${swatch.name}`}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={`${swatch.name} — ${swatch.material}`}
                    title={`${swatch.name} (${swatch.material})`}
                    onClick={() => onSelectSwatch(idx)}
                    className={`group relative flex w-full min-w-0 flex-col items-stretch gap-1.5 border p-2 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A072] sm:gap-1 sm:p-1.5 ${
                      isSelected
                        ? 'border-[#C5A072] bg-white/10 shadow-[0_0_16px_rgba(197,160,114,0.22)]'
                        : 'border-white/12 bg-white/[0.03] hover:border-white/35 hover:bg-white/[0.06]'
                    }`}
                  >
                    <span
                      className="relative flex h-5 w-full items-center justify-center border border-white/20"
                      style={{ backgroundColor: swatch.hex }}
                    >
                      {isSelected ? (
                        <Check
                          className={`h-3 w-3 stroke-[2.6] ${
                            lightTone ? 'text-[#141413]' : 'text-white'
                          }`}
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                    <span
                      className={`block w-full truncate text-[10.5px] leading-tight sm:text-[9.5px] ${
                        isSelected
                          ? 'font-medium text-white'
                          : 'text-stone-400 group-hover:text-stone-200'
                      }`}
                    >
                      {swatch.name}
                    </span>
                  </button>
                )
              })}
            </div>

            {activeSwatch ? (
              <p className="mt-1.5 text-[10.5px] text-stone-400">
                Seçilen doku:{' '}
                <span className="text-stone-200">{activeSwatch.material}</span> — teklife
                otomatik eklenir.
              </p>
            ) : null}
          </div>
        ) : null}

        {/* Official Kastamonu Entegre Vision 2026 & Fantasy Colors Real Texture Swatches */}
        <div className="mt-3 border-t border-white/12 pt-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.15em] text-stone-400">
              <SwatchBook className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" aria-hidden="true" />
              <span>Kastamonu Vision Kartelası</span>
            </span>
            {selectedKastamonu ? (
              <span className="truncate text-[10.5px] font-medium text-[#F4E4C8]">
                {selectedKastamonu.code} · {selectedKastamonu.name}
              </span>
            ) : (
              <span className="text-[10px] text-stone-400 tabular-nums">
                {KASTAMONU_DECORS.length} Renk
              </span>
            )}
          </div>

          {selectedKastamonu ? (
            <div className="mt-2 flex items-center justify-between gap-2.5 border border-[#C5A072]/70 bg-[#C5A072]/14 px-2.5 py-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src={selectedKastamonu.image}
                  alt={`${selectedKastamonu.code} ${selectedKastamonu.name}`}
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 border border-[#F4E4C8]/45 object-cover shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
                />
                <div className="min-w-0">
                  <p className="truncate text-[11.5px] font-medium text-white">
                    <span className="font-mono text-[#F4E4C8]">{selectedKastamonu.code}</span>{' '}
                    {selectedKastamonu.name}
                  </p>
                  <p className="truncate text-[9.5px] text-stone-300">
                    {selectedKastamonu.surface} · {selectedKastamonu.series}
                  </p>
                  <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#C5A072]">
                    Görsel önizleme aktif
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectKastamonu(null)}
                aria-label="Kastamonu kartela seçimini temizle"
                className="shrink-0 cursor-pointer p-1 text-stone-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : null}

          <div
            role="group"
            aria-label="Önerilen Kastamonu Entegre Vision 2026 dekorları"
            className="mt-2 grid grid-cols-3 gap-1.5 sm:grid-cols-6"
          >
            {recommendedDecors.map((decor) => {
              const isPicked = selectedKastamonu?.code === decor.code
              return (
                <button
                  key={decor.code}
                  type="button"
                  onClick={() => onSelectKastamonu(isPicked ? null : decor)}
                  aria-pressed={isPicked}
                  title={`${decor.code} ${decor.name} (${decor.surface})`}
                  className={`group relative flex cursor-pointer flex-col overflow-hidden border text-left transition-all ${
                    isPicked
                      ? 'border-[#C5A072] bg-white/10 shadow-[0_0_14px_rgba(197,160,114,0.28)]'
                      : 'border-white/15 bg-white/[0.03] hover:border-[#C5A072]/75'
                  }`}
                >
                  <span
                    className="relative block h-8 w-full overflow-hidden"
                    style={{ backgroundColor: decor.hex }}
                  >
                    <img
                      src={decor.image}
                      alt={`${decor.code} ${decor.name}`}
                      width={160}
                      height={160}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {isPicked ? (
                      <span className="absolute right-0.5 top-0.5 inline-flex h-3.5 w-3.5 items-center justify-center bg-[#C5A072] text-[#100F0E]">
                        <Check className="h-2.5 w-2.5 stroke-[2.8]" aria-hidden="true" />
                      </span>
                    ) : null}
                  </span>
                  <span className="block truncate px-1 py-0.5 text-center font-mono text-[8.5px] font-medium text-stone-300 group-hover:text-white">
                    {decor.code}
                  </span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={onOpenKastamonuModal}
            className="mt-2 inline-flex w-full cursor-pointer items-center justify-between gap-2 border border-[#C5A072]/55 bg-white/[0.04] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#F4E4C8] transition-colors hover:border-[#C5A072] hover:bg-[#C5A072] hover:text-[#100F0E]"
          >
            <span className="inline-flex items-center gap-1.5">
              <SwatchBook className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Kastamonu Vision Kartelası ({KASTAMONU_DECORS.length} Renk)</span>
            </span>
            <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Architectural specification ledger */}
        <dl className="mt-3 divide-y divide-white/10 border-y border-white/10 text-xs">
          <div className="py-2">
            <dt className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-stone-400">
              <Ruler className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" aria-hidden="true" />
              <span>Örnek Ölçü</span>
            </dt>
            <dd className="mt-0.5 font-medium text-white tabular-nums">{hotspot.dimensionsCm}</dd>
            <dd className="text-[10.5px] text-stone-400">
              Evinizin santimetresine göre birebir uyarlanır
            </dd>
          </div>

          <div className="py-2">
            <dt className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-stone-400">
              <Layers className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" aria-hidden="true" />
              <span>Malzeme &amp; İşçilik</span>
            </dt>
            <dd className="mt-0.5 leading-snug text-stone-200">{hotspot.materials}</dd>
          </div>

          <div className="flex items-end justify-between gap-3 py-2">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-stone-400">
                Üretim Modeli
              </dt>
              <dd className="mt-0.5 text-[12px] font-medium text-[#F4E4C8]">
                Ölçünüze Özel Atölye Üretimi
              </dd>
            </div>
            <div className="text-right">
              <dt className="flex items-center justify-end gap-1 text-[9.5px] uppercase tracking-[0.14em] text-stone-400">
                <Clock className="h-3 w-3 shrink-0 text-[#C5A072]" aria-hidden="true" />
                <span>Teslim</span>
              </dt>
              <dd className="mt-0.5 text-[11.5px] font-medium text-stone-200 tabular-nums">
                {hotspot.leadTime}
              </dd>
            </div>
          </div>

          <div className="py-2">
            <dt className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-stone-400">
              <Phone className="h-3 w-3 shrink-0 text-[#C5A072]" aria-hidden="true" />
              <span>Fiyat Bilgisi</span>
            </dt>
            <dd className="mt-0.5 text-[11.5px] text-stone-200">
              Ölçü ve kumaşa göre yalnızca bayimizden paylaşılır.
            </dd>
          </div>
        </dl>

        {/* Actions: Direct Dealer Call + WhatsApp + Multi-Piece Quote List + Wide Angle */}
        <div className="mt-3.5 flex flex-col gap-2">
          <MagneticButton
            href={SITE_INFO.phoneHref}
            variant="custom"
            shimmer
            className="w-full justify-center border border-[#C5A072] bg-[#C5A072] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141413] transition-colors hover:bg-[#D8B88A]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" />
            <span className="whitespace-nowrap">Bayiyi Ara · {SITE_INFO.phoneCompact}</span>
          </MagneticButton>

          <a
            href={whatsappItemHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 border border-white/25 bg-white/[0.06] px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#C5A072] hover:bg-white/10"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
            <span>WhatsApp ile Bilgi Al</span>
            <ArrowRight className="h-3 w-3 shrink-0 text-[#C5A072]" />
          </a>

          <div className="grid grid-cols-2 gap-2">
            {onAddToQuoteList ? (
              <button
                type="button"
                onClick={onAddToQuoteList}
                className={`inline-flex w-full items-center justify-center gap-1.5 border px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  isInQuoteList
                    ? 'border-[#C5A072] bg-[#C5A072]/15 text-[#F4E4C8]'
                    : 'border-white/20 bg-white/5 text-stone-100 hover:border-[#C5A072] hover:text-white'
                }`}
              >
                {isInQuoteList ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
                ) : (
                  <Plus className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
                )}
                <span className="truncate">
                  {isInQuoteList
                    ? `Listede (${quoteListCount})`
                    : 'Listeye Ekle'}
                </span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={onRequestBespoke}
              className={`${
                onAddToQuoteList ? '' : 'col-span-2'
              } inline-flex w-full items-center justify-center gap-1.5 border border-white/20 bg-white/5 px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-100 transition-colors hover:border-[#C5A072] hover:bg-white/10 hover:text-white cursor-pointer`}
            >
              <span className="truncate">Forma Aktar</span>
              <ArrowRight className="h-3 w-3 shrink-0 text-[#C5A072]" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex w-full items-center justify-center gap-2 border border-white/12 bg-transparent px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-stone-300 transition-colors hover:border-white/35 hover:text-white cursor-pointer"
          >
            <ZoomOut className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
            <span>Odaya Geri Dön (Geniş Açı)</span>
          </button>
        </div>
      </div>
    </div>
  )
}

interface RoomLightboxModalProps {
  room: DemoRoom
  angleIndex: number
  onSelectAngle: (index: number) => void
  onStepAngle: (delta: number) => void
  onClose: () => void
}

function RoomLightboxModal({
  room,
  angleIndex,
  onSelectAngle,
  onStepAngle,
  onClose,
}: RoomLightboxModalProps) {
  const safeAngleIdx =
    room.angles.length > 0 ? clamp(angleIndex, 0, room.angles.length - 1) : 0
  const angle = room.angles[safeAngleIdx] ?? room.angles[0]
  const angleCaption = getAngleCaption(angle) ?? room.subtitle
  const hasMultipleAngles = room.angles.length > 1

  // Lock body scroll while gallery lightbox is active
  useEffect(() => {
    if (typeof document === 'undefined') return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  // Keyboard navigation inside lightbox: Escape closes, Left/Right cycles real room angles
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowRight' && hasMultipleAngles) {
        e.preventDefault()
        onStepAngle(1)
      } else if (e.key === 'ArrowLeft' && hasMultipleAngles) {
        e.preventDefault()
        onStepAngle(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [hasMultipleAngles, onClose, onStepAngle])

  if (typeof document === 'undefined') return null

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Oda ${room.number} ${room.title} — 2.5K Tam Ekran Galeri`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClose}
      className="h-dvh-safe fixed inset-0 z-[120] flex w-full flex-col justify-between overflow-hidden bg-[#090807]/96 text-white backdrop-blur-xl"
    >
      {/* Lightbox Architectural Header */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#0D0C0B]/90 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-7 sm:py-4"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#C5A072]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#C5A072]" aria-hidden="true" />
              <span>ANKARA SİTELER · GERÇEK SHOWROOM ÇEKİMİ</span>
            </span>
            <span className="hidden text-white/25 sm:inline">|</span>
            <span className="hidden text-stone-400 sm:inline">2560 × 1600 RETİNA</span>
          </div>
          <div className="mt-1 flex min-w-0 items-baseline gap-2.5">
            <h3 className="truncate font-display text-lg font-medium text-white sm:text-2xl">
              Oda {room.number} — {room.title}
            </h3>
            {angle ? (
              <span className="hidden shrink-0 text-xs text-stone-400 md:inline">
                · {angle.label}
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {hasMultipleAngles ? (
            <span className="hidden border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium tabular-nums tracking-[0.14em] text-stone-300 sm:inline-block">
              {String(safeAngleIdx + 1).padStart(2, '0')} /{' '}
              {String(room.angles.length).padStart(2, '0')}
            </span>
          ) : null}

          <button
            type="button"
            onClick={onClose}
            aria-label="Tam ekran galeriyi kapat"
            className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:border-[#C5A072] hover:bg-[#C5A072] hover:text-[#100F0E] cursor-pointer"
          >
            <X className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Kapat</span>
            <span className="hidden border-l border-current/25 pl-2 text-[10px] opacity-75 md:inline">
              ESC
            </span>
          </button>
        </div>
      </div>

      {/* Main 2.5K Gallery Canvas */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 sm:px-14 sm:py-6">
        {hasMultipleAngles ? (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onStepAngle(-1)
              }}
              aria-label="Önceki oda açısı"
              className="absolute left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 bg-[#121110]/85 text-white backdrop-blur-md transition-colors hover:border-[#C5A072] hover:bg-[#C5A072] hover:text-[#100F0E] sm:inline-flex cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onStepAngle(1)
              }}
              aria-label="Sonraki oda açısı"
              className="absolute right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 bg-[#121110]/85 text-white backdrop-blur-md transition-colors hover:border-[#C5A072] hover:bg-[#C5A072] hover:text-[#100F0E] sm:inline-flex cursor-pointer"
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
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex max-h-full max-w-full flex-col items-center"
        >
          {/* Museum Passe-Partout Photo Frame */}
          <div className="relative overflow-hidden border border-white/15 bg-[#0D0C0B] p-1.5 shadow-[0_32px_100px_rgba(0,0,0,0.75)] sm:p-2.5">
            {/* Precision bronze corner reticles */}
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
                key={angle?.image ?? room.mainImage}
                src={angle?.image ?? room.mainImage}
                alt={`Oda ${room.number} — ${room.title} (${angle?.label ?? 'Ana Açı'}) 2.5K Retina`}
                decoding="async"
                draggable={false}
                initial={{ opacity: 0, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="lightbox-img-bounds block w-auto max-w-[calc(100vw-2rem)] object-contain select-none sm:max-w-[min(86vw,1460px)]"
              />
            </AnimatePresence>
          </div>

          {/* Subtle Editorial Caption under Frame */}
          <p className="mt-3 max-w-2xl px-2 text-center text-xs leading-relaxed text-stone-300">
            <span className="font-medium text-[#F4E4C8]">{angle?.label ?? 'Ana Açı'}</span>
            <span className="mx-2 text-white/25">·</span>
            <span>{angleCaption}</span>
          </p>
        </motion.div>
      </div>

      {/* Bottom 3-Angle Visual Film Strip inside Lightbox */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="shrink-0 border-t border-white/10 bg-[#0D0C0B]/92 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-7 sm:py-3"
      >
        <div className="mx-auto flex max-w-2xl items-center justify-center gap-2 sm:gap-3">
          {hasMultipleAngles ? (
            <button
              type="button"
              onClick={() => onStepAngle(-1)}
              aria-label="Önceki açı"
              className="inline-flex h-10 w-9 shrink-0 items-center justify-center border border-white/15 bg-white/5 text-stone-200 transition-colors hover:border-[#C5A072] hover:text-white sm:hidden cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          ) : null}

          <div
            className={`grid min-w-0 flex-1 gap-2 sm:flex sm:flex-none sm:items-center sm:justify-center sm:gap-3 ${
              room.angles.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {room.angles.map((item, idx) => {
              const isSelected = idx === safeAngleIdx
              return (
                <button
                  key={`lb-${item.id}`}
                  type="button"
                  onClick={() => onSelectAngle(idx)}
                  aria-pressed={isSelected}
                  className={`group relative block h-[56px] w-full min-w-0 appearance-none overflow-hidden border bg-[#141413] p-0 m-0 text-left transition-all duration-250 cursor-pointer min-[375px]:h-[64px] sm:h-[82px] sm:w-[132px] ${
                    isSelected
                      ? 'border-[#C5A072] shadow-[0_0_20px_rgba(197,160,114,0.28)]'
                      : 'border-white/15 opacity-60 hover:border-white/45 hover:opacity-100'
                  }`}
                >
                  <img
                    src={getRoomImageVariant(item.image, 320)}
                    alt={item.label}
                    decoding="async"
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 block bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                  />
                  <span className="pointer-events-none absolute left-1.5 top-1 z-10 font-display text-[11px] italic leading-none text-[#F4E4C8]">
                    0{idx + 1}
                  </span>
                  <span className="pointer-events-none absolute inset-x-1.5 bottom-1 z-10 block truncate text-[9.5px] font-medium uppercase tracking-[0.11em] text-white">
                    {idx === 0 ? 'Ana Açı' : `Açı 0${idx + 1}`}
                  </span>
                </button>
              )
            })}
          </div>

          {hasMultipleAngles ? (
            <button
              type="button"
              onClick={() => onStepAngle(1)}
              aria-label="Sonraki açı"
              className="inline-flex h-10 w-9 shrink-0 items-center justify-center border border-white/15 bg-white/5 text-stone-200 transition-colors hover:border-[#C5A072] hover:text-white sm:hidden cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>
    </motion.div>,
    document.body
  )
}

export function InteractiveRoomsExplorer({
  onRequestBespoke,
  externalRoomIndex,
  externalAngleIndex,
  externalAngleVersion = 0,
  onRoomChange,
  selectedQuoteItems = [],
  onAddQuoteItem,
  activeRoomIndex: legacyRoomIndex,
  onActiveRoomChange: legacyOnRoomChange,
}: InteractiveRoomsExplorerProps) {
  const [internalRoomIndex, setInternalRoomIndex] = useState(0)
  const [roomDirection, setRoomDirection] = useState<1 | -1>(1)
  const [activeAngleIndex, setActiveAngleIndex] = useState(0)
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null)
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null)
  const [selectedSwatchIndex, setSelectedSwatchIndex] = useState(0)
  const [selectedKastamonuDecor, setSelectedKastamonuDecor] = useState<KastamonuDecor | null>(null)
  const [visualPreviewEnabled, setVisualPreviewEnabled] = useState(true)
  const [kastamonuModalOpen, setKastamonuModalOpen] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [stageWidth, setStageWidth] = useState(1320)
  const [isDesktopLg, setIsDesktopLg] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  )

  const stageRef = useRef<HTMLDivElement | null>(null)
  const prevRoomIndexRef = useRef(0)

  const controlledRoomIndex =
    typeof externalRoomIndex === 'number' ? externalRoomIndex : legacyRoomIndex

  const totalRooms = DEMO_ROOMS.length
  const rawIndex =
    typeof controlledRoomIndex === 'number' ? controlledRoomIndex : internalRoomIndex
  const currentRoomIndex =
    totalRooms > 0 ? ((rawIndex % totalRooms) + totalRooms) % totalRooms : 0
  const room = DEMO_ROOMS[currentRoomIndex] ?? DEMO_ROOMS[0]

  // Track room switch direction + honor gallery-requested angle cleanly
  useEffect(() => {
    const prev = prevRoomIndexRef.current
    if (prev !== currentRoomIndex) {
      const forwardDist = (currentRoomIndex - prev + totalRooms) % totalRooms
      const backwardDist = (prev - currentRoomIndex + totalRooms) % totalRooms
      setRoomDirection(forwardDist <= backwardDist ? 1 : -1)
      prevRoomIndexRef.current = currentRoomIndex
    }
    setActiveHotspotId(null)
    setHoveredHotspotId(null)
    const targetAngle =
      typeof externalAngleIndex === 'number' &&
      externalAngleIndex >= 0 &&
      externalAngleIndex < room.angles.length
        ? externalAngleIndex
        : 0
    setActiveAngleIndex(targetAngle)
    setSelectedSwatchIndex(0)
    setSelectedKastamonuDecor(null)
    setVisualPreviewEnabled(true)
    setKastamonuModalOpen(false)
    setLightboxOpen(false)
  }, [currentRoomIndex, externalAngleIndex, externalAngleVersion, room.angles.length, totalRooms])

  // Sync swatch to each piece's real photo default (defaultSwatchIndex) when switching hotspot
  useEffect(() => {
    setSelectedKastamonuDecor(null)
    setVisualPreviewEnabled(true)
    if (!activeHotspotId) {
      setSelectedSwatchIndex(0)
      return
    }
    const found = room.hotspots.find((h) => h.id === activeHotspotId)
    const defIdx = found?.defaultSwatchIndex ?? 0
    setSelectedSwatchIndex(clamp(defIdx, 0, Math.max(0, (found?.swatches?.length ?? 1) - 1)))
  }, [activeHotspotId, room.hotspots])

  // Track lg breakpoint cleanly
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mqLg = window.matchMedia('(min-width: 1024px)')
    const sync = () => {
      setIsDesktopLg(mqLg.matches)
    }
    sync()
    mqLg.addEventListener('change', sync)
    return () => {
      mqLg.removeEventListener('change', sync)
    }
  }, [])

  // Measure unscaled layout width of stage so SVG leader line lands flush on the card border
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const measure = () => {
      const w = el.offsetWidth
      if (w > 0) setStageWidth((prev) => (prev === w ? prev : w))
    }
    measure()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure, { passive: true })
      return () => window.removeEventListener('resize', measure)
    }
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Gently preload ONLY current room's viewport-matched angles when user switches rooms (no 5.37 MB cold-start burst!)
  useEffect(() => {
    if (typeof window === 'undefined' || totalRooms === 0) return
    const targetW: 960 | 1600 = window.innerWidth < 1024 ? 960 : 1600
    const timer = window.setTimeout(() => {
      room.angles.slice(1).forEach((a) => {
        const img = new Image()
        img.src = getRoomImageVariant(a.image, targetW)
      })
    }, 1800)
    return () => window.clearTimeout(timer)
  }, [currentRoomIndex, room, totalRooms])

  const selectRoom = useCallback(
    (index: number) => {
      if (totalRooms === 0) return
      const next = ((index % totalRooms) + totalRooms) % totalRooms
      const forwardDist = (next - currentRoomIndex + totalRooms) % totalRooms
      const backwardDist = (currentRoomIndex - next + totalRooms) % totalRooms
      setRoomDirection(forwardDist <= backwardDist ? 1 : -1)
      setActiveHotspotId(null)
      setHoveredHotspotId(null)
      setActiveAngleIndex(0)
      setSelectedSwatchIndex(0)
      if (typeof controlledRoomIndex !== 'number') {
        setInternalRoomIndex(next)
      }
      onRoomChange?.(next)
      legacyOnRoomChange?.(next)
    },
    [controlledRoomIndex, currentRoomIndex, legacyOnRoomChange, onRoomChange, totalRooms]
  )

  const selectAngle = useCallback(
    (idx: number) => {
      if (room.angles.length === 0) return
      const next = clamp(idx, 0, room.angles.length - 1)
      setRoomDirection(next >= activeAngleIndex ? 1 : -1)
      setActiveHotspotId(null)
      setHoveredHotspotId(null)
      setActiveAngleIndex(next)
    },
    [activeAngleIndex, room.angles.length]
  )

  const stepAngle = useCallback(
    (delta: number) => {
      if (room.angles.length === 0) return
      const next = (activeAngleIndex + delta + room.angles.length) % room.angles.length
      setRoomDirection(delta >= 0 ? 1 : -1)
      setActiveHotspotId(null)
      setHoveredHotspotId(null)
      setActiveAngleIndex(next)
    },
    [activeAngleIndex, room.angles.length]
  )

  const handleSelectFromTrail = useCallback(
    (_roomId: string, index: number) => {
      selectRoom(index)
      stageRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    },
    [selectRoom]
  )

  const activeHotspotIndex = useMemo(() => {
    if (!activeHotspotId) return -1
    return room.hotspots.findIndex((h) => h.id === activeHotspotId)
  }, [activeHotspotId, room.hotspots])

  const activeHotspot: RoomHotspot | null =
    activeHotspotIndex >= 0 ? room.hotspots[activeHotspotIndex] : null

  const hoveredHotspot: RoomHotspot | null = useMemo(() => {
    if (!hoveredHotspotId || activeHotspot) return null
    return room.hotspots.find((h) => h.id === hoveredHotspotId) ?? null
  }, [activeHotspot, hoveredHotspotId, room.hotspots])

  const selectHotspot = useCallback((hotspot: RoomHotspot, scrollToStage = false) => {
    setActiveAngleIndex(0)
    setActiveHotspotId((prev) => (prev === hotspot.id ? null : hotspot.id))
    setHoveredHotspotId(null)
    setSelectedSwatchIndex(
      clamp(hotspot.defaultSwatchIndex ?? 0, 0, Math.max(0, (hotspot.swatches?.length ?? 1) - 1))
    )
    if (scrollToStage && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect()
      if (rect.top < 72 || rect.bottom > window.innerHeight) {
        stageRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })
      }
    }
  }, [])

  const stepHotspot = useCallback(
    (delta: number) => {
      if (room.hotspots.length === 0) return
      const base = activeHotspotIndex >= 0 ? activeHotspotIndex : 0
      const nextIdx = (base + delta + room.hotspots.length) % room.hotspots.length
      const nextHotspot = room.hotspots[nextIdx]
      setActiveAngleIndex(0)
      setSelectedSwatchIndex(
        clamp(nextHotspot.defaultSwatchIndex ?? 0, 0, Math.max(0, (nextHotspot.swatches?.length ?? 1) - 1))
      )
      setActiveHotspotId(nextHotspot.id)
    },
    [activeHotspotIndex, room.hotspots]
  )

  // Keyboard navigation when zoomed (paused when Lightbox or Kartela modal owns keyboard shortcuts)
  useEffect(() => {
    if (!activeHotspot || lightboxOpen || kastamonuModalOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return
      if (e.key === 'Escape') {
        e.preventDefault()
        setActiveHotspotId(null)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        stepHotspot(1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        stepHotspot(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeHotspot, kastamonuModalOpen, lightboxOpen, stepHotspot])

  const dockItems: FloatingRoomDockItem[] = useMemo(
    () =>
      DEMO_ROOMS.map((r) => ({
        id: r.id,
        number: r.number,
        label: r.shortTitle,
        subtitle: `${r.hotspots.length} parça`,
      })),
    []
  )

  const trailItems: HoverRoomTrailItem[] = useMemo(
    () =>
      DEMO_ROOMS.map((r) => ({
        id: r.id,
        number: r.number,
        title: r.title,
        styleTag: r.styleTag,
        areaEstimate: r.areaEstimate,
        pieceCount: r.hotspots.length,
        previewImage: r.mainImage,
      })),
    []
  )

  const currentAngle = room.angles[activeAngleIndex] ?? room.angles[0]
  const currentAngleCaption = getAngleCaption(currentAngle)
  const activeImageSrc = activeHotspot ? room.mainImage : (currentAngle?.image ?? room.mainImage)
  const isMainAngle = activeAngleIndex === 0 || Boolean(activeHotspot)

  // Mathematically clamped Framer Motion camera zoom + ±1.4% live mouse parallax margin:
  // Translate is applied AFTER scale in Framer Motion, so max bleed = ((s - 1) / 2) * 100.
  // Subtracting parallaxMargin (1.65% > 1.4% max mouse shift) guarantees ZERO black edge gaps
  // on every room and every corner hotspot even at full pointer deflection.
  const zoomGeometry = useMemo(() => {
    if (!activeHotspot) {
      return {
        scale: 1,
        tx: 0,
        ty: 0,
        projX: 50,
        projY: 50,
      }
    }
    const s = clamp(activeHotspot.zoomScale || 2.1, 1.95, 2.4)
    const parallaxMargin = 1.65
    const safeMaxShift = Math.max(0, ((s - 1) / 2) * 100 - parallaxMargin)
    // On lg+ desktop, place zoomed furniture in opposite third from the floating BorderBeam card
    const desiredScreenX = isDesktopLg ? (activeHotspot.xPct < 50 ? 31 : 69) : 50
    const desiredScreenY = 50
    const rawTx = desiredScreenX - 50 + s * (50 - activeHotspot.xPct)
    const rawTy = desiredScreenY - 50 + s * (50 - activeHotspot.yPct)
    const tx = clamp(rawTx, -safeMaxShift, safeMaxShift)
    const ty = clamp(rawTy, -safeMaxShift, safeMaxShift)
    const projX = clamp(50 + s * (activeHotspot.xPct - 50) + tx, 7, 93)
    const projY = clamp(50 + s * (activeHotspot.yPct - 50) + ty, 8, 92)
    return { scale: s, tx, ty, projX, projY }
  }, [activeHotspot, isDesktopLg])

  // Architectural SVG callout leader line from zoomed hotspot to floating BorderBeam detail card
  const zoomedLeaderSvg = useMemo(() => {
    if (!activeHotspot || !isDesktopLg || stageWidth <= 0) return null
    const cardOnRight = activeHotspot.xPct < 50
    const cardWidthPx = stageWidth >= 1200 ? 392 : 356
    const cardEdgePct = cardOnRight
      ? clamp(100 - ((cardWidthPx + 20) / stageWidth) * 100, 52, 74)
      : clamp(((cardWidthPx + 20) / stageWidth) * 100, 26, 48)

    const x1 = zoomGeometry.projX * 10
    const y1 = zoomGeometry.projY * 6.25
    const x2 = cardEdgePct * 10
    const y2 = clamp(y1, 185, 445)

    const dx = x2 - x1
    const dir = dx >= 0 ? 1 : -1
    const diagRun = Math.min(Math.abs(y2 - y1), Math.abs(dx) * 0.55)
    const elbowX = x1 + dir * diagRun

    const pathD = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${elbowX.toFixed(1)} ${y2.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`

    return { x1, y1, x2, y2, pathD }
  }, [activeHotspot, isDesktopLg, stageWidth, zoomGeometry.projX, zoomGeometry.projY])

  // Wide-angle hover SVG callout stem (starts cleanly outside pin frame so numeral is never obscured)
  const hoverLeaderSvg = useMemo(() => {
    if (!hoveredHotspot || !isDesktopLg || activeHotspot) return null
    const goRight = hoveredHotspot.xPct < 62
    const goUp = hoveredHotspot.yPct > 28
    const x1 = hoveredHotspot.xPct * 10 + (goRight ? 18 : -18)
    const y1 = hoveredHotspot.yPct * 6.25 + (goUp ? -18 : 18)
    const elbowX = x1 + (goRight ? 26 : -26)
    const elbowY = y1 + (goUp ? -28 : 28)
    const endX = elbowX + (goRight ? 26 : -26)
    const pathD = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${elbowX.toFixed(1)} ${elbowY.toFixed(1)} L ${endX.toFixed(1)} ${elbowY.toFixed(1)}`
    return { x1, y1, endX, endY: elbowY, goRight, goUp, pathD }
  }, [activeHotspot, hoveredHotspot, isDesktopLg])

  const cardSideClass = activeHotspot && activeHotspot.xPct < 50 ? 'right-5' : 'left-5'
  const finishPreviewSideClass = activeHotspot && activeHotspot.xPct < 50 ? 'left-4 sm:left-5' : 'right-4 sm:right-5'

  const activeStageRecommendedDecors = useMemo(
    () => (activeHotspot ? getRecommendedKastamonuDecors(activeHotspot.category).slice(0, 6) : []),
    [activeHotspot]
  )

  const activeVisualFinish = useMemo(() => {
    if (!activeHotspot) return null
    if (selectedKastamonuDecor) {
      return {
        label: `${selectedKastamonuDecor.code} · ${selectedKastamonuDecor.name}`,
        sublabel: `${selectedKastamonuDecor.surface} · ${selectedKastamonuDecor.series}`,
        hex: selectedKastamonuDecor.hex,
        image: selectedKastamonuDecor.image,
        layers: getFinishVisualLayers(selectedKastamonuDecor.hex),
      }
    }
    const swatches = activeHotspot.swatches ?? []
    const defaultIdx = clamp(
      activeHotspot.defaultSwatchIndex ?? 0,
      0,
      Math.max(0, swatches.length - 1)
    )
    const chosen = swatches[clamp(selectedSwatchIndex, 0, Math.max(0, swatches.length - 1))]
    if (chosen && selectedSwatchIndex !== defaultIdx) {
      return {
        label: chosen.name,
        sublabel: chosen.material,
        hex: chosen.hex,
        image: undefined,
        layers: getFinishVisualLayers(chosen.hex),
      }
    }
    return null
  }, [activeHotspot, selectedKastamonuDecor, selectedSwatchIndex])

  const handleSelectKastamonu = useCallback((decor: KastamonuDecor | null) => {
    setSelectedKastamonuDecor(decor)
    if (decor) setVisualPreviewEnabled(true)
  }, [])

  const handleSelectPieceSwatch = useCallback((idx: number) => {
    setSelectedSwatchIndex(idx)
    setVisualPreviewEnabled(true)
  }, [])

  const buildCurrentQuoteItem = useCallback((): SelectedQuoteItem | null => {
    if (!activeHotspot) return null
    const swatches = activeHotspot.swatches ?? []
    const chosenSwatch =
      swatches[clamp(selectedSwatchIndex, 0, Math.max(0, swatches.length - 1))] ?? null
    const kartelaLabel = selectedKastamonuDecor
      ? `Kastamonu ${selectedKastamonuDecor.code} ${selectedKastamonuDecor.name}`
      : null
    const combinedSwatchName = kartelaLabel
      ? chosenSwatch
        ? `${chosenSwatch.name} + ${kartelaLabel}`
        : kartelaLabel
      : chosenSwatch?.name
    const combinedMaterial = selectedKastamonuDecor
      ? chosenSwatch
        ? `${chosenSwatch.material} · ${selectedKastamonuDecor.surface}`
        : `${selectedKastamonuDecor.surface} (${selectedKastamonuDecor.series})`
      : chosenSwatch?.material
    return {
      id: `${room.id}::${activeHotspot.id}`,
      roomNumber: room.number,
      roomTitle: room.title,
      name: activeHotspot.name,
      dimensionsCm: activeHotspot.dimensionsCm,
      swatchName: combinedSwatchName,
      swatchMaterial: combinedMaterial,
    }
  }, [activeHotspot, room, selectedKastamonuDecor, selectedSwatchIndex])

  const handleAddCurrentHotspotToQuoteList = useCallback(() => {
    const item = buildCurrentQuoteItem()
    if (!item || !onAddQuoteItem) return
    onAddQuoteItem(item)
  }, [buildCurrentQuoteItem, onAddQuoteItem])

  const handleRequestCurrentHotspot = useCallback(() => {
    if (!activeHotspot) return
    const swatches = activeHotspot.swatches ?? []
    const chosenSwatch =
      swatches[clamp(selectedSwatchIndex, 0, Math.max(0, swatches.length - 1))] ?? null
    const item = buildCurrentQuoteItem() ?? undefined
    onRequestBespoke(
      buildBespokeMessage(room, activeHotspot, chosenSwatch, selectedKastamonuDecor),
      {
        item,
        scrollToForm: true,
      }
    )
  }, [
    activeHotspot,
    buildCurrentQuoteItem,
    onRequestBespoke,
    room,
    selectedKastamonuDecor,
    selectedSwatchIndex,
  ])

  const currentHotspotInQuoteList = useMemo(() => {
    if (!activeHotspot) return false
    const key = `${room.id}::${activeHotspot.id}`
    return selectedQuoteItems.some((it) => it.id === key)
  }, [activeHotspot, room.id, selectedQuoteItems])

  const handleRequestFullRoom = useCallback(() => {
    onRequestBespoke(
      `Oda ${room.number} (${room.title}) showroom çizgisini beğendim. Kendi evimin ölçülerine ve malzeme/renk tercihime göre benzer bir özel üretim planı oluşturmak istiyorum.`
    )
  }, [onRequestBespoke, room])

  const springTransition = { type: 'spring' as const, stiffness: 118, damping: 23, mass: 0.92 }

  const inventoryGridCols =
    room.hotspots.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-5'

  const curtainInitial = {
    clipPath: roomDirection >= 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
    scale: 1.07,
    opacity: 1,
    zIndex: 1,
  }

  const curtainAnimate = {
    clipPath: 'inset(0% 0% 0% 0%)',
    scale: 1,
    opacity: 1,
    zIndex: 1,
  }

  const curtainExit = {
    scale: 0.965,
    opacity: 0.82,
    zIndex: 0,
  }

  return (
    <section
      id="odalar"
      aria-label="Showroom Odaları"
      className="relative overflow-x-clip border-b border-black/10 bg-[#F4F0EA] py-16 text-zinc-950 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        {/* Editorial Section Header (Anti-AI: crisp bronze hairline, zero rounded-full pills) */}
        <div className="flex flex-col gap-5 border-b border-black/10 pb-7 sm:gap-6 sm:pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B58E63]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8C6740]">
                Showroom Seçkisi · Gerçek Odalar
              </span>
            </div>

            <BlurRevealText
              as="h2"
              text="Showroom Odaları, Sınırsız Özel Üretim."
              className="font-display text-3xl font-medium leading-[1.06] tracking-tight text-zinc-950 sm:text-5xl lg:text-[54px]"
            />

            <p className="max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
              Showroom’umuzdaki seçili odalar, işçilik çizgimizin gerçek örnekleridir. Bir
              mobilyaya tıklayarak 2.5K yakın planda dikiş, ölçü ve Kastamonu Vision kartela
              tonlarını inceleyin; beğendiğiniz her parçayı evinize göre sıfırdan üretelim.
            </p>
          </div>

          {/* Right status cue */}
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <div className="flex items-center gap-3 text-xs text-zinc-600">
              <span className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                Oda
              </span>
              <span className="font-display text-2xl italic leading-none text-[#8C6740] tabular-nums">
                {room.number}
              </span>
              <span className="h-3.5 w-[1px] bg-black/15" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.16em] text-zinc-700">
                {room.styleTag}
              </span>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-zinc-600">
              <ZoomIn className="h-3.5 w-3.5 shrink-0 text-[#8C6740]" aria-hidden="true" />
              <span>Yakınlaşmak için bronz noktalara veya 2.5K tam ekrana dokunun</span>
            </p>
          </div>
        </div>

        {/* Floating Room Dock (Oda 01 -> Oda 07) */}
        <div className="mt-7">
          <FloatingRoomDock
            items={dockItems}
            activeIndex={currentRoomIndex}
            onSelect={selectRoom}
          />
        </div>

        {/* ContainerScrollStage: Full-bleed edge-to-edge on mobile for spacious photography, Museum Passe-Partout on sm+ */}
        <ContainerScrollStage maxRotateX={15} className="mt-5 -mx-5 sm:mx-0">
          <div className="relative overflow-hidden border-y border-black/25 bg-[#0D0C0B] py-3 shadow-[0_24px_72px_rgba(16,15,14,0.22)] sm:border sm:p-3 sm:shadow-[0_34px_92px_rgba(16,15,14,0.28)] lg:p-3.5">
            {/* Architectural Bronze Passe-Partout Outer Corner Marks (sm+ framed gallery) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-2 top-2 z-30 hidden h-3.5 w-3.5 border-l border-t border-[#C5A072]/75 sm:block"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-2 z-30 hidden h-3.5 w-3.5 border-r border-t border-[#C5A072]/75 sm:block"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-2 z-30 hidden h-3.5 w-3.5 border-b border-l border-[#C5A072]/75 sm:block"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-2 z-30 hidden h-3.5 w-3.5 border-b border-r border-[#C5A072]/75 sm:block"
            />

            {/* Mobile & Tablet Passe-Partout Header Strip (< lg: Keeps 100% of 16:10 photo & all 5 hotspots unobstructed) */}
            <div className="mb-3 flex items-center justify-between gap-3 px-5 text-white sm:mb-2.5 sm:border-b sm:border-white/10 sm:px-1 sm:pb-2.5 lg:hidden">
              {activeHotspot ? (
                <button
                  type="button"
                  onClick={() => setActiveHotspotId(null)}
                  className="inline-flex shrink-0 items-center gap-1.5 border border-white/25 bg-white/[0.06] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-[#C5A072] cursor-pointer sm:px-3.5 sm:py-2 sm:text-[11px]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
                  <span className="whitespace-nowrap">Odaya Geri Dön</span>
                </button>
              ) : (
                <div className="min-w-0 flex-1 border-l-2 border-[#C5A072] pl-3">
                  <p className="truncate text-[10px] font-medium uppercase tracking-[0.18em] text-[#C5A072] sm:text-[10.5px]">
                    Oda {room.number} · {room.styleTag}
                  </p>
                  <p className="mt-0.5 font-display text-[19px] font-medium leading-snug text-white sm:text-2xl">
                    {room.title}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Oda ${room.number} fotoğrafını Tam Ekran 2.5K olarak incele`}
                className="inline-flex shrink-0 items-center gap-1.5 border border-[#C5A072]/65 bg-white/[0.05] px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4E4C8] transition-colors hover:border-[#F4E4C8] hover:bg-[#C5A072] hover:text-[#100F0E] cursor-pointer sm:px-3.5 sm:text-[10.5px]"
              >
                <Maximize2 className="h-3.5 w-3.5 shrink-0" />
                <span className="whitespace-nowrap sm:hidden">2.5K</span>
                <span className="hidden whitespace-nowrap sm:inline">Tam Ekran 2.5K</span>
              </button>
            </div>

            {/* Inner 16:10 2.5K Retina Photo Stage (Full-bleed on mobile, framed on sm+) */}
            <div
              ref={stageRef}
              className="relative overflow-hidden border-y border-white/10 bg-[#100F0E] sm:border sm:border-white/12"
            >
              <div
                className={`relative h-0 w-full pb-[62.5%] overflow-hidden select-none ${
                  activeHotspot ? 'cursor-zoom-out' : 'cursor-default'
                }`}
                onClick={() => {
                  if (activeHotspot) setActiveHotspotId(null)
                }}
              >
                {/* Steady Camera Stage (zero pointer wobble) */}
                <div className="absolute inset-0">
                  {/* Inner Camera Zoom & Pan Spring Rig */}
                  <motion.div
                    className="absolute inset-0 origin-center will-change-transform"
                    animate={{
                      scale: zoomGeometry.scale,
                      x: `${zoomGeometry.tx}%`,
                      y: `${zoomGeometry.ty}%`,
                    }}
                    transition={springTransition}
                  >
                    {/* Theatrical Awwwards Clip-Path Curtain Room / Angle Transition */}
                    <AnimatePresence mode="sync" initial={false}>
                      <motion.img
                        key={`${room.id}-${activeImageSrc}`}
                        src={activeHotspot ? activeImageSrc : getRoomImageVariant(activeImageSrc, 1600)}
                        srcSet={activeHotspot ? undefined : getRoomImageSrcSet(activeImageSrc)}
                        sizes="(max-width: 1024px) 100vw, 1320px"
                        alt={`Oda ${room.number} — ${room.title} (${currentAngle?.label ?? 'Ana Açı'})`}
                        decoding="async"
                        loading="lazy"
                        initial={curtainInitial}
                        animate={curtainAnimate}
                        exit={curtainExit}
                        transition={{
                          duration: 0.78,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        draggable={false}
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                      />
                    </AnimatePresence>

                    {/* Live Feathered Color & Tone Preview Overlay focused around the selected furniture piece */}
                    {activeHotspot && activeVisualFinish && visualPreviewEnabled ? (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-[5] transition-all duration-300"
                          style={{
                            background: `radial-gradient(ellipse 36% 32% at ${activeHotspot.xPct}% ${activeHotspot.yPct}%, ${activeVisualFinish.layers.colorHex} 0%, ${activeVisualFinish.layers.colorHex} 42%, transparent 82%)`,
                            mixBlendMode: 'color',
                            opacity: activeVisualFinish.layers.colorOpacity,
                          }}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-[6] transition-all duration-300"
                          style={{
                            background: `radial-gradient(ellipse 34% 30% at ${activeHotspot.xPct}% ${activeHotspot.yPct}%, ${activeVisualFinish.layers.toneHex} 0%, ${activeVisualFinish.layers.toneHex} 38%, transparent 78%)`,
                            mixBlendMode: activeVisualFinish.layers.toneBlendMode,
                            opacity: activeVisualFinish.layers.toneOpacity,
                          }}
                        />
                      </>
                    ) : null}

                    {/* Refined Architectural Edge Vignette (soft ceiling burn + crisp corners; center furniture stays 100% luminous) */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                        activeHotspot ? 'opacity-0' : 'opacity-100'
                      }`}
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(13,12,11,0.44) 0%, rgba(13,12,11,0.06) 19%, rgba(13,12,11,0) 36%, rgba(13,12,11,0) 76%, rgba(13,12,11,0.34) 100%), radial-gradient(ellipse 86% 80% at 50% 54%, rgba(13,12,11,0) 64%, rgba(13,12,11,0.32) 100%)',
                      }}
                    />

                    {/* Interactive Bronze Radar Furniture Hotspots (pixel-locked to room mainImage) */}
                    {isMainAngle
                      ? room.hotspots.map((hotspot) => {
                          const isSelected = activeHotspot?.id === hotspot.id
                          const isDimmed = Boolean(activeHotspot) && !isSelected
                          const isHovered = hoveredHotspotId === hotspot.id

                          return (
                            <div
                              key={hotspot.id}
                              style={{ left: `${hotspot.xPct}%`, top: `${hotspot.yPct}%` }}
                              className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                                isSelected || isHovered ? 'z-30' : 'z-20'
                              }`}
                            >
                              <motion.div
                                animate={{
                                  scale: activeHotspot ? 1 / zoomGeometry.scale : 1,
                                  opacity: isDimmed ? 0.3 : 1,
                                }}
                                whileHover={{ opacity: 1 }}
                                transition={springTransition}
                                className="relative"
                              >
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    selectHotspot(hotspot)
                                  }}
                                  onMouseEnter={() => setHoveredHotspotId(hotspot.id)}
                                  onMouseLeave={() =>
                                    setHoveredHotspotId((cur) => (cur === hotspot.id ? null : cur))
                                  }
                                  onFocus={() => setHoveredHotspotId(hotspot.id)}
                                  onBlur={() =>
                                    setHoveredHotspotId((cur) => (cur === hotspot.id ? null : cur))
                                  }
                                  aria-label={`${hotspot.code} ${hotspot.name} detaylarını gör`}
                                  aria-pressed={isSelected}
                                  className="group relative flex h-9 w-9 items-center justify-center sm:h-10 sm:w-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A072]"
                                >
                                  {/* Double-ring bronze radar pulse (compact on mobile so 390px room photo stays airy & clean) */}
                                  <span
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute inset-1.5 border transition-all duration-500 sm:inset-0 ${
                                      isSelected
                                        ? 'scale-125 border-[#F4E4C8] opacity-95'
                                        : 'animate-ping border-[#C5A072]/70 opacity-50 [animation-duration:2.6s]'
                                    }`}
                                  />
                                  <span
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute -inset-2 hidden border transition-all duration-500 sm:block ${
                                      isSelected
                                        ? 'scale-110 border-[#C5A072]/70 opacity-90'
                                        : 'border-[#C5A072]/25 opacity-0 group-hover:scale-105 group-hover:border-[#C5A072]/70 group-hover:opacity-100'
                                    }`}
                                  />

                                  {/* Precision architectural frame (sm+ only to keep mobile photo uncluttered) */}
                                  <span
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute -inset-1 hidden border transition-transform duration-300 sm:block ${
                                      isSelected
                                        ? 'scale-110 border-[#C5A072] bg-[#C5A072]/20 shadow-[0_0_20px_rgba(197,160,114,0.45)]'
                                        : 'border-white/40 bg-black/25 group-hover:scale-110 group-hover:border-[#C5A072]'
                                    }`}
                                  />

                                  {/* Core numbered bronze marker */}
                                  <span
                                    className={`relative flex h-6 w-6 items-center justify-center border text-[9.5px] font-semibold tracking-wider tabular-nums shadow-[0_6px_18px_rgba(0,0,0,0.6)] transition-colors sm:h-8 sm:w-8 sm:text-[10.5px] ${
                                      isSelected
                                        ? 'border-[#F7E8CE] bg-[#C5A072] text-[#100F0E]'
                                        : 'border-[#C5A072] bg-[#121110]/92 text-[#F4E4C8] group-hover:bg-[#C5A072] group-hover:text-[#100F0E]'
                                    }`}
                                  >
                                    {hotspot.code}
                                  </span>
                                </button>
                              </motion.div>
                            </div>
                          )
                        })
                      : null}
                  </motion.div>
                </div>

                {/* Live Visual Material & Color Finish Preview Plate (Opposite side of floating detail card) */}
                <AnimatePresence>
                  {activeHotspot && activeVisualFinish ? (
                    <motion.div
                      key="live-finish-plate"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      onClick={(e) => e.stopPropagation()}
                      className={`absolute bottom-3 z-40 max-w-[300px] border border-[#C5A072]/70 bg-[#100F0E]/92 p-2.5 text-white shadow-[0_18px_48px_rgba(0,0,0,0.65)] backdrop-blur-md sm:bottom-5 sm:max-w-[330px] sm:p-3 ${finishPreviewSideClass}`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="relative block h-12 w-12 shrink-0 overflow-hidden border border-[#F4E4C8]/45 sm:h-14 sm:w-14"
                          style={{ backgroundColor: activeVisualFinish.hex }}
                        >
                          {activeVisualFinish.image ? (
                            <img
                              src={activeVisualFinish.image}
                              alt={activeVisualFinish.label}
                              width={80}
                              height={80}
                              className="h-full w-full object-cover"
                            />
                          ) : null}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#C5A072]">
                            {visualPreviewEnabled ? 'Canlı Renk Önizlemesi' : 'Orijinal Showroom Rengi'}
                          </p>
                          <p className="mt-0.5 truncate text-xs font-medium text-white">
                            {activeVisualFinish.label}
                          </p>
                          <p className="truncate text-[10px] text-stone-300">
                            {activeVisualFinish.sublabel}
                          </p>
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2">
                        <div className="flex items-center gap-1.5">
                          {activeStageRecommendedDecors.slice(0, 5).map((dec) => {
                            const active = selectedKastamonuDecor?.code === dec.code
                            return (
                              <button
                                key={`quick-${dec.code}`}
                                type="button"
                                onClick={() => handleSelectKastamonu(dec)}
                                title={`${dec.code} ${dec.name}`}
                                aria-label={`Renk önizle: ${dec.code} ${dec.name}`}
                                className={`h-6 w-6 cursor-pointer overflow-hidden border transition-transform hover:scale-105 ${
                                  active
                                    ? 'border-[#F4E4C8] ring-1 ring-[#C5A072]'
                                    : 'border-white/25'
                                }`}
                                style={{ backgroundColor: dec.hex }}
                              >
                                <img
                                  src={dec.image}
                                  alt={dec.name}
                                  width={32}
                                  height={32}
                                  className="h-full w-full object-cover"
                                />
                              </button>
                            )
                          })}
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
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                {/* Wide-Angle Animated SVG Hover Leader Line + Frosted Glass Preview Card (Desktop lg+) */}
                <AnimatePresence>
                  {hoveredHotspot && hoverLeaderSvg && !activeHotspot ? (
                    <motion.div
                      key={`hover-callout-${hoveredHotspot.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-30 hidden lg:block"
                    >
                      <svg
                        viewBox="0 0 1000 625"
                        preserveAspectRatio="none"
                        className="absolute inset-0 h-full w-full"
                      >
                        <motion.path
                          d={hoverLeaderSvg.pathD}
                          fill="none"
                          stroke="#E8C99B"
                          strokeWidth={1.35}
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          exit={{ pathLength: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        />
                        <circle
                          cx={hoverLeaderSvg.x1}
                          cy={hoverLeaderSvg.y1}
                          r={3.5}
                          fill="#C5A072"
                        />
                        <circle
                          cx={hoverLeaderSvg.endX}
                          cy={hoverLeaderSvg.endY}
                          r={2.5}
                          fill="#F7E8CE"
                        />
                      </svg>

                      <motion.div
                        initial={{ opacity: 0, y: hoverLeaderSvg.goUp ? 6 : -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, delay: 0.08 }}
                        style={{
                          left: `${(hoverLeaderSvg.endX / 1000) * 100}%`,
                          top: `${(hoverLeaderSvg.endY / 625) * 100}%`,
                        }}
                        className={`absolute -translate-y-1/2 ${
                          hoverLeaderSvg.goRight ? 'ml-2' : '-translate-x-full -ml-2'
                        } w-max max-w-[270px] border border-[#C5A072]/75 bg-[#121110]/94 px-3.5 py-2.5 text-left text-white shadow-[0_18px_42px_rgba(0,0,0,0.56)] backdrop-blur-md`}
                      >
                        <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#C5A072]">
                          {hoveredHotspot.category} · Tıkla &amp; Yakınlaş
                        </p>
                        <p className="mt-0.5 text-xs font-medium leading-snug text-white">
                          {hoveredHotspot.name}
                        </p>
                        <div className="mt-1.5 flex items-center justify-between gap-3">
                          <span className="text-[11px] font-medium text-[#F4E4C8] tabular-nums">
                            {hoveredHotspot.dimensionsCm}
                          </span>
                          {hoveredHotspot.swatches?.length ? (
                            <span className="flex items-center gap-1">
                              {hoveredHotspot.swatches.slice(0, 4).map((sw) => (
                                <span
                                  key={sw.name}
                                  className="h-2.5 w-2.5 border border-white/35"
                                  style={{ backgroundColor: sw.hex }}
                                />
                              ))}
                            </span>
                          ) : null}
                        </div>
                      </motion.div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                {/* Cinematic Editorial Vignette Spotlight focused on zoomed furniture */}
                <AnimatePresence>
                  {activeHotspot ? (
                    <motion.div
                      key="zoom-vignette"
                      aria-hidden="true"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="pointer-events-none absolute inset-0 z-10"
                      style={{
                        background: `radial-gradient(circle at ${zoomGeometry.projX}% ${zoomGeometry.projY}%, rgba(16,15,14,0) 15%, rgba(16,15,14,0.34) 44%, rgba(10,10,9,0.74) 100%)`,
                      }}
                    />
                  ) : null}
                </AnimatePresence>

                {/* Precision Architectural Viewfinder Corner Reticles (Zoomed State) */}
                <AnimatePresence>
                  {activeHotspot ? (
                    <motion.div
                      key="viewfinder-reticles"
                      aria-hidden="true"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="pointer-events-none absolute inset-3 z-20 sm:inset-4"
                    >
                      <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[#C5A072]/75" />
                      <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-[#C5A072]/75" />
                      <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#C5A072]/75" />
                      <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[#C5A072]/75" />
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                {/* Animated SVG Architectural Leader Line (Zoomed Furniture Pin -> BorderBeam Card) */}
                <AnimatePresence>
                  {activeHotspot && zoomedLeaderSvg ? (
                    <motion.svg
                      key={`zoom-leader-${activeHotspot.id}`}
                      aria-hidden="true"
                      viewBox="0 0 1000 625"
                      preserveAspectRatio="none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="pointer-events-none absolute inset-0 z-30 hidden h-full w-full lg:block"
                    >
                      {/* Soft bronze glow stroke */}
                      <motion.path
                        d={zoomedLeaderSvg.pathD}
                        fill="none"
                        stroke="#C5A072"
                        strokeOpacity={0.35}
                        strokeWidth={3.6}
                        strokeLinecap="square"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        exit={{ pathLength: 0 }}
                        transition={{
                          duration: 0.65,
                          delay: 0.14,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                      {/* Razor-sharp architectural champagne-bronze leader stroke */}
                      <motion.path
                        d={zoomedLeaderSvg.pathD}
                        fill="none"
                        stroke="#F4E4C8"
                        strokeWidth={1.35}
                        strokeLinecap="square"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        exit={{ pathLength: 0 }}
                        transition={{
                          duration: 0.65,
                          delay: 0.14,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                      {/* Origin precision reticle at focused furniture */}
                      <motion.circle
                        cx={zoomedLeaderSvg.x1}
                        cy={zoomedLeaderSvg.y1}
                        r={9}
                        fill="none"
                        stroke="#C5A072"
                        strokeWidth={1.1}
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.9 }}
                        transition={{ duration: 0.35, delay: 0.08 }}
                      />
                      <motion.circle
                        cx={zoomedLeaderSvg.x1}
                        cy={zoomedLeaderSvg.y1}
                        r={3.5}
                        fill="#F7E8CE"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.25, delay: 0.08 }}
                      />
                      {/* Card edge architectural anchor square */}
                      <motion.rect
                        x={zoomedLeaderSvg.x2 - 3.5}
                        y={zoomedLeaderSvg.y2 - 3.5}
                        width={7}
                        height={7}
                        fill="#C5A072"
                        stroke="#F7E8CE"
                        strokeWidth={1}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.25, delay: 0.55 }}
                      />
                    </motion.svg>
                  ) : null}
                </AnimatePresence>

                {/* Top HUD Overlay: Room Title (left) + 2.5K Retina Lightbox & Zoom Indicator (right) — Desktop & Smart TV */}
                <div className="pointer-events-none absolute inset-x-0 top-0 z-30 hidden items-start justify-between gap-2 p-5 lg:flex">
                  {/* Top-left caption / Back to Wide Angle */}
                  <div className="pointer-events-auto min-w-0 max-w-[64%] sm:max-w-md">
                    {activeHotspot ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setActiveHotspotId(null)
                        }}
                        className="inline-flex items-center gap-2 border border-white/25 bg-[#100F0E]/90 px-3 py-2 text-[10.5px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md transition-colors hover:border-[#C5A072] hover:bg-[#100F0E] cursor-pointer sm:px-3.5 sm:text-[11px]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
                        <span className="whitespace-nowrap">Odaya Geri Dön</span>
                        <span className="hidden border-l border-white/20 pl-2 text-[10px] text-stone-400 sm:inline">
                          ESC
                        </span>
                      </button>
                    ) : (
                      <div className="border-l-2 border-[#C5A072] bg-[#0D0C0B]/76 px-3 py-1.5 text-white backdrop-blur-md sm:px-3.5 sm:py-2">
                        <p className="truncate text-[9.5px] uppercase tracking-[0.2em] text-[#C5A072] sm:text-[10px]">
                          Oda {room.number} · {room.styleTag}
                        </p>
                        <p className="mt-0.5 truncate font-display text-base font-medium leading-tight text-white sm:text-2xl">
                          {room.title}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Top-right: Zoom badge (when zoomed) + Tam Ekran 2.5K Lightbox Trigger */}
                  <div
                    className="pointer-events-auto flex shrink-0 items-center gap-1.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {activeHotspot ? (
                      <div className="hidden items-center gap-1.5 border border-[#C5A072]/60 bg-[#100F0E]/88 px-3 py-2 text-[10.5px] uppercase tracking-[0.15em] text-[#F4E4C8] backdrop-blur-md sm:inline-flex">
                        <ZoomIn className="h-3 w-3 shrink-0 text-[#C5A072]" />
                        <span className="tabular-nums whitespace-nowrap">
                          {zoomGeometry.scale.toFixed(2)}× Yakın Plan
                        </span>
                      </div>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={`Oda ${room.number} fotoğrafını Tam Ekran 2.5K olarak incele`}
                      className="inline-flex items-center gap-2 border border-[#C5A072]/65 bg-[#0D0C0B]/88 px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#F4E4C8] backdrop-blur-md transition-colors hover:border-[#F4E4C8] hover:bg-[#C5A072] hover:text-[#100F0E] cursor-pointer sm:px-3.5 sm:text-[10.5px]"
                    >
                      <Maximize2 className="h-3.5 w-3.5 shrink-0" />
                      <span className="whitespace-nowrap sm:hidden">2.5K</span>
                      <span className="hidden whitespace-nowrap sm:inline">Tam Ekran 2.5K</span>
                    </button>
                  </div>
                </div>

                {/* Wide-Angle Side Room Prev/Next Chevrons (Desktop) */}
                {!activeHotspot ? (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        selectRoom(currentRoomIndex - 1)
                      }}
                      aria-label="Önceki oda"
                      className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/22 bg-[#100F0E]/78 text-white backdrop-blur-md transition-colors hover:border-[#C5A072] hover:bg-[#100F0E] lg:inline-flex cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        selectRoom(currentRoomIndex + 1)
                      }}
                      aria-label="Sonraki oda"
                      className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/22 bg-[#100F0E]/78 text-white backdrop-blur-md transition-colors hover:border-[#C5A072] hover:bg-[#100F0E] lg:inline-flex cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                ) : null}

                {/* Alternate Angle Notice Strip (prompt to return to Main Angle for hotspots) */}
                {!activeHotspot && !isMainAngle ? (
                  <div
                    className="absolute bottom-2 left-2 right-2 z-20 flex flex-wrap items-center justify-between gap-2 border border-white/15 bg-[#100F0E]/90 px-2.5 py-1.5 text-[11px] text-stone-200 backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-auto sm:px-4 sm:py-2.5 sm:text-xs"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>
                      <strong className="font-medium text-white">{currentAngle?.label}</strong> açısı
                      görüntüleniyor — mobilya yakınlaştırması için Ana Açıya dönebilirsiniz.
                    </span>
                    <button
                      type="button"
                      onClick={() => selectAngle(0)}
                      className="border-b border-[#C5A072] pb-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C5A072] transition-colors hover:text-white cursor-pointer"
                    >
                      Ana Açıya Dön
                    </button>
                  </div>
                ) : null}

                {/* Desktop Floating BorderBeam Detail Card (Opposite side so zoomed furniture stays 100% clear) */}
                <AnimatePresence>
                  {activeHotspot ? (
                    <motion.div
                      key={`desktop-card-${activeHotspot.id}`}
                      initial={{
                        opacity: 0,
                        x: activeHotspot.xPct < 50 ? 32 : -32,
                      }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{
                        opacity: 0,
                        x: activeHotspot.xPct < 50 ? 22 : -22,
                      }}
                      transition={{
                        duration: 0.38,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className={`absolute top-16 bottom-4 z-40 hidden w-[356px] flex-col overflow-y-auto xl:w-[392px] lg:flex ${cardSideClass}`}
                    >
                      <div className="my-auto">
                        <HotspotDetailCard
                          room={room}
                          hotspot={activeHotspot}
                          hotspotIndex={activeHotspotIndex}
                          totalHotspots={room.hotspots.length}
                          selectedSwatchIndex={selectedSwatchIndex}
                          onSelectSwatch={handleSelectPieceSwatch}
                          selectedKastamonu={selectedKastamonuDecor}
                          onSelectKastamonu={handleSelectKastamonu}
                          onOpenKastamonuModal={() => setKastamonuModalOpen(true)}
                          onSelectSibling={stepHotspot}
                          onRequestBespoke={handleRequestCurrentHotspot}
                          onAddToQuoteList={onAddQuoteItem ? handleAddCurrentHotspotToQuoteList : undefined}
                          isInQuoteList={currentHotspotInQuoteList}
                          quoteListCount={selectedQuoteItems.length}
                          onClose={() => setActiveHotspotId(null)}
                        />
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>

            {/* Integrated Gallery Passe-Partout Footer Bar: Authentic Showroom Plaque + Visual 3-Angle Film Strip */}
            <div className="mt-3 flex flex-col gap-3 px-5 pt-0.5 text-white sm:mt-2.5 sm:border-t sm:border-white/10 sm:px-1 sm:pt-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
              {/* Left: Single-Line Architectural Authenticity Plaque + Active Angle Readout */}
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#C5A072] sm:gap-x-2.5 sm:text-[10px] sm:tracking-[0.2em]">
                  <span className="inline-flex min-w-0 items-center gap-1.5">
                    <Camera className="h-3 w-3 shrink-0 text-[#C5A072]" aria-hidden="true" />
                    <span className="truncate">ANKARA SİTELER · GERÇEK SHOWROOM ÇEKİMİ</span>
                  </span>
                  <span className="hidden text-white/25 sm:inline">|</span>
                  <span className="hidden whitespace-nowrap text-stone-400 sm:inline tabular-nums">
                    ODA {room.number} · {String(activeAngleIndex + 1).padStart(2, '0')} /{' '}
                    {String(room.angles.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="hidden truncate text-xs text-stone-300 sm:block">
                  <span className="font-medium text-white">
                    {currentAngle?.label ?? 'Ana Açı'}
                  </span>
                  {currentAngleCaption ? (
                    <>
                      <span className="mx-2 text-white/25">·</span>
                      <span className="text-stone-400">{currentAngleCaption}</span>
                    </>
                  ) : (
                    <>
                      <span className="mx-2 text-white/25">·</span>
                      <span className="text-stone-400">{room.subtitle}</span>
                    </>
                  )}
                </p>
              </div>

              {/* Right: Multi-Angle Real Photo Thumbnail Film Strip (Explicit pixel heights + absolute images = 100% immune to iOS Safari button/aspect-ratio bugs) */}
              {room.angles.length > 1 ? (
                <div
                  role="group"
                  aria-label="Oda gerçek fotoğraf açıları"
                  className={`grid w-full shrink-0 gap-2.5 sm:flex sm:w-auto sm:items-center sm:gap-2.5 ${
                    room.angles.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                  }`}
                >
                  {room.angles.map((angle, idx) => {
                    const isActive = activeHotspot ? idx === 0 : idx === activeAngleIndex
                    const angleTitle = idx === 0 ? 'Ana Açı' : `Açı 0${idx + 1}`
                    return (
                      <button
                        key={angle.id}
                        type="button"
                        onClick={() => selectAngle(idx)}
                        aria-pressed={isActive}
                        aria-label={`${angleTitle}: ${angle.label}`}
                        className={`group relative block h-[62px] w-full min-w-0 appearance-none overflow-hidden border p-0 m-0 text-left transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A072] min-[375px]:h-[74px] sm:h-[82px] sm:w-[132px] lg:h-[78px] lg:w-[126px] xl:h-[86px] xl:w-[138px] ${
                          isActive
                            ? 'border-[#C5A072] bg-[#181614] shadow-[0_0_20px_rgba(197,160,114,0.22)]'
                            : 'border-white/15 bg-[#121110] opacity-75 hover:border-white/45 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={getRoomImageVariant(angle.image, 320)}
                          alt={`Oda ${room.number} ${angle.label}`}
                          decoding="async"
                          loading="lazy"
                          className="pointer-events-none absolute inset-0 block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 block bg-gradient-to-t from-[#0D0C0B]/88 via-[#0D0C0B]/20 to-transparent"
                        />
                        <span
                          className={`pointer-events-none absolute left-1.5 top-1 z-10 font-display text-[11px] italic leading-none tabular-nums ${
                            isActive ? 'text-[#F7E8CE]' : 'text-stone-300'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="pointer-events-none absolute inset-x-1.5 bottom-1 z-10 flex flex-col">
                          <span
                            className={`block truncate text-[9.5px] font-semibold uppercase tracking-[0.12em] leading-tight ${
                              isActive ? 'text-[#F7E8CE]' : 'text-white/90'
                            }`}
                          >
                            {angleTitle}
                          </span>
                          <span className="hidden truncate text-[9px] leading-tight text-stone-300/90 sm:block">
                            {angle.label}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 block h-[2px] origin-left bg-[#C5A072] transition-transform duration-300 ${
                            isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                          }`}
                        />
                      </button>
                    )
                  })}
                </div>
              ) : null}
            </div>
          </div>
        </ContainerScrollStage>

        {/* Mobile & Tablet Detail Card (Flows cleanly below 16:10 stage — zero overlap, zero overflow) */}
        <AnimatePresence>
          {activeHotspot ? (
            <motion.div
              key={`mobile-card-${activeHotspot.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{
                duration: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 lg:hidden"
            >
              <HotspotDetailCard
                room={room}
                hotspot={activeHotspot}
                hotspotIndex={activeHotspotIndex}
                totalHotspots={room.hotspots.length}
                selectedSwatchIndex={selectedSwatchIndex}
                onSelectSwatch={handleSelectPieceSwatch}
                selectedKastamonu={selectedKastamonuDecor}
                onSelectKastamonu={handleSelectKastamonu}
                onOpenKastamonuModal={() => setKastamonuModalOpen(true)}
                onSelectSibling={stepHotspot}
                onRequestBespoke={handleRequestCurrentHotspot}
                onAddToQuoteList={onAddQuoteItem ? handleAddCurrentHotspotToQuoteList : undefined}
                isInQuoteList={currentHotspotInQuoteList}
                quoteListCount={selectedQuoteItems.length}
                onClose={() => setActiveHotspotId(null)}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Room Editorial Context Strip */}
        <div className="mt-7 flex flex-col gap-4 border-y border-black/10 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.18em] text-[#8C6740]">
              <span>Oda {room.number} Envanteri</span>
              <span className="text-black/20">·</span>
              <span className="text-zinc-600">{room.areaEstimate}</span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-700">{room.atmosphere}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
            <MagneticButton
              href={SITE_INFO.phoneHref}
              variant="primary"
              shimmer
              className="whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
              <span>Bayiyi Ara · {SITE_INFO.phoneCompact}</span>
            </MagneticButton>

            <MagneticButton
              type="button"
              variant="secondary"
              shimmer
              onClick={handleRequestFullRoom}
            >
              <span>Bu Odayı Evime Göre Planla</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </MagneticButton>
          </div>
        </div>

        {/* Clean Hairline-Bordered Room Furniture Inventory Strip (Horizontal luxury swipe on mobile, grid on sm+) */}
        <div className="mt-5 flex items-center justify-between text-[10.5px] font-medium uppercase tracking-[0.16em] text-zinc-500 sm:hidden">
          <span>Odadaki Örnek Parçalar</span>
          <span className="text-[#8C6740]">Kaydır →</span>
        </div>
        <div
          className={`mt-3 -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-5 sm:grid sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0 ${inventoryGridCols}`}
        >
          {room.hotspots.map((hotspot) => {
            const isSelected = activeHotspot?.id === hotspot.id
            const previewSwatches = hotspot.swatches ?? []
            return (
              <SpotlightCard
                key={hotspot.id}
                tone={isSelected ? 'dark' : 'light'}
                className={`h-full w-[80vw] max-w-[296px] shrink-0 snap-start border transition-colors sm:w-auto sm:max-w-none sm:shrink ${
                  isSelected
                    ? 'border-[#141413] bg-[#141413] text-white'
                    : 'border-black/10 bg-[#FBF9F5] text-zinc-950 hover:border-[#B58E63]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectHotspot(hotspot, true)}
                  aria-pressed={isSelected}
                  className="flex h-full w-full flex-col items-stretch justify-between gap-4 p-5 text-left cursor-pointer sm:p-4"
                >
                  <div className="w-full space-y-2">
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className={`font-display text-xl italic leading-none tabular-nums ${
                          isSelected ? 'text-[#C5A072]' : 'text-[#8C6740]'
                        }`}
                      >
                        {hotspot.code}
                      </span>
                      <span
                        className={`text-[10px] font-medium uppercase tracking-[0.16em] ${
                          isSelected ? 'text-stone-400' : 'text-zinc-500'
                        }`}
                      >
                        {hotspot.category}
                      </span>
                    </div>

                    <h3
                      className={`text-sm font-medium leading-snug ${
                        isSelected ? 'text-white' : 'text-zinc-950'
                      }`}
                    >
                      {hotspot.name}
                    </h3>

                    {previewSwatches.length > 0 ? (
                      <div className="flex items-center gap-1 pt-0.5" aria-hidden="true">
                        {previewSwatches.slice(0, 4).map((sw) => (
                          <span
                            key={sw.name}
                            title={sw.name}
                            className={`h-2.5 w-2.5 border ${
                              isSelected ? 'border-white/35' : 'border-black/20'
                            }`}
                            style={{ backgroundColor: sw.hex }}
                          />
                        ))}
                        <span
                          className={`ml-1 text-[10px] ${
                            isSelected ? 'text-stone-400' : 'text-zinc-500'
                          }`}
                        >
                          {previewSwatches.length} ton
                        </span>
                      </div>
                    ) : null}
                  </div>

                  <div
                    className={`w-full space-y-1 border-t pt-3 ${
                      isSelected ? 'border-white/15' : 'border-black/10'
                    }`}
                  >
                    <p
                      className={`text-[11px] tabular-nums ${
                        isSelected ? 'text-stone-300' : 'text-zinc-600'
                      }`}
                    >
                      {hotspot.dimensionsCm}
                    </p>
                    <div className="flex w-full items-center justify-between gap-2 pt-0.5">
                      <span
                        className={`text-[11px] font-medium tabular-nums ${
                          isSelected ? 'text-[#F4E4C8]' : 'text-zinc-500'
                        }`}
                      >
                        {hotspot.leadTime}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] ${
                          isSelected ? 'text-[#C5A072]' : 'text-[#8C6740]'
                        }`}
                      >
                        <span>{isSelected ? 'Odakta' : 'Yaklaş'}</span>
                        <ZoomIn className="h-3 w-3 shrink-0" />
                      </span>
                    </div>
                  </div>
                </button>
              </SpotlightCard>
            )
          })}
        </div>

        {/* All Showroom Rooms Editorial Hover-Preview Directory */}
        <div className="mt-12 border-t border-black/10 pt-10 sm:mt-16 sm:pt-12">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#B58E63]" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8C6740]">
                  Showroom Seçkisi · Oda Dizini
                </span>
              </div>
              <h3 className="font-display text-2xl font-medium tracking-tight text-zinc-950 sm:text-3xl">
                Öne Çıkan Showroom Odalarına Tek Bakışta Geçiş Yapın
              </h3>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-zinc-600 sm:text-right">
              Satırların üzerinde gezinerek oda atmosferini anında önizleyin; tıkladığınızda sahne
              seçili odaya doğrudan odaklanır.
            </p>
          </div>

          <HoverRoomTrailIndex
            items={trailItems}
            activeRoomId={room.id}
            onSelectRoom={handleSelectFromTrail}
          />
        </div>
      </div>

      {/* 2.5K Retina Full-Screen Gallery Lightbox (rendered in document.body via createPortal) */}
      <AnimatePresence>
        {lightboxOpen ? (
          <RoomLightboxModal
            room={room}
            angleIndex={activeAngleIndex}
            onSelectAngle={selectAngle}
            onStepAngle={stepAngle}
            onClose={() => setLightboxOpen(false)}
          />
        ) : null}
      </AnimatePresence>

      {/* Kastamonu Entegre Official 80-Decor Vision 2026 & Fantasy Colors Modal */}
      <AnimatePresence>
        {kastamonuModalOpen ? (
          <KastamonuPaletteModal
            open={kastamonuModalOpen}
            selectedCode={selectedKastamonuDecor?.code ?? null}
            pieceTitle={activeHotspot ? `Oda ${room.number} · ${activeHotspot.name}` : room.title}
            onSelect={(decor) => handleSelectKastamonu(decor)}
            onClearSelection={() => handleSelectKastamonu(null)}
            onClose={() => setKastamonuModalOpen(false)}
          />
        ) : null}
      </AnimatePresence>
    </section>
  )
}

export default InteractiveRoomsExplorer
