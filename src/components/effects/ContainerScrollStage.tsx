import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

export interface ContainerScrollStageProps {
  children: ReactNode
  className?: string
  maxRotateX?: number
}

export function ContainerScrollStage({
  children,
  className = '',
  maxRotateX = 15,
}: ContainerScrollStageProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const [isCompactViewport, setIsCompactViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia('(max-width: 767px)')
    const sync = () => setIsCompactViewport(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start 96%', 'center 56%'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  })

  const effectiveRotateX = isCompactViewport ? Math.min(6, maxRotateX * 0.45) : maxRotateX
  const rotateX = useTransform(smooth, [0, 1], [effectiveRotateX, 0])
  const scale = useTransform(smooth, [0, 1], [isCompactViewport ? 0.97 : 0.92, 1])
  const y = useTransform(smooth, [0, 1], [isCompactViewport ? 18 : 34, 0])
  const opacity = useTransform(smooth, [0, 0.45, 1], [0.82, 0.97, 1])

  return (
    <div
      ref={wrapperRef}
      style={{ perspective: '1400px' }}
      className={`relative ${className}`}
    >
      <motion.div
        style={{
          rotateX,
          scale,
          y,
          opacity,
          transformOrigin: '50% 10%',
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
