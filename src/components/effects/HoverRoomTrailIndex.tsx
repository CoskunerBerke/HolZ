import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { getRoomImageVariant } from '../../lib/roomImages'

export interface HoverRoomTrailItem {
  id: string
  number: string
  title: string
  styleTag: string
  areaEstimate: string
  pieceCount: number
  previewImage: string
}

export interface HoverRoomTrailIndexProps {
  items: ReadonlyArray<HoverRoomTrailItem>
  activeRoomId?: string
  onSelectRoom: (roomId: string, index: number) => void
  className?: string
}

export function HoverRoomTrailIndex({
  items,
  activeRoomId,
  onSelectRoom,
  className = '',
}: HoverRoomTrailIndexProps) {
  const [canFloatPreview, setCanFloatPreview] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const lastXRef = useRef<number>(0)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const rawRotate = useMotionValue(0)

  const previewX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.5 })
  const previewY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.5 })
  const previewRotate = useSpring(rawRotate, { stiffness: 220, damping: 20 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const media = window.matchMedia('(pointer: fine)')
    const sync = () => setCanFloatPreview(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  const handleContainerMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canFloatPreview) return
    const vx = e.clientX - lastXRef.current
    lastXRef.current = e.clientX

    // Position floating 280x175 preview cleanly near cursor without overflowing viewport right edge
    const previewW = 280
    const previewH = 175
    const preferRight = e.clientX + 34 + previewW < window.innerWidth - 16
    const targetX = preferRight ? e.clientX + 28 : e.clientX - previewW - 28
    const targetY = Math.max(
      76,
      Math.min(window.innerHeight - previewH - 20, e.clientY - previewH / 2)
    )

    rawX.set(targetX)
    rawY.set(targetY)
    rawRotate.set(Math.max(-7, Math.min(7, vx * 0.45)))
  }

  const handleContainerLeave = () => {
    setHoveredIdx(null)
    rawRotate.set(0)
  }

  if (items.length === 0) return null

  const activeHoverItem = hoveredIdx !== null ? items[hoveredIdx] : null

  return (
    <div
      onMouseMove={handleContainerMouseMove}
      onMouseLeave={handleContainerLeave}
      className={`relative ${className}`}
    >
      {/* Floating Awwwards 3D-tilted studio room preview (desktop pointer:fine only) */}
      {canFloatPreview ? (
        <motion.div
          aria-hidden="true"
          style={{
            x: previewX,
            y: previewY,
            rotate: previewRotate,
          }}
          animate={{
            opacity: activeHoverItem ? 1 : 0,
            scale: activeHoverItem ? 1 : 0.88,
          }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed left-0 top-0 z-50 h-[175px] w-[280px] overflow-hidden border border-[#C5A072]/75 bg-[#100F0E] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        >
          {items.map((item, idx) => (
            <img
              key={item.id}
              src={getRoomImageVariant(item.previewImage, 960)}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-250 ${
                idx === hoveredIdx ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#100F0E]/90 via-[#100F0E]/45 to-transparent px-3.5 pb-2.5 pt-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#C5A072]">
              {activeHoverItem ? `Oda ${activeHoverItem.number} · ${activeHoverItem.styleTag}` : ''}
            </p>
          </div>
        </motion.div>
      ) : null}

      {/* Editorial 7-Room Index Directory */}
      <div className="divide-y divide-black/12 border-y border-black/12">
        {items.map((item, idx) => {
          const isActive = item.id === activeRoomId
          const isHovered = idx === hoveredIdx

          return (
            <button
              key={item.id}
              type="button"
              data-cursor="KEŞFET"
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
              onClick={() => onSelectRoom(item.id, idx)}
              className={`group relative flex w-full items-center justify-between gap-4 px-2 py-5 text-left transition-colors duration-300 cursor-pointer sm:px-4 sm:py-6 ${
                isActive
                  ? 'bg-[#141413] text-[#F4F0EA]'
                  : 'bg-transparent text-[#141413] hover:bg-[#EAE3D8]/70'
              }`}
            >
              {/* Left active bronze vertical rule */}
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-[3px] transition-colors duration-300 ${
                  isActive
                    ? 'bg-[#C5A072]'
                    : isHovered
                      ? 'bg-[#B58E63]/70'
                      : 'bg-transparent'
                }`}
              />

              <div className="flex min-w-0 flex-1 items-center gap-3.5 sm:gap-5 lg:gap-7">
                {/* Mobile crisp 16:10 thumbnail (320w ~13 KB instead of 600 KB 2.5K!) */}
                <div className="relative h-14 w-20 shrink-0 overflow-hidden border border-black/15 bg-[#141413] sm:h-14 sm:w-22 lg:hidden">
                  <img
                    src={getRoomImageVariant(item.previewImage, 320)}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 block h-full w-full object-cover"
                  />
                </div>

                <span
                  className={`hidden font-display text-2xl italic leading-none tabular-nums transition-colors sm:text-3xl lg:inline ${
                    isActive
                      ? 'text-[#C5A072]'
                      : 'text-[#8C6740]/75 group-hover:text-[#8C6740]'
                  }`}
                >
                  {item.number}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <span className="line-clamp-2 font-display text-[19px] font-medium leading-snug transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl lg:truncate lg:text-[1.75rem]">
                      {item.title}
                    </span>
                    <span
                      className={`hidden text-[11px] font-medium uppercase tracking-[0.18em] md:inline ${
                        isActive ? 'text-[#C5A072]' : 'text-[#8C6740]'
                      }`}
                    >
                      · {item.styleTag}
                    </span>
                  </div>
                  <p
                    className={`mt-1 truncate text-[11.5px] sm:text-xs ${
                      isActive ? 'text-stone-400' : 'text-zinc-500'
                    }`}
                  >
                    {item.areaEstimate}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3 sm:gap-6">
                <span
                  className={`hidden text-[11px] font-semibold uppercase tracking-[0.16em] sm:inline whitespace-nowrap ${
                    isActive ? 'text-stone-300' : 'text-zinc-600'
                  }`}
                >
                  {item.pieceCount} Örnek Parça
                </span>
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center transition-all duration-300 sm:h-9 sm:w-9 sm:border ${
                    isActive
                      ? 'bg-[#C5A072] text-[#141413] sm:border-[#C5A072]'
                      : 'text-zinc-600 sm:border-black/15 sm:text-zinc-700 group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-white'
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
