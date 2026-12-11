import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

export interface TracingBeamProps {
  children: ReactNode
  className?: string
}

export function TracingBeam({ children, className = '' }: TracingBeamProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 66%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  })

  const dotTop = useTransform(smoothProgress, [0, 1], ['0%', '100%'])

  return (
    <div ref={containerRef} className={`relative pl-6 sm:pl-10 ${className}`}>
      {/* Left vertical luminous brushed-bronze architectural rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-[6px] top-2 w-[2px] bg-stone-300/85 sm:left-[10px]"
      >
        {/* Top architectural diamond datum */}
        <span className="absolute -left-[4px] -top-1 h-2.5 w-2.5 rotate-45 border border-[#8C6740] bg-[#FBF9F5]" />

        <motion.div
          style={{ scaleY: smoothProgress }}
          className="h-full w-full origin-top bg-gradient-to-b from-[#8C6740] via-[#C5A072] to-[#F4E4C8] shadow-[0_0_12px_rgba(197,160,114,0.6)] will-change-transform"
        />
        <motion.span
          style={{ top: dotTop }}
          className="absolute -left-[6px] -mt-[7px] flex h-[14px] w-[14px] items-center justify-center border border-[#C5A072] bg-[#141413] shadow-[0_0_18px_rgba(197,160,114,0.95)]"
        >
          <span className="h-1.5 w-1.5 bg-[#F4E4C8]" />
        </motion.span>

        {/* Bottom terminus */}
        <span className="absolute -bottom-1 -left-[2.5px] h-[7px] w-[7px] bg-[#8C6740]" />
      </div>

      <div>{children}</div>
    </div>
  )
}
