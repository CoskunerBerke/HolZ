import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'

export interface SpotlightCardProps {
  children: ReactNode
  className?: string
  tone?: 'light' | 'dark'
  spotlightColor?: string
}

export function SpotlightCard({
  children,
  className = '',
  tone = 'light',
  spotlightColor,
}: SpotlightCardProps) {
  const [enablePointerGlow, setEnablePointerGlow] = useState(false)
  const [hovered, setHovered] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    setEnablePointerGlow(isFinePointer)
  }, [])

  const resolvedColor =
    spotlightColor ??
    (tone === 'dark' ? 'rgba(197, 160, 114, 0.26)' : 'rgba(197, 160, 114, 0.20)')

  const background = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${resolvedColor}, transparent 68%)`
  const borderRim = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(232, 201, 155, 0.65), transparent 72%)`

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enablePointerGlow) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const surfaceTone =
    tone === 'dark'
      ? 'border-white/15 bg-[#161514] text-white hover:border-[#C5A072]/65'
      : 'border-black/10 bg-white text-[#1C1B19] hover:border-[#B58E63]/75'

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        if (enablePointerGlow) setHovered(true)
      }}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden border transition-all duration-300 ${surfaceTone} ${
        hovered ? 'shadow-[0_14px_38px_rgba(16,15,14,0.09)]' : ''
      } ${className}`}
    >
      {enablePointerGlow ? (
        <>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background,
              opacity: hovered ? 1 : 0,
            }}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] transition-opacity duration-300"
            style={{
              background: borderRim,
              opacity: hovered ? 1 : 0,
            }}
          />
        </>
      ) : null}
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  )
}
