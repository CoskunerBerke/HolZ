import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

export interface TracingBeamProps {
  children: ReactNode
  className?: string
}

export function TracingBeam({ children, className = '' }: TracingBeamProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 68%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  const dotTop = useTransform(smoothProgress, [0, 1], ['0%', '100%'])

  return (
    <div ref={containerRef} className={`relative pl-7 sm:pl-9 ${className}`}>
      {/* Left vertical architectural rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-[9px] top-2 w-[1.5px] bg-stone-300/80"
      >
        {/* Top datum anchor */}
        <span className="absolute -left-[3.25px] -top-1 h-2 w-2 rotate-45 border border-[#8C6740] bg-[#FBF9F5]" />

        {prefersReducedMotion ? (
          <div className="h-full w-full bg-gradient-to-b from-[#8C6740] via-[#C5A072] to-[#C5A072]/40" />
        ) : (
          <>
            <motion.div
              style={{ scaleY: smoothProgress }}
              className="h-full w-full origin-top bg-gradient-to-b from-[#8C6740] via-[#C5A072] to-[#E6CCA4] will-change-transform"
            />
            <motion.span
              style={{ top: dotTop }}
              className="absolute -left-[4.25px] -mt-[5px] h-[10px] w-[10px] border border-[#FBF9F5] bg-[#C5A072] shadow-[0_0_12px_rgba(197,160,114,0.75)]"
            />
          </>
        )}

        {/* Bottom terminus anchor */}
        <span className="absolute -bottom-1 -left-[2.25px] h-1.5 w-1.5 bg-stone-400" />
      </div>

      <div>{children}</div>
    </div>
  )
}
