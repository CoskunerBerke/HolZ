import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion'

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
  const prefersReducedMotion = useReducedMotion()
  const [enablePointerGlow, setEnablePointerGlow] = useState(false)
  const [hovered, setHovered] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    setEnablePointerGlow(isFinePointer && !prefersReducedMotion)
  }, [prefersReducedMotion])

  const resolvedColor =
    spotlightColor ??
    (tone === 'dark' ? 'rgba(197, 160, 114, 0.18)' : 'rgba(197, 160, 114, 0.14)')

  const background = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${resolvedColor}, transparent 72%)`

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enablePointerGlow) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const surfaceTone =
    tone === 'dark'
      ? 'border-white/15 bg-[#191816] text-white hover:border-[#C5A072]/50'
      : 'border-black/10 bg-white text-[#1C1B19] hover:border-[#B58E63]/60'

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        if (enablePointerGlow) setHovered(true)
      }}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden border transition-colors duration-300 ${surfaceTone} ${className}`}
    >
      {enablePointerGlow ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background,
            opacity: hovered ? 1 : 0,
          }}
        />
      ) : null}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
