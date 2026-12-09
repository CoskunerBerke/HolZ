import { useEffect, useId, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export interface BorderBeamProps {
  className?: string
  duration?: number
  colorFrom?: string
  colorTo?: string
  borderWidth?: number
  active?: boolean
}

export function BorderBeam({
  className = '',
  duration = 5.5,
  colorFrom = '#C5A072',
  colorTo = '#F7E8CE',
  borderWidth = 2,
  active = true,
}: BorderBeamProps) {
  const uid = useId().replace(/:/g, '')
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 })

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const updateSize = () => {
      const rect = el.getBoundingClientRect()
      const w = Math.round(rect.width)
      const h = Math.round(rect.height)
      setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }))
    }

    updateSize()

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateSize, { passive: true })
      return () => window.removeEventListener('resize', updateSize)
    }

    const ro = new ResizeObserver(updateSize)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  if (!active) return null

  const inset = borderWidth / 2
  const rectW = Math.max(0, size.w - borderWidth)
  const rectH = Math.max(0, size.h - borderWidth)

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-20 overflow-hidden ${className}`}
    >
      {size.w > 2 && size.h > 2 ? (
        <svg
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          fill="none"
          className="block h-full w-full"
        >
          <defs>
            <linearGradient
              id={`${uid}-beam`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor={colorFrom} stopOpacity="0.25" />
              <stop offset="38%" stopColor={colorFrom} stopOpacity="1" />
              <stop offset="72%" stopColor={colorTo} stopOpacity="1" />
              <stop offset="100%" stopColor={colorFrom} stopOpacity="0.3" />
            </linearGradient>
            <filter id={`${uid}-glow`} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <>
            {/* Luminous outer bronze aura */}
            <motion.rect
              x={inset}
              y={inset}
              width={rectW}
              height={rectH}
              pathLength={100}
              stroke={colorFrom}
              strokeWidth={Math.max(4.5, borderWidth * 2.5)}
              strokeOpacity="0.36"
              strokeLinecap="square"
              strokeDasharray="24 76"
              filter={`url(#${uid}-glow)`}
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: -100 }}
              transition={{
                duration,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
            {/* Razor-bright champagne-bronze primary beam */}
            <motion.rect
              x={inset}
              y={inset}
              width={rectW}
              height={rectH}
              pathLength={100}
              stroke={`url(#${uid}-beam)`}
              strokeWidth={borderWidth}
              strokeOpacity="1"
              strokeLinecap="square"
              strokeDasharray="22 78"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: -100 }}
              transition={{
                duration,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
            {/* Subtle counter-phase secondary glint on opposite corner */}
            <motion.rect
              x={inset}
              y={inset}
              width={rectW}
              height={rectH}
              pathLength={100}
              stroke={colorFrom}
              strokeWidth={Math.max(1.25, borderWidth * 0.7)}
              strokeOpacity="0.55"
              strokeLinecap="square"
              strokeDasharray="10 90"
              initial={{ strokeDashoffset: -50 }}
              animate={{ strokeDashoffset: -150 }}
              transition={{
                duration,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </>
        </svg>
      ) : null}
    </div>
  )
}
