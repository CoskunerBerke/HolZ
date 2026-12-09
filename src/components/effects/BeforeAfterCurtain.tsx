import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export interface BeforeAfterCurtainProps {
  beforeSrc: string
  afterSrc: string
  beforeLabel?: string
  afterLabel?: string
  initialPercent?: number
  className?: string
}

export function BeforeAfterCurtain({
  beforeSrc,
  afterSrc,
  beforeLabel = 'İlham / Plan',
  afterLabel = 'Özel Üretim Sonuç',
  initialPercent = 50,
  className = '',
}: BeforeAfterCurtainProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [percent, setPercent] = useState<number>(() =>
    Math.max(6, Math.min(94, initialPercent))
  )
  const [dragging, setDragging] = useState(false)

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0) return
    const next = ((clientX - rect.left) / rect.width) * 100
    setPercent(Math.max(5, Math.min(95, next)))
  }

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setDragging(true)
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Ignore pointer capture rejection on synthetic events
    }
    updateFromClientX(e.clientX)
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    updateFromClientX(e.clientX)
  }

  const handlePointerUp = () => {
    setDragging(false)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPercent((p) => Math.max(5, p - 4))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPercent((p) => Math.min(95, p + 4))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setPercent(5)
    } else if (e.key === 'End') {
      e.preventDefault()
      setPercent(95)
    }
  }

  const clipInset = `inset(0 ${(100 - percent).toFixed(2)}% 0 0)`

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Önce ve sonra görsel karşılaştırma perdesi"
      aria-valuemin={5}
      aria-valuemax={95}
      aria-valuenow={Math.round(percent)}
      data-cursor="SÜRÜKLE"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`relative aspect-[16/10] w-full select-none overflow-hidden border border-black/15 bg-[#100F0E] touch-pan-y cursor-ew-resize ${className}`}
    >
      {/* After image (full width base) */}
      <img
        src={afterSrc}
        alt={afterLabel}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="pointer-events-none block h-full w-full object-cover"
      />

      {/* Before image clipped dynamically (Safari/WebKit compatible) */}
      <div
        aria-hidden="true"
        style={{
          clipPath: clipInset,
          WebkitClipPath: clipInset,
        }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={beforeSrc}
          alt={beforeLabel}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="block h-full w-full object-cover"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute left-3.5 top-3.5 z-10 border border-white/15 bg-[#100F0E]/82 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4F0EA] backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-3.5 top-3.5 z-10 border border-[#C5A072]/60 bg-[#100F0E]/88 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4E4C8] backdrop-blur-sm">
        {afterLabel}
      </span>

      {/* Glowing brushed-bronze curtain divider & handle */}
      <div
        aria-hidden="true"
        style={{ left: `${percent}%` }}
        className="pointer-events-none absolute inset-y-0 z-20 -ml-[1px] w-[2px] bg-[#C5A072] shadow-[0_0_18px_rgba(197,160,114,0.85)]"
      >
        <div
          className={`absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#C5A072] bg-[#100F0E]/92 text-[#F4E4C8] shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform duration-150 ${
            dragging ? 'scale-110' : 'scale-100'
          }`}
        >
          <ChevronLeft className="h-3.5 w-3.5 -mr-0.5" />
          <ChevronRight className="h-3.5 w-3.5 -ml-0.5" />
        </div>
      </div>
    </div>
  )
}
