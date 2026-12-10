import {
  createContext,
  useContext,
  useEffect,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion'

interface Perspective3DContextValue {
  hovered: boolean
  enabled: boolean
}

const Perspective3DContext = createContext<Perspective3DContextValue>({
  hovered: false,
  enabled: false,
})

export interface Perspective3DCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  glare?: boolean
  tone?: 'light' | 'dark'
  onClick?: () => void
  cursorLabel?: string
}

export interface Perspective3DLayerProps {
  children: ReactNode
  translateZ?: number
  className?: string
}

export function Perspective3DLayer({
  children,
  translateZ = 32,
  className = '',
}: Perspective3DLayerProps) {
  const { hovered, enabled } = useContext(Perspective3DContext)
  const zOffset = enabled && hovered ? translateZ : 0

  return (
    <div
      style={
        enabled
          ? {
              transform: `translateZ(${zOffset}px)`,
              transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={className}
    >
      {children}
    </div>
  )
}

export function Perspective3DCard({
  children,
  className = '',
  maxTilt = 10,
  glare = true,
  tone = 'light',
  onClick,
  cursorLabel,
}: Perspective3DCardProps) {
  const [enabled, setEnabled] = useState(false)
  const [hovered, setHovered] = useState(false)

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(50)

  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 22, mass: 0.45 })
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 22, mass: 0.45 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    setEnabled(isFinePointer)
  }, [])

  const glareBg = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, ${
    tone === 'dark' ? 'rgba(232, 201, 155, 0.24)' : 'rgba(232, 201, 155, 0.28)'
  }, transparent 68%)`

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabled) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    rawRotateY.set((px - 0.5) * 2 * maxTilt)
    rawRotateX.set((0.5 - py) * 2 * maxTilt)
    glareX.set(px * 100)
    glareY.set(py * 100)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onClick()
    }
  }

  const surfaceTone =
    tone === 'dark'
      ? 'border-white/15 bg-[#161514] text-white hover:border-[#C5A072]/60'
      : 'border-black/10 bg-white text-[#1C1B19] hover:border-[#B58E63]/70'

  return (
    <Perspective3DContext.Provider value={{ hovered, enabled }}>
      <div style={{ perspective: '1200px' }} className="relative">
        <motion.div
          role={onClick ? 'button' : undefined}
          tabIndex={onClick ? 0 : undefined}
          onClick={onClick}
          onKeyDown={handleKeyDown}
          data-cursor={cursorLabel}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => {
            if (enabled) setHovered(true)
          }}
          onMouseLeave={handleMouseLeave}
          style={
            enabled
              ? {
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }
              : undefined
          }
          className={`relative border transition-shadow duration-300 ${surfaceTone} ${
            hovered
              ? 'shadow-[0_24px_60px_rgba(16,15,14,0.22)]'
              : 'shadow-[0_4px_20px_rgba(16,15,14,0.06)]'
          } ${onClick ? 'cursor-pointer' : ''} ${className}`}
        >
          {glare && enabled ? (
            <motion.div
              aria-hidden="true"
              style={{ background: glareBg, opacity: hovered ? 1 : 0 }}
              className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
            />
          ) : null}
          {children}
        </motion.div>
      </div>
    </Perspective3DContext.Provider>
  )
}
