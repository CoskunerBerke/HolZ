import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Maximize2,
  Palette,
  Ruler,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { DEMO_ROOMS, type DemoRoom, type RoomHotspot, type RoomSwatch } from '../data/rooms'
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
  onRequestBespoke: (prefillMessage: string) => void
  externalRoomIndex?: number
  onRoomChange?: (index: number) => void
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

function buildBespokeMessage(
  room: DemoRoom,
  hotspot: RoomHotspot,
  selectedSwatch: RoomSwatch | null
): string {
  const swatchPart = selectedSwatch
    ? `, seçilen kumaş/malzeme tonu: ${selectedSwatch.name} (${selectedSwatch.material})`
    : ''
  return `Oda ${room.number} (${room.title}) içindeki "${hotspot.name}" parçasını (örnek ölçü: ${hotspot.dimensionsCm}${swatchPart}, örnek fiyat bandı: ${hotspot.examplePriceRange}) kendi evimin ölçüsüne ve renk tercihime göre Ankara Siteler atölyenizde sıfırdan ürettirmek istiyorum.`
}

interface DetailCardBodyProps {
  room: DemoRoom
  hotspot: RoomHotspot
  hotspotIndex: number
  totalHotspots: number
  selectedSwatchIndex: number
  onSelectSwatch: (index: number) => void
  onSelectSibling: (delta: number) => void
  onRequestBespoke: () => void
  onClose: () => void
}

