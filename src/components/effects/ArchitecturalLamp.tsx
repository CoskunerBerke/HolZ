import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export interface ArchitecturalLampProps {
  children: ReactNode
  className?: string
}

export function ArchitecturalLamp({ children, className = '' }: ArchitecturalLampProps) {
  return (
    <div
      className={`relative isolate overflow-hidden bg-[#100F0E] px-4 pb-16 pt-24 text-[#F4F0EA] sm:px-6 sm:pb-20 sm:pt-28 lg:px-8 ${className}`}
    >
      {/* Dramatic dual mirrored conic architectural bronze lamp stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex h-[280px] w-full items-start justify-center overflow-hidden sm:h-[340px]"
      >
        {/* Left conic light cone */}
        <motion.div
          initial={{ opacity: 0.32, width: '11rem' }}
          whileInView={{ opacity: 0.8, width: '32rem' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.05, ease: EASE }}
          style={{
            backgroundImage:
              'conic-gradient(from 70deg at 50% 0%, rgba(197, 160, 114, 0.62) 0deg, rgba(232, 201, 155, 0.18) 38deg, transparent 78deg)',
          }}
          className="absolute right-1/2 top-14 h-64 max-w-[50vw] origin-top-right sm:top-16 sm:h-72"
        />

        {/* Right conic light cone */}
        <motion.div
          initial={{ opacity: 0.32, width: '11rem' }}
          whileInView={{ opacity: 0.8, width: '32rem' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.05, ease: EASE }}
          style={{
            backgroundImage:
              'conic-gradient(from 290deg at 50% 0%, transparent 282deg, rgba(232, 201, 155, 0.18) 322deg, rgba(197, 160, 114, 0.62) 360deg)',
          }}
          className="absolute left-1/2 top-14 h-64 max-w-[50vw] origin-top-left sm:top-16 sm:h-72"
        />

        {/* Soft warm champagne-bronze ambient bloom beneath filament */}
        <motion.div
          initial={{ opacity: 0.15, scaleX: 0.4 }}
          whileInView={{ opacity: 0.62, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="absolute top-10 h-44 w-[28rem] max-w-[88vw] rounded-full blur-3xl sm:top-12 sm:w-[38rem]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 25%, rgba(232, 201, 155, 0.52) 0%, rgba(181, 142, 99, 0.22) 45%, rgba(16, 15, 14, 0) 75%)',
          }}
        />

        {/* Crisp 2px glowing architectural bronze light filament */}
        <motion.div
          initial={{ opacity: 0.4, scaleX: 0.28 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: EASE }}
          className="absolute top-14 z-10 h-[2px] w-[26rem] max-w-[84vw] bg-gradient-to-r from-transparent via-[#F4E4C8] to-transparent shadow-[0_0_26px_rgba(232,201,155,0.95)] sm:top-16 sm:w-[36rem]"
        />

        {/* Upper obsidian architectural hood mask */}
        <div className="absolute inset-x-0 top-0 h-14 bg-[#100F0E] sm:h-16" />

        {/* Smooth bottom vignette merge into obsidian stage */}
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,15,14,0) 0%, rgba(16,15,14,0.88) 72%, rgba(16,15,14,1) 100%)',
          }}
        />
      </div>

      {/* Illuminated content */}
      <div className="relative z-20 mx-auto max-w-7xl pt-6 sm:pt-8">{children}</div>
    </div>
  )
}
