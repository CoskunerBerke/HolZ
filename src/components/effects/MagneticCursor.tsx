import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export interface MagneticCursorProps {
  className?: string
}

export function MagneticCursor({ className = '' }: MagneticCursorProps) {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [cursorLabel, setCursorLabel] = useState<string | null>(null)
  const [isInteractive, setIsInteractive] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const mouseX = useMotionValue(-120)
  const mouseY = useMotionValue(-120)

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 30, mass: 0.35 })
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 30, mass: 0.35 })
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 42, mass: 0.12 })
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 42, mass: 0.12 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const media = window.matchMedia('(pointer: fine)')
    const sync = () => setEnabled(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const resolveTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setCursorLabel(null)
        setIsInteractive(false)
        return
      }
      const labeledEl = target.closest<HTMLElement>('[data-cursor]')
      const label = labeledEl?.getAttribute('data-cursor')?.trim() || null
      setCursorLabel(label)
      if (label) {
        setIsInteractive(true)
        return
      }
      const interactiveEl = target.closest(
        'a, button, [role="button"], [role="tab"], [role="radio"], [role="slider"], input, textarea, select, label'
      )
      setIsInteractive(Boolean(interactiveEl))
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setVisible(true)
      resolveTarget(e.target)
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      setIsPressed(true)
    }

    const onPointerUp = () => {
      setIsPressed(false)
    }

    const onWindowLeave = () => {
      setVisible(false)
      setCursorLabel(null)
      setIsInteractive(false)
      setIsPressed(false)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    document.addEventListener('mouseleave', onWindowLeave)
    window.addEventListener('blur', onWindowLeave)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('mouseleave', onWindowLeave)
      window.removeEventListener('blur', onWindowLeave)
    }
  }, [enabled, mouseX, mouseY])

  if (!enabled) return null

  const hasLabel = Boolean(cursorLabel)

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] overflow-hidden ${className}`}
    >
      {/* Precision center bronze dot (hidden when morphed into label pill) */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !hasLabel ? 1 : 0,
          scale: isPressed ? 0.65 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed left-0 top-0 -ml-[3px] -mt-[3px] h-[6px] w-[6px] bg-[#C5A072] shadow-[0_0_8px_rgba(197,160,114,0.8)]"
      />

      {/* Morphing architectural bronze ring / labeled cursor badge */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPressed ? 0.92 : 1,
        }}
        transition={{ duration: 0.18 }}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          layout
          animate={{
            width: hasLabel ? 'auto' : isInteractive ? 42 : 28,
            height: hasLabel ? 34 : isInteractive ? 42 : 28,
            borderRadius: hasLabel ? 0 : 9999,
            backgroundColor: hasLabel
              ? 'rgba(16, 15, 14, 0.92)'
              : isInteractive
                ? 'rgba(197, 160, 114, 0.14)'
                : 'rgba(197, 160, 114, 0)',
            borderColor: hasLabel
              ? 'rgba(197, 160, 114, 0.95)'
              : isInteractive
                ? 'rgba(197, 160, 114, 0.9)'
                : 'rgba(197, 160, 114, 0.72)',
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          className={`flex items-center justify-center border shadow-[0_10px_28px_rgba(0,0,0,0.28)] ${
            hasLabel ? 'px-3.5 backdrop-blur-md' : ''
          }`}
        >
          {hasLabel ? (
            <span className="flex items-center gap-1.5 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F4E4C8]">
              <span className="h-1.5 w-1.5 bg-[#C5A072]" />
              <span>{cursorLabel}</span>
            </span>
          ) : null}
        </motion.div>
      </motion.div>
    </div>
  )
}
