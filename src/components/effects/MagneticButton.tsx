import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export interface MagneticButtonProps {
  children: ReactNode
  className?: string
  href?: string
  target?: string
  rel?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  strength?: number
  shimmer?: boolean
  variant?: 'primary' | 'secondary' | 'ghost' | 'custom'
  ariaLabel?: string
  disabled?: boolean
}

const VARIANT_CLASSES: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
  primary:
    'border border-[#141413] bg-[#141413] text-[#F4F0EA] hover:border-[#C5A072] hover:bg-[#1E1C19]',
  secondary:
    'border border-[#141413]/25 bg-[#F4F0EA] text-[#141413] hover:border-[#141413] hover:bg-white',
  ghost:
    'border border-white/30 bg-white/5 text-white hover:border-[#C5A072] hover:bg-white/12',
  custom: '',
}

export function MagneticButton({
  children,
  className = '',
  href,
  target,
  rel,
  onClick,
  type = 'button',
  strength = 9,
  shimmer = false,
  variant = 'primary',
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  const [canMagnetize, setCanMagnetize] = useState(false)
  const [hoverSweepKey, setHoverSweepKey] = useState(0)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 250, damping: 18, mass: 0.38 })
  const springY = useSpring(rawY, { stiffness: 250, damping: 18, mass: 0.38 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    setCanMagnetize(isFinePointer)
  }, [])

  const maxPull = Math.max(0, Math.min(10, strength))

  const handleMouseEnter = () => {
    if (shimmer && !disabled) {
      setHoverSweepKey((k) => k + 1)
    }
  }

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!canMagnetize || disabled || maxPull === 0) return
    const rect = e.currentTarget.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width - 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5
    rawX.set(Math.max(-maxPull, Math.min(maxPull, relX * 2 * maxPull)))
    rawY.set(Math.max(-maxPull, Math.min(maxPull, relY * 2 * maxPull)))
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const baseClass =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap shrink-0 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-300 select-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-50'

  const combinedClass = `${baseClass} ${VARIANT_CLASSES[variant]} ${className}`.trim()

  const shimmerOverlay =
    shimmer && !disabled ? (
      <>
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 -skew-x-[20deg] bg-gradient-to-r from-transparent via-[#F7E8CE]/38 to-transparent"
          initial={{ x: '-160%' }}
          animate={{ x: ['-160%', '390%'] }}
          transition={{
            duration: 1.3,
            repeat: Infinity,
            repeatDelay: 2.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
        {hoverSweepKey > 0 ? (
          <motion.span
            key={hoverSweepKey}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 -skew-x-[20deg] bg-gradient-to-r from-transparent via-[#F7E8CE]/45 to-transparent"
            initial={{ x: '-160%' }}
            animate={{ x: '390%' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : null}
      </>
    ) : null

  const innerContent = (
    <>
      {shimmerOverlay}
      <span className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </>
  )

  if (href && !disabled) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        style={canMagnetize ? { x: springX, y: springY } : undefined}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.98 }}
        className={combinedClass}
      >
        {innerContent}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      style={canMagnetize && !disabled ? { x: springX, y: springY } : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      className={combinedClass}
    >
      {innerContent}
    </motion.button>
  )
}
