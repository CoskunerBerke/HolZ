import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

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
    'border border-[#141413] bg-[#141413] text-[#F4F0EA] hover:border-[#B58E63] hover:bg-[#23211E]',
  secondary:
    'border border-[#141413]/25 bg-[#F4F0EA] text-[#141413] hover:border-[#141413] hover:bg-white',
  ghost:
    'border border-white/30 bg-white/5 text-white hover:border-[#C5A072] hover:bg-white/10',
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
  strength = 6,
  shimmer = false,
  variant = 'primary',
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion()
  const [canMagnetize, setCanMagnetize] = useState(false)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 })
  const springY = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    setCanMagnetize(isFinePointer && !prefersReducedMotion)
  }, [prefersReducedMotion])

  const maxPull = Math.max(0, Math.min(6, strength))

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
    shimmer && !prefersReducedMotion && !disabled ? (
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 -skew-x-[18deg] bg-gradient-to-r from-transparent via-[#F4E4C8]/28 to-transparent"
        initial={{ x: '-160%' }}
        animate={{ x: ['-160%', '380%'] }}
        transition={{
          duration: 1.45,
          repeat: Infinity,
          repeatDelay: 3.4,
          ease: [0.22, 1, 0.36, 1],
        }}
      />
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
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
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
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.985 }}
      className={combinedClass}
    >
      {innerContent}
    </motion.button>
  )
}
