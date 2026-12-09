import { useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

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
  duration = 9,
  colorFrom = '#C5A072',
  colorTo = '#F4E4C8',
  borderWidth = 1.25,
  active = true,
}: BorderBeamProps) {
  const uid = useId().replace(/:/g, '')
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 })
  const prefersReducedMotion = useReducedMotion()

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
              <stop offset="0%" stopColor={colorFrom} stopOpacity="0.18" />
              <stop offset="45%" stopColor={colorFrom} stopOpacity="0.95" />
              <stop offset="72%" stopColor={colorTo} stopOpacity="1" />
              <stop offset="100%" stopColor={colorFrom} stopOpacity="0.22" />
            </linearGradient>
          </defs>

          {prefersReducedMotion ? (
            <rect
              x={inset}
              y={inset}
              width={rectW}
              height={rectH}
              stroke={colorFrom}
              strokeOpacity="0.45"
              strokeWidth={borderWidth}
            />
          ) : (
            <>
              {/* Subtle atmospheric bronze halo */}
              <motion.rect
                x={inset}
                y={inset}
                width={rectW}
                height={rectH}
                pathLength={100}
                stroke={`url(#${uid}-beam)`}
                strokeWidth={borderWidth * 2.6}
                strokeOpacity="0.22"
                strokeLinecap="square"
                strokeDasharray="18 82"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: -100 }}
                transition={{
                  duration,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
              {/* Razor-sharp 1px architectural bronze light beam */}
              <motion.rect
                x={inset}
                y={inset}
                width={rectW}
                height={rectH}
                pathLength={100}
                stroke={`url(#${uid}-beam)`}
                strokeWidth={borderWidth}
                strokeOpacity="0.96"
                strokeLinecap="square"
                strokeDasharray="16 84"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: -100 }}
                transition={{
                  duration,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            </>
          )}
        </svg>
      ) : null}
    </div>
  )
}
