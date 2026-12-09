import { useRef, type ReactNode } from 'react'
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

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start 96%', 'center 56%'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  })

  const rotateX = useTransform(smooth, [0, 1], [maxRotateX, 0])
  const scale = useTransform(smooth, [0, 1], [0.92, 1])
  const y = useTransform(smooth, [0, 1], [34, 0])
  const opacity = useTransform(smooth, [0, 0.45, 1], [0.78, 0.96, 1])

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
          transformStyle: 'preserve-3d',
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