function HotspotDetailCard({
  room,
  hotspot,
  hotspotIndex,
  totalHotspots,
  selectedSwatchIndex,
  onSelectSwatch,
  onSelectSibling,
  onRequestBespoke,
  onClose,
}: DetailCardBodyProps) {
  const swatches = hotspot.swatches ?? []
  const safeSwatchIdx =
    swatches.length > 0 ? clamp(selectedSwatchIndex, 0, swatches.length - 1) : 0
  const activeSwatch: RoomSwatch | null = swatches[safeSwatchIdx] ?? null

  return (
    <div
      data-cursor=""
      className="relative overflow-hidden border border-white/18 bg-[#121110]/94 text-white shadow-[0_28px_72px_rgba(0,0,0,0.62)] backdrop-blur-xl"
    >
      <BorderBeam duration={5.5} colorFrom="#C5A072" colorTo="#F7E8CE" borderWidth={2} />

      {/* Subtle live swatch accent hairline at top edge */}
      {activeSwatch ? (
        <div
          aria-hidden="true"
          className="h-[2px] w-full transition-colors duration-300"
          style={{
            background: `linear-gradient(90deg, #C5A072 0%, ${activeSwatch.hex} 52%, rgba(197,160,114,0.35) 100%)`,
          }}
        />
      ) : null}

      <div className="relative z-10 p-4 sm:p-5">
        {/* Top editorial meta + piece switcher + close */}
        <div className="flex items-center justify-between gap-2 border-b border-white/12 pb-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-[1px] w-3.5 shrink-0 bg-[#C5A072]" aria-hidden="true" />
            <span className="truncate text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#C5A072]">
              ODA {room.number} · ÖRNEK İŞÇİLİK · ÖLÇÜNÜZE ÖZEL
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
              className="mt-2 grid grid-cols-4 gap-1.5"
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
                    className={`group relative flex flex-col items-start gap-1 border p-1.5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A072] ${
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
                      className={`w-full truncate text-[9.5px] leading-tight ${
                        isSelected ? 'font-medium text-white' : 'text-stone-400 group-hover:text-stone-200'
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
                Örnek Fiyat Bandı
              </dt>
              <dd className="mt-0.5 font-display text-xl font-medium leading-none tracking-tight text-[#F4E4C8] sm:text-2xl tabular-nums">
                {hotspot.examplePriceRange}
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
        </dl>

        {/* Actions */}
        <div className="mt-3.5 flex flex-col gap-2">
          <MagneticButton
            type="button"
            variant="custom"
            shimmer
            onClick={onRequestBespoke}
            className="w-full justify-center border border-[#C5A072] bg-[#C5A072] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#141413] transition-colors hover:bg-[#D8B88A]"
          >
            <span>Bu Parçayı Ölçüme Göre Ürettir</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </MagneticButton>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex w-full items-center justify-center gap-2 border border-white/15 bg-white/5 px-4 py-2 text-[10.5px] font-medium uppercase tracking-[0.14em] text-stone-200 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <ZoomOut className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
            <span>Odaya Geri Dön (Geniş Açı)</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export function InteractiveRoomsExplorer({
  onRequestBespoke,
  externalRoomIndex,
  onRoomChange,
  activeRoomIndex: legacyRoomIndex,
  onActiveRoomChange: legacyOnRoomChange,
}: InteractiveRoomsExplorerProps) {
  const [internalRoomIndex, setInternalRoomIndex] = useState(0)
  const [roomDirection, setRoomDirection] = useState<1 | -1>(1)
  const [activeAngleIndex, setActiveAngleIndex] = useState(0)
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null)
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null)
  const [selectedSwatchIndex, setSelectedSwatchIndex] = useState(0)
  const [stageWidth, setStageWidth] = useState(1320)
  const [canParallax, setCanParallax] = useState(false)
  const [isDesktopLg, setIsDesktopLg] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  )

  const stageRef = useRef<HTMLDivElement | null>(null)
  const prevRoomIndexRef = useRef(0)

  // Live 3D mouse parallax MotionValues (zero React re-renders, ±1.4% max while zoomed)
  const rawParallaxX = useMotionValue(0)
  const rawParallaxY = useMotionValue(0)
  const springParallaxX = useSpring(rawParallaxX, { stiffness: 135, damping: 24, mass: 0.65 })
  const springParallaxY = useSpring(rawParallaxY, { stiffness: 135, damping: 24, mass: 0.65 })
  const parallaxX = useTransform(springParallaxX, (v) => `${v.toFixed(3)}%`)
  const parallaxY = useTransform(springParallaxY, (v) => `${v.toFixed(3)}%`)

  const controlledRoomIndex =
    typeof externalRoomIndex === 'number' ? externalRoomIndex : legacyRoomIndex

  const totalRooms = DEMO_ROOMS.length
  const rawIndex =
    typeof controlledRoomIndex === 'number' ? controlledRoomIndex : internalRoomIndex
  const currentRoomIndex =
    totalRooms > 0 ? ((rawIndex % totalRooms) + totalRooms) % totalRooms : 0
  const room = DEMO_ROOMS[currentRoomIndex] ?? DEMO_ROOMS[0]

  // Track room switch direction + reset angle, zoom & swatch when room changes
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
    setActiveAngleIndex(0)
    setSelectedSwatchIndex(0)
    rawParallaxX.set(0)
    rawParallaxY.set(0)
  }, [currentRoomIndex, rawParallaxX, rawParallaxY, totalRooms])

  // Reset swatch & parallax smoothly when switching or exiting hotspot
  useEffect(() => {
    setSelectedSwatchIndex(0)
    if (!activeHotspotId) {
      rawParallaxX.set(0)
      rawParallaxY.set(0)
    }
  }, [activeHotspotId, rawParallaxX, rawParallaxY])

  // Track lg breakpoint & fine pointer capability
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mqLg = window.matchMedia('(min-width: 1024px)')
    const mqFine = window.matchMedia('(pointer: fine)')
    const sync = () => {
      setIsDesktopLg(mqLg.matches)
      setCanParallax(mqFine.matches)
    }
    sync()
    mqLg.addEventListener('change', sync)
    mqFine.addEventListener('change', sync)
    return () => {
      mqLg.removeEventListener('change', sync)
      mqFine.removeEventListener('change', sync)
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

  // Preload adjacent rooms & current room angles so transitions have zero flash
  useEffect(() => {
    if (typeof Image === 'undefined' || totalRooms === 0) return
    const prevRoom = DEMO_ROOMS[(currentRoomIndex - 1 + totalRooms) % totalRooms]
    const nextRoom = DEMO_ROOMS[(currentRoomIndex + 1) % totalRooms]
    const urls = [
      prevRoom?.mainImage,
      nextRoom?.mainImage,
      ...room.angles.map((a) => a.image),
    ].filter((u): u is string => Boolean(u))

    urls.forEach((src) => {
      const img = new Image()
      img.src = src
    })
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

  const selectHotspot = useCallback(
    (hotspot: RoomHotspot, scrollToStage = false) => {
      setActiveAngleIndex(0)
      setActiveHotspotId((prev) => (prev === hotspot.id ? null : hotspot.id))
      setHoveredHotspotId(null)
      setSelectedSwatchIndex(0)
      if (scrollToStage && stageRef.current) {
        const rect = stageRef.current.getBoundingClientRect()
        if (rect.top < 72 || rect.bottom > window.innerHeight) {
          stageRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          })
        }
      }
    },
    []
  )

  const stepHotspot = useCallback(
    (delta: number) => {
      if (room.hotspots.length === 0) return
      const base = activeHotspotIndex >= 0 ? activeHotspotIndex : 0
      const nextIdx = (base + delta + room.hotspots.length) % room.hotspots.length
      setActiveAngleIndex(0)
      setSelectedSwatchIndex(0)
      setActiveHotspotId(room.hotspots[nextIdx].id)
    },
    [activeHotspotIndex, room.hotspots]
  )

  // Keyboard navigation: Escape exits zoom, Left/Right steps hotspots while zoomed
  useEffect(() => {
    if (!activeHotspot) return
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
  }, [activeHotspot, stepHotspot])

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
    const s = clamp(Math.max(2.15, activeHotspot.zoomScale || 2.15), 2.1, 2.4)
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

  // Wide-angle hover SVG callout stem (pin -> floating glass preview card)
  const hoverLeaderSvg = useMemo(() => {
    if (!hoveredHotspot || !isDesktopLg || activeHotspot) return null
    const x1 = hoveredHotspot.xPct * 10
    const y1 = hoveredHotspot.yPct * 6.25
    const goRight = hoveredHotspot.xPct < 62
    const goUp = hoveredHotspot.yPct > 28
    const elbowX = x1 + (goRight ? 34 : -34)
    const elbowY = y1 + (goUp ? -38 : 38)
    const endX = elbowX + (goRight ? 28 : -28)
    const pathD = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${elbowX.toFixed(1)} ${elbowY.toFixed(1)} L ${endX.toFixed(1)} ${elbowY.toFixed(1)}`
    return { x1, y1, endX, endY: elbowY, goRight, goUp, pathD }
  }, [activeHotspot, hoveredHotspot, isDesktopLg])

  const handleStageMouseMove = useCallback(
    (e: ReactMouseEvent<HTMLDivElement>) => {
      if (!activeHotspot || !canParallax) return
      const rect = e.currentTarget.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      // Subtle inverted camera drift (±1.4% max) for genuine physical camera presence
      rawParallaxX.set(clamp(-normX * 1.4, -1.4, 1.4))
      rawParallaxY.set(clamp(-normY * 1.4, -1.4, 1.4))
    },
    [activeHotspot, canParallax, rawParallaxX, rawParallaxY]
  )

  const handleStageMouseLeave = useCallback(() => {
    rawParallaxX.set(0)
    rawParallaxY.set(0)
  }, [rawParallaxX, rawParallaxY])

  const cardSideClass = activeHotspot && activeHotspot.xPct < 50 ? 'right-5' : 'left-5'

  const handleRequestCurrentHotspot = useCallback(() => {
    if (!activeHotspot) return
    const swatches = activeHotspot.swatches ?? []
    const chosenSwatch = swatches[clamp(selectedSwatchIndex, 0, Math.max(0, swatches.length - 1))] ?? null
    onRequestBespoke(buildBespokeMessage(room, activeHotspot, chosenSwatch))
  }, [activeHotspot, onRequestBespoke, room, selectedSwatchIndex])

  const handleRequestFullRoom = useCallback(() => {
    onRequestBespoke(
      `Oda ${room.number} (${room.title}) konseptindeki işçilik çizgisini beğendim. Kendi evimin ölçülerine ve malzeme/renk tercihime göre benzer bir özel üretim planı oluşturmak istiyorum.`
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
      aria-label="Örnek Konsept Odalar"
      className="relative border-b border-black/10 bg-[#F4F0EA] py-20 text-zinc-950 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Editorial Section Header (Anti-AI: crisp bronze hairline, zero rounded-full pills) */}
        <div className="flex flex-col gap-6 border-b border-black/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B58E63]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8C6740]">
                01 — {String(totalRooms).padStart(2, '0')} · Örnek Konsept Odalar
              </span>
            </div>

            <BlurRevealText
              as="h2"
              text="Yedi Konsept Oda, Sınırsız Özel Üretim."
              className="font-display text-3xl font-medium leading-[1.06] tracking-tight text-zinc-950 sm:text-5xl lg:text-[54px]"
            />

            <p className="max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
              Sabit katalog satmıyoruz — bu 7 konsept oda Siteler atölyemizdeki işçilik
              demolarımızdır. Bir mobilyaya tıklayın; sinematik kamerayla yakınlaşıp ölçüsünü,
              malzeme tonunu ve örnek fiyat bandını inceleyin, evinize göre sıfırdan üretelim.
            </p>
          </div>

          {/* Right status cue */}
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <div className="flex items-center gap-3 text-xs text-zinc-600">
              <span className="font-display text-2xl italic leading-none text-[#8C6740] tabular-nums">
                {room.number}
              </span>
              <span className="text-zinc-400">/</span>
              <span className="font-display text-lg leading-none text-zinc-500 tabular-nums">
                {String(totalRooms).padStart(2, '0')}
              </span>
              <span className="h-3.5 w-[1px] bg-black/15" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.16em] text-zinc-700">
                {room.styleTag}
              </span>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-zinc-600">
              <ZoomIn className="h-3.5 w-3.5 shrink-0 text-[#8C6740]" aria-hidden="true" />
              <span>Yakınlaşmak ve kumaş tonu seçmek için bronz noktalara dokunun</span>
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

        {/* ContainerScrollStage: 3D Perspective Unfold on Scroll */}
        <ContainerScrollStage maxRotateX={15} className="mt-5">
          <div
            ref={stageRef}
            className="relative overflow-hidden border border-black/18 bg-[#100F0E] shadow-[0_32px_84px_rgba(16,15,14,0.24)]"
          >
            <div
              data-cursor={activeHotspot ? 'GENİŞ AÇI' : 'İNCELE'}
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              className={`relative aspect-[16/10] w-full overflow-hidden select-none ${
                activeHotspot ? 'cursor-zoom-out' : 'cursor-default'
              }`}
              onClick={() => {
                if (activeHotspot) setActiveHotspotId(null)
              }}
            >
              {/* Outer Live Mouse Parallax Layer (±1.4% while zoomed, zero React re-renders) */}
              <motion.div
                style={
                  canParallax && activeHotspot
                    ? { x: parallaxX, y: parallaxY }
                    : undefined
                }
                className="absolute inset-0 will-change-transform"
              >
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
                      src={activeImageSrc}
                      alt={`Oda ${room.number} — ${room.title} (${currentAngle?.label ?? 'Ana Açı'})`}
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

                  {/* Soft editorial top/bottom edge legibility scrim in wide angle */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                      activeHotspot ? 'opacity-0' : 'opacity-100'
                    }`}
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(16,15,14,0.42) 0%, rgba(16,15,14,0.04) 24%, rgba(16,15,14,0) 64%, rgba(16,15,14,0.52) 100%)',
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
                                data-cursor={isSelected ? 'GENİŞ AÇI' : 'YAKLAŞ'}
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
                                aria-label={`${hotspot.code} ${hotspot.name} — ${hotspot.examplePriceRange} detaylarını gör`}
                                aria-pressed={isSelected}
                                className="group relative flex h-9 w-9 items-center justify-center sm:h-10 sm:w-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A072]"
                              >
                                {/* Double-ring bronze radar pulse */}
                                <span
                                  aria-hidden="true"
                                  className={`pointer-events-none absolute inset-0 border transition-all duration-500 ${
                                    isSelected
                                      ? 'scale-125 border-[#F4E4C8] opacity-95'
                                      : 'animate-ping border-[#C5A072]/75 opacity-60 [animation-duration:2.5s]'
                                  }`}
                                />
                                <span
                                  aria-hidden="true"
                                  className={`pointer-events-none absolute -inset-2 border transition-all duration-500 ${
                                    isSelected
                                      ? 'scale-110 border-[#C5A072]/70 opacity-90'
                                      : 'border-[#C5A072]/25 opacity-0 group-hover:scale-105 group-hover:border-[#C5A072]/70 group-hover:opacity-100'
                                  }`}
                                />

                                {/* Precision architectural frame */}
                                <span
                                  aria-hidden="true"
                                  className={`pointer-events-none absolute -inset-1 border transition-transform duration-300 ${
                                    isSelected
                                      ? 'scale-110 border-[#C5A072] bg-[#C5A072]/20 shadow-[0_0_20px_rgba(197,160,114,0.45)]'
                                      : 'border-white/40 bg-black/25 group-hover:scale-110 group-hover:border-[#C5A072]'
                                  }`}
                                />

                                {/* Core numbered bronze marker */}
                                <span
                                  className={`relative flex h-7 w-7 items-center justify-center border text-[10.5px] font-semibold tracking-wider tabular-nums shadow-[0_8px_22px_rgba(0,0,0,0.52)] transition-colors sm:h-8 sm:w-8 ${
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
              </motion.div>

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
                      <circle cx={hoverLeaderSvg.x1} cy={hoverLeaderSvg.y1} r={3.5} fill="#C5A072" />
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
                        <span className="font-display text-sm font-medium text-[#F4E4C8] tabular-nums">
                          {hoveredHotspot.examplePriceRange}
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
                    <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[#C5A072]/65" />
                    <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-[#C5A072]/65" />
                    <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#C5A072]/65" />
                    <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[#C5A072]/65" />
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

              {/* Top HUD Overlay: Room Title (wide angle) + Angle Tabs / Exit Zoom Button */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-3 p-3 sm:p-5">
                {/* Top-left caption */}
                <div className="pointer-events-auto max-w-[66%] sm:max-w-md" data-cursor="">
                  {activeHotspot ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveHotspotId(null)
                      }}
                      className="inline-flex items-center gap-2 border border-white/25 bg-[#121110]/90 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md transition-colors hover:border-[#C5A072] hover:bg-[#100F0E] cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
                      <span className="whitespace-nowrap">Odaya Geri Dön</span>
                      <span className="hidden border-l border-white/20 pl-2 text-[10px] text-stone-400 sm:inline">
                        ESC
                      </span>
                    </button>
                  ) : (
                    <div className="border-l-2 border-[#C5A072] bg-[#100F0E]/74 px-3.5 py-2 text-white backdrop-blur-md">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5A072]">
                        Oda {room.number} · {room.styleTag}
                      </p>
                      <p className="mt-0.5 font-display text-lg font-medium leading-tight text-white sm:text-2xl">
                        {room.title}
                      </p>
                    </div>
                  )}
                </div>

                {/* Top-right angle switcher (wide angle) or zoom badge (zoomed) */}
                <div
                  data-cursor=""
                  className="pointer-events-auto flex items-center gap-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  {activeHotspot ? (
                    <div className="hidden items-center gap-2 border border-[#C5A072]/60 bg-[#121110]/88 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.16em] text-[#F4E4C8] backdrop-blur-md sm:inline-flex">
                      <Maximize2 className="h-3 w-3 text-[#C5A072]" />
                      <span className="tabular-nums">
                        {zoomGeometry.scale.toFixed(2)}× Yakın Plan
                      </span>
                    </div>
                  ) : room.angles.length > 1 ? (
                    <div
                      role="group"
                      aria-label="Oda kamera açıları"
                      className="flex items-center border border-white/20 bg-[#100F0E]/84 p-0.5 backdrop-blur-md"
                    >
                      {room.angles.map((angle, idx) => {
                        const active = idx === activeAngleIndex
                        return (
                          <button
                            key={angle.id}
                            type="button"
                            onClick={() => setActiveAngleIndex(idx)}
                            className={`px-2.5 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.11em] whitespace-nowrap transition-colors cursor-pointer sm:px-3 ${
                              active
                                ? 'bg-[#F4F0EA] text-[#141413]'
                                : 'text-stone-300 hover:text-white'
                            }`}
                          >
                            {idx === 0 ? 'Ana Açı' : `Açı 0${idx + 1}`}
                          </button>
                        )
                      })}
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Wide-Angle Side Room Prev/Next Chevrons (Desktop) */}
              {!activeHotspot ? (
                <>
                  <button
                    type="button"
                    data-cursor="KEŞFET"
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
                    data-cursor="KEŞFET"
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
                  data-cursor=""
                  className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 border border-white/15 bg-[#121110]/88 px-4 py-2.5 text-xs text-stone-200 backdrop-blur-md sm:left-5 sm:right-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>
                    <strong className="font-medium text-white">{currentAngle?.label}</strong> açısı
                    görüntüleniyor — mobilya yakınlaştırması için Ana Açıya dönebilirsiniz.
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveAngleIndex(0)}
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
                        onSelectSwatch={setSelectedSwatchIndex}
                        onSelectSibling={stepHotspot}
                        onRequestBespoke={handleRequestCurrentHotspot}
                        onClose={() => setActiveHotspotId(null)}
                      />
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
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
                onSelectSwatch={setSelectedSwatchIndex}
                onSelectSibling={stepHotspot}
                onRequestBespoke={handleRequestCurrentHotspot}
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

          <MagneticButton
            type="button"
            variant="secondary"
            shimmer
            onClick={handleRequestFullRoom}
            className="self-start lg:self-auto"
          >
            <span>Bu Odayı Evime Göre Planla</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </MagneticButton>
        </div>

        {/* Clean Hairline-Bordered Room Furniture Inventory Strip (One-tap Zoom on Mobile & Desktop) */}
        <div className={`mt-5 grid grid-cols-1 gap-3 ${inventoryGridCols}`}>
          {room.hotspots.map((hotspot) => {
            const isSelected = activeHotspot?.id === hotspot.id
            const previewSwatches = hotspot.swatches ?? []
            return (
              <SpotlightCard
                key={hotspot.id}
                tone={isSelected ? 'dark' : 'light'}
                className={`border transition-colors ${
                  isSelected
                    ? 'border-[#141413] bg-[#141413] text-white'
                    : 'border-black/10 bg-[#FBF9F5] text-zinc-950 hover:border-[#B58E63]'
                }`}
              >
                <button
                  type="button"
                  data-cursor="YAKLAŞ"
                  onClick={() => selectHotspot(hotspot, true)}
                  aria-pressed={isSelected}
                  className="flex h-full w-full flex-col justify-between gap-4 p-4 text-left cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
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
                    className={`space-y-1 border-t pt-3 ${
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
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display text-base font-medium tabular-nums ${
                          isSelected ? 'text-[#F4E4C8]' : 'text-zinc-950'
                        }`}
                      >
                        {hotspot.examplePriceRange}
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

        {/* All 7 Concept Rooms Awwwards Editorial Hover-Preview Directory */}
        <div className="mt-16 border-t border-black/10 pt-12">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#B58E63]" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8C6740]">
                  01 — {String(totalRooms).padStart(2, '0')} · Tüm Konsept Odalar Dizini
                </span>
              </div>
              <h3 className="font-display text-2xl font-medium tracking-tight text-zinc-950 sm:text-3xl">
                Yedi Stüdyo Mekânına Tek Bakışta Geçiş Yapın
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
    </section>
  )
}

export default InteractiveRoomsExplorer
