import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'

export interface ScrollVelocityRibbonProps {
  rows: ReadonlyArray<string>
  baseVelocity?: number
  tone?: 'dark' | 'light'
  className?: string
}

function wrapPercent(min: number, max: number, value: number): number {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

interface VelocityTrackProps {
  text: string
  velocity: number
  isAccentRow: boolean
  tone: 'dark' | 'light'
}

function VelocityTrack({ text, velocity, isAccentRow, tone }: VelocityTrackProps) {
  const baseX = useMotionValue(0)
  const directionRef = useRef<number>(1)

  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 42,
    stiffness: 320,
  })
  const velocityFactor = useTransform(smoothVelocity, [-2400, 0, 2400], [-4.5, 0, 4.5], {
    clamp: true,
  })

  useAnimationFrame((_time, delta) => {
    const dt = Math.min(delta, 48) / 1000
    const vf = velocityFactor.get()
    if (vf < -0.05) directionRef.current = -1
    else if (vf > 0.05) directionRef.current = 1

    const moveBy = directionRef.current * velocity * dt * (1 + Math.abs(vf))
    baseX.set(wrapPercent(-50, 0, baseX.get() + moveBy))
  })

  const x = useTransform(baseX, (v) => `${v}%`)

  const textStyle = isAccentRow
    ? tone === 'dark'
      ? 'italic text-[#C5A072]'
      : 'italic text-[#8C6740]'
    : tone === 'dark'
      ? 'text-[#F4F0EA]/90'
      : 'text-[#141413]/90'

  const separatorStyle = tone === 'dark' ? 'text-[#C5A072]/60' : 'text-[#B58E63]/70'

  const segments = [0, 1, 2, 3]

  return (
    <div className="overflow-hidden whitespace-nowrap py-1.5 sm:py-2">
      <motion.div
        style={{ x }}
        className="flex w-max flex-nowrap items-center will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex shrink-0 items-center"
          >
            {segments.map((seg) => (
              <span
                key={`${dup}-${seg}`}
                className={`inline-flex items-center gap-8 pr-8 font-display text-4xl font-medium tracking-[-0.015em] sm:text-6xl lg:text-[4.75rem] ${textStyle}`}
              >
                <span>{text}</span>
                <span aria-hidden="true" className={`text-xl not-italic sm:text-2xl ${separatorStyle}`}>
                  ◇
                </span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function ScrollVelocityRibbon({
  rows,
  baseVelocity = 2.4,
  tone = 'dark',
  className = '',
}: ScrollVelocityRibbonProps) {
  if (rows.length === 0) return null

  const surface =
    tone === 'dark'
      ? 'border-y border-white/10 bg-[#100F0E]'
      : 'border-y border-black/10 bg-[#F4F0EA]'

  return (
    <div
      aria-label="Holz Concept Mimari Şerit"
      className={`relative overflow-hidden py-7 select-none sm:py-10 ${surface} ${className}`}
    >
      {/* Subtle edge fades */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r ${
          tone === 'dark' ? 'from-[#100F0E] to-transparent' : 'from-[#F4F0EA] to-transparent'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l ${
          tone === 'dark' ? 'from-[#100F0E] to-transparent' : 'from-[#F4F0EA] to-transparent'
        }`}
      />

      <div className="space-y-1">
        {rows.map((rowText, idx) => (
          <VelocityTrack
            key={`${rowText}-${idx}`}
            text={rowText}
            velocity={idx % 2 === 0 ? -Math.abs(baseVelocity) : Math.abs(baseVelocity) * 0.92}
            isAccentRow={idx % 2 === 1}
            tone={tone}
          />
        ))}
      </div>
    </div>
  )
}
