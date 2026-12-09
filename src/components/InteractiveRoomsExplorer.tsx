import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Maximize2,
  Ruler,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { DEMO_ROOMS, type DemoRoom, type RoomHotspot } from '../data/rooms'
import {
  BlurRevealText,
  BorderBeam,
  FloatingRoomDock,
  MagneticButton,
  SpotlightCard,
  type FloatingRoomDockItem,
} from './effects'

export interface InteractiveRoomsExplorerProps {
  onRequestBespoke: (prefillMessage: string) => void
  activeRoomIndex?: number
  onActiveRoomChange?: (index: number) => void
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

function buildBespokeMessage(room: DemoRoom, hotspot: RoomHotspot): string {
  return `Oda ${room.number} (${room.title}) içindeki "${hotspot.name}" parçasını (örnek ölçü: ${hotspot.dimensionsCm}, örnek fiyat bandı: ${hotspot.examplePriceRange}) kendi evimin ölçüsüne, kumaşına ve renk tercihime göre sıfırdan ürettirmek istiyorum.`
}

interface DetailCardBodyProps {
  room: DemoRoom
  hotspot: RoomHotspot
  hotspotIndex: number
  totalHotspots: number
  onSelectSibling: (delta: number) => void
  onRequestBespoke: () => void
  onClose: () => void
}

function HotspotDetailCard({
  room,
  hotspot,
  hotspotIndex,
  totalHotspots,
  onSelectSibling,
  onRequestBespoke,
  onClose,
}: DetailCardBodyProps) {
  return (
    <div className="relative overflow-hidden border border-white/15 bg-[#141413]/95 text-white shadow-[0_24px_64px_rgba(0,0,0,0.55)] backdrop-blur-md">
      <BorderBeam duration={8} colorFrom="#C5A072" colorTo="#F4E4C8" borderWidth={1.25} />

      <div className="relative z-10 p-4 sm:p-5">
        {/* Top editorial meta + piece switcher + close */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-[1px] w-4 shrink-0 bg-[#C5A072]" aria-hidden="true" />
            <span className="truncate text-[10px] font-medium uppercase tracking-[0.2em] text-[#C5A072]">
              Oda {room.number} · Örnek Parça {hotspot.code}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onSelectSibling(-1)}
              aria-label="Önceki mobilya parçası"
              className="inline-flex h-7 w-7 items-center justify-center border border-white/15 bg-white/5 text-stone-300 transition-colors hover:border-[#C5A072] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="px-1 text-[10px] font-medium tabular-nums text-stone-400">
              {String(hotspotIndex + 1).padStart(2, '0')}/{String(totalHotspots).padStart(2, '0')}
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
        <div className="mt-3 space-y-0.5">
          <p className="text-[10.5px] uppercase tracking-[0.18em] text-stone-400">{hotspot.category}</p>
          <h3 className="font-display text-xl font-medium leading-[1.12] tracking-tight text-white sm:text-2xl">
            {hotspot.name}
          </h3>
        </div>

        {/* Architectural specification ledger */}
        <dl className="mt-3 divide-y divide-white/10 border-y border-white/10 text-xs">
          <div className="py-2.5">
            <dt className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-stone-400">
              <Ruler className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" aria-hidden="true" />
              <span>Örnek Ölçü</span>
            </dt>
            <dd className="mt-1 font-medium text-white tabular-nums">{hotspot.dimensionsCm}</dd>
            <dd className="mt-0.5 text-[11px] text-stone-400">
              Evinizin ölçüsüne göre birebir değiştirilebilir
            </dd>
          </div>

          <div className="py-2.5">
            <dt className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-stone-400">
              <Layers className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" aria-hidden="true" />
              <span>Malzeme &amp; İşçilik</span>
            </dt>
            <dd className="mt-1 leading-relaxed text-stone-200">{hotspot.materials}</dd>
          </div>

          <div className="py-2.5">
            <dt className="text-[10px] uppercase tracking-[0.16em] text-stone-400">
              Örnek Fiyat Bandı
            </dt>
            <dd className="mt-1 font-display text-xl font-medium leading-none tracking-tight text-[#F4E4C8] sm:text-2xl tabular-nums">
              {hotspot.examplePriceRange}
            </dd>
            <dd className="mt-1 text-[11px] text-stone-400">
              Seçilen ölçü, kumaş ve taş/ahşap detayına göre özel hesaplanır
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-stone-400">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" aria-hidden="true" />
              <span>Üretim Süresi</span>
            </dt>
            <dd className="font-medium text-stone-200 tabular-nums">{hotspot.leadTime}</dd>
          </div>
        </dl>

        <p className="mt-3 text-[11px] leading-relaxed text-stone-400">{hotspot.note}</p>

        {/* Actions */}
        <div className="mt-4 flex flex-col gap-2">
          <MagneticButton
            type="button"
            variant="custom"
            shimmer
            onClick={onRequestBespoke}
            className="w-full justify-center border border-[#C5A072] bg-[#C5A072] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#141413] transition-colors hover:bg-[#D4B388]"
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
  activeRoomIndex: controlledRoomIndex,
  onActiveRoomChange,
}: InteractiveRoomsExplorerProps) {
  const prefersReducedMotion = useReducedMotion()
  const [internalRoomIndex, setInternalRoomIndex] = useState(0)
  const [activeAngleIndex, setActiveAngleIndex] = useState(0)
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null)
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null)
  const [isDesktopLg, setIsDesktopLg] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  )

  const stageRef = useRef<HTMLDivElement | null>(null)

  const totalRooms = DEMO_ROOMS.length
  const rawIndex =
    typeof controlledRoomIndex === 'number' ? controlledRoomIndex : internalRoomIndex
  const currentRoomIndex =
    totalRooms > 0 ? ((rawIndex % totalRooms) + totalRooms) % totalRooms : 0
  const room = DEMO_ROOMS[currentRoomIndex] ?? DEMO_ROOMS[0]

  // Reset angle & zoom when parent changes activeRoomIndex
  useEffect(() => {
    setActiveHotspotId(null)
    setHoveredHotspotId(null)
    setActiveAngleIndex(0)
  }, [currentRoomIndex])

  // Track lg breakpoint for smart opposite-side framing & card placement
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktopLg(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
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
      setActiveHotspotId(null)
      setHoveredHotspotId(null)
      setActiveAngleIndex(0)
      if (typeof controlledRoomIndex !== 'number') {
        setInternalRoomIndex(next)
      }
      onActiveRoomChange?.(next)
    },
    [controlledRoomIndex, onActiveRoomChange, totalRooms]
  )

  const activeHotspotIndex = useMemo(() => {
    if (!activeHotspotId) return -1
    return room.hotspots.findIndex((h) => h.id === activeHotspotId)
  }, [activeHotspotId, room.hotspots])

  const activeHotspot: RoomHotspot | null =
    activeHotspotIndex >= 0 ? room.hotspots[activeHotspotIndex] : null

  const selectHotspot = useCallback((hotspot: RoomHotspot, scrollToStage = false) => {
    setActiveAngleIndex(0)
    setActiveHotspotId((prev) => (prev === hotspot.id ? null : hotspot.id))
    setHoveredHotspotId(null)
    if (scrollToStage && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect()
      if (rect.top < 72 || rect.bottom > window.innerHeight) {
        stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [])

  const stepHotspot = useCallback(
    (delta: number) => {
      if (room.hotspots.length === 0) return
      const base = activeHotspotIndex >= 0 ? activeHotspotIndex : 0
      const nextIdx = (base + delta + room.hotspots.length) % room.hotspots.length
      setActiveAngleIndex(0)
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

  const currentAngle = room.angles[activeAngleIndex] ?? room.angles[0]
  const activeImageSrc = activeHotspot ? room.mainImage : (currentAngle?.image ?? room.mainImage)
  const isMainAngle = activeAngleIndex === 0 || Boolean(activeHotspot)

  // Mathematically clamped Framer Motion camera zoom (translate AFTER scale: maxShift = ((s - 1) / 2) * 100)
  // Guarantees ZERO black/empty edge exposure even for corner hotspots across all 7 rooms.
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
    const s = clamp(activeHotspot.zoomScale || 2.0, 1.65, 2.35)
    const maxShift = ((s - 1) / 2) * 100
    // On lg+ desktop, offset the focused piece opposite the floating BorderBeam detail card
    const desiredScreenX = isDesktopLg ? (activeHotspot.xPct < 50 ? 33 : 67) : 50
    const desiredScreenY = 50
    const rawTx = desiredScreenX - 50 + s * (50 - activeHotspot.xPct)
    const rawTy = desiredScreenY - 50 + s * (50 - activeHotspot.yPct)
    const tx = clamp(rawTx, -maxShift, maxShift)
    const ty = clamp(rawTy, -maxShift, maxShift)
    const projX = clamp(50 + s * (activeHotspot.xPct - 50) + tx, 8, 92)
    const projY = clamp(50 + s * (activeHotspot.yPct - 50) + ty, 8, 92)
    return { scale: s, tx, ty, projX, projY }
  }, [activeHotspot, isDesktopLg])

  const cardSideClass = activeHotspot && activeHotspot.xPct < 50 ? 'right-5' : 'left-5'

  const handleRequestCurrentHotspot = useCallback(() => {
    if (!activeHotspot) return
    onRequestBespoke(buildBespokeMessage(room, activeHotspot))
  }, [activeHotspot, onRequestBespoke, room])

  const handleRequestFullRoom = useCallback(() => {
    onRequestBespoke(
      `Oda ${room.number} (${room.title}) konseptindeki işçilik çizgisini beğendim. Kendi evimin ölçülerine ve renk tercihime göre benzer bir özel üretim planı oluşturmak istiyorum.`
    )
  }, [onRequestBespoke, room])

  const springTransition = prefersReducedMotion
    ? { duration: 0.2 }
    : { type: 'spring' as const, stiffness: 120, damping: 22, mass: 0.9 }

  const inventoryGridCols =
    room.hotspots.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-5'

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
              demolarımızdır. Bir mobilyaya tıklayın; kamerayla yakınlaşıp ölçü, malzeme ve örnek
              fiyat bandını inceleyin, evinize göre sıfırdan üretelim.
            </p>
          </div>

          {/* Right status cue + quick full-room inquiry */}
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
              <span>Yakınlaşmak için odadaki numaralı bronz noktalara dokunun</span>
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

        {/* Interactive Cinema Zoom Stage (16:10, zero-edge-gap spring camera) */}
        <div
          ref={stageRef}
          className="relative mt-5 overflow-hidden border border-black/15 bg-[#141413] shadow-[0_24px_64px_rgba(20,20,19,0.16)]"
        >
          <div
            className={`relative aspect-[16/10] w-full overflow-hidden select-none ${
              activeHotspot ? 'cursor-zoom-out' : 'cursor-default'
            }`}
            onClick={() => {
              if (activeHotspot) setActiveHotspotId(null)
            }}
          >
            {/* Camera Motion Rig */}
            <motion.div
              className="absolute inset-0 origin-center will-change-transform"
              animate={{
                scale: zoomGeometry.scale,
                x: `${zoomGeometry.tx}%`,
                y: `${zoomGeometry.ty}%`,
              }}
              transition={springTransition}
            >
              {/* Cross-dissolve room/angle image stack (zero black flash) */}
              <AnimatePresence mode="sync" initial={false}>
                <motion.img
                  key={`${room.id}-${activeImageSrc}`}
                  src={activeImageSrc}
                  alt={`Oda ${room.number} — ${room.title} (${currentAngle?.label ?? 'Ana Açı'})`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.15 : 0.52, ease: [0.22, 1, 0.36, 1] }}
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Soft editorial bottom/top edge legibility scrim in wide angle */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                  activeHotspot ? 'opacity-0' : 'opacity-100'
                }`}
                style={{
                  background:
                    'linear-gradient(180deg, rgba(20,20,19,0.44) 0%, rgba(20,20,19,0.06) 24%, rgba(20,20,19,0) 62%, rgba(20,20,19,0.56) 100%)',
                }}
              />

              {/* Interactive Bronze Furniture Hotspots (pixel-locked to room mainImage) */}
              {isMainAngle
                ? room.hotspots.map((hotspot) => {
                    const isSelected = activeHotspot?.id === hotspot.id
                    const isDimmed = Boolean(activeHotspot) && !isSelected
                    const isHovered = hoveredHotspotId === hotspot.id
                    const tooltipAlignX =
                      hotspot.xPct > 72
                        ? 'right-0'
                        : hotspot.xPct < 24
                        ? 'left-0'
                        : 'left-1/2 -translate-x-1/2'
                    const tooltipAlignY =
                      hotspot.yPct < 22 ? 'top-full mt-2.5' : 'bottom-full mb-2.5'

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
                            opacity: isDimmed ? 0.36 : 1,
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
                            aria-label={`${hotspot.code} ${hotspot.name} — ${hotspot.examplePriceRange} detaylarını gör`}
                            aria-pressed={isSelected}
                            className="group relative flex h-8 w-8 items-center justify-center sm:h-9 sm:w-9 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A072]"
                          >
                            {/* Pulsing bronze target halo */}
                            {!prefersReducedMotion ? (
                              <span
                                aria-hidden="true"
                                className={`pointer-events-none absolute inset-0 border transition-all duration-500 ${
                                  isSelected
                                    ? 'scale-125 border-[#F4E4C8] opacity-90'
                                    : 'animate-ping border-[#C5A072]/75 opacity-60 [animation-duration:2.6s]'
                                }`}
                              />
                            ) : null}

                            {/* Precision architectural crosshair frame */}
                            <span
                              aria-hidden="true"
                              className={`pointer-events-none absolute -inset-1 border transition-transform duration-300 ${
                                isSelected
                                  ? 'scale-110 border-[#C5A072] bg-[#C5A072]/15'
                                  : 'border-white/35 bg-black/20 group-hover:scale-110 group-hover:border-[#C5A072]'
                              }`}
                            />

                            {/* Core numbered marker */}
                            <span
                              className={`relative flex h-7 w-7 items-center justify-center border text-[10.5px] font-semibold tracking-wider tabular-nums shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-colors sm:h-8 sm:w-8 ${
                                isSelected
                                  ? 'border-[#F4E4C8] bg-[#C5A072] text-[#141413]'
                                  : 'border-[#C5A072]/90 bg-[#141413]/90 text-[#F4E4C8] group-hover:bg-[#C5A072] group-hover:text-[#141413]'
                              }`}
                            >
                              {hotspot.code}
                            </span>
                          </button>

                          {/* Desktop Hover Architectural Tooltip (wide angle only) */}
                          {!activeHotspot && isHovered ? (
                            <div
                              className={`pointer-events-none absolute hidden lg:block ${tooltipAlignX} ${tooltipAlignY} z-40 w-max max-w-[260px] border border-[#C5A072]/70 bg-[#141413]/95 px-3.5 py-2.5 text-left text-white shadow-[0_14px_34px_rgba(0,0,0,0.48)] backdrop-blur-md`}
                            >
                              <p className="text-[9.5px] uppercase tracking-[0.2em] text-[#C5A072]">
                                {hotspot.category} · Tıkla &amp; Yakınlaş
                              </p>
                              <p className="mt-0.5 text-xs font-medium leading-snug text-white">
                                {hotspot.name}
                              </p>
                              <p className="mt-1 font-display text-sm font-medium text-[#F4E4C8] tabular-nums">
                                {hotspot.examplePriceRange}
                              </p>
                            </div>
                          ) : null}
                        </motion.div>
                      </div>
                    )
                  })
                : null}
            </motion.div>

            {/* Cinematic Editorial Vignette Spotlight focused on active furniture */}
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
                    background: `radial-gradient(circle at ${zoomGeometry.projX}% ${zoomGeometry.projY}%, rgba(20,20,19,0) 16%, rgba(20,20,19,0.28) 44%, rgba(14,14,13,0.68) 100%)`,
                  }}
                />
              ) : null}
            </AnimatePresence>

            {/* Top HUD Overlay: Room Title (wide angle) + Angle Tabs / Exit Zoom Button */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-3 p-3 sm:p-5">
              {/* Top-left caption */}
              <div className="pointer-events-auto max-w-[64%] sm:max-w-md">
                {activeHotspot ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setActiveHotspotId(null)
                    }}
                    className="inline-flex items-center gap-2 border border-white/25 bg-[#141413]/90 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md transition-colors hover:border-[#C5A072] hover:bg-[#141413] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
                    <span className="whitespace-nowrap">Odaya Geri Dön</span>
                    <span className="hidden border-l border-white/20 pl-2 text-[10px] text-stone-400 sm:inline">
                      ESC
                    </span>
                  </button>
                ) : (
                  <div className="border-l-2 border-[#C5A072] bg-[#141413]/72 px-3.5 py-2 text-white backdrop-blur-sm">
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
                className="pointer-events-auto flex items-center gap-1"
                onClick={(e) => e.stopPropagation()}
              >
                {activeHotspot ? (
                  <div className="hidden items-center gap-2 border border-[#C5A072]/50 bg-[#141413]/85 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.16em] text-[#F4E4C8] backdrop-blur-md sm:inline-flex">
                    <Maximize2 className="h-3 w-3 text-[#C5A072]" />
                    <span className="tabular-nums">
                      {zoomGeometry.scale.toFixed(1)}× Yakın Plan
                    </span>
                  </div>
                ) : room.angles.length > 1 ? (
                  <div
                    role="group"
                    aria-label="Oda kamera açıları"
                    className="flex items-center border border-white/20 bg-[#141413]/82 p-0.5 backdrop-blur-md"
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
                  onClick={(e) => {
                    e.stopPropagation()
                    selectRoom(currentRoomIndex - 1)
                  }}
                  aria-label="Önceki oda"
                  className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-[#141413]/75 text-white backdrop-blur-sm transition-colors hover:border-[#C5A072] hover:bg-[#141413] lg:inline-flex cursor-pointer"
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
                  className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-[#141413]/75 text-white backdrop-blur-sm transition-colors hover:border-[#C5A072] hover:bg-[#141413] lg:inline-flex cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            ) : null}

            {/* Alternate Angle Notice Strip (prompt to return to Main Angle for hotspots) */}
            {!activeHotspot && !isMainAngle ? (
              <div
                className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 border border-white/15 bg-[#141413]/88 px-4 py-2.5 text-xs text-stone-200 backdrop-blur-md sm:left-5 sm:right-auto"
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

            {/* Desktop Floating BorderBeam Detail Box (Opposite half of stage so zoomed piece stays 100% unobstructed) */}
            <AnimatePresence>
              {activeHotspot ? (
                <motion.div
                  key={`desktop-card-${activeHotspot.id}`}
                  initial={{
                    opacity: 0,
                    x: activeHotspot.xPct < 50 ? 28 : -28,
                  }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{
                    opacity: 0,
                    x: activeHotspot.xPct < 50 ? 20 : -20,
                  }}
                  transition={{ duration: prefersReducedMotion ? 0.15 : 0.36, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className={`absolute top-16 bottom-4 z-40 hidden w-[356px] flex-col overflow-y-auto xl:w-[392px] lg:flex ${cardSideClass}`}
                >
                  <div className="my-auto">
                    <HotspotDetailCard
                      room={room}
                      hotspot={activeHotspot}
                      hotspotIndex={activeHotspotIndex}
                      totalHotspots={room.hotspots.length}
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

        {/* Mobile & Tablet Detail Card (Flows cleanly below the 16:10 stage — zero overlap, zero overflow) */}
        <AnimatePresence>
          {activeHotspot ? (
            <motion.div
              key={`mobile-card-${activeHotspot.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 lg:hidden"
            >
              <HotspotDetailCard
                room={room}
                hotspot={activeHotspot}
                hotspotIndex={activeHotspotIndex}
                totalHotspots={room.hotspots.length}
                onSelectSibling={stepHotspot}
                onRequestBespoke={handleRequestCurrentHotspot}
                onClose={() => setActiveHotspotId(null)}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Room Editorial Context Strip */}
        <div className="mt-6 flex flex-col gap-4 border-y border-black/10 py-5 lg:flex-row lg:items-center lg:justify-between">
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
                        <span>{isSelected ? 'Odakta' : 'İncele'}</span>
                        <ZoomIn className="h-3 w-3 shrink-0" />
                      </span>
                    </div>
                  </div>
                </button>
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default InteractiveRoomsExplorer
