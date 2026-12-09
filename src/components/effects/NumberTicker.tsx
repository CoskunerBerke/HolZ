import { useEffect, useRef } from 'react'
import { animate, useInView } from 'framer-motion'

export interface NumberTickerProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

function formatNumber(val: number, decimals: number): string {
  if (decimals > 0) {
    return val.toFixed(decimals)
  }
  return Math.round(val).toLocaleString('tr-TR')
}

export function NumberTicker({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.4,
  className = '',
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })

  useEffect(() => {
    const node = ref.current
    if (!node || !isInView) return

    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = `${prefix}${formatNumber(latest, decimals)}${suffix}`
        }
      },
      onComplete: () => {
        if (ref.current) {
          ref.current.textContent = `${prefix}${formatNumber(value, decimals)}${suffix}`
        }
      },
    })

    return () => controls.stop()
  }, [value, decimals, prefix, suffix, duration, isInView])

  const initialText = `${prefix}${formatNumber(0, decimals)}${suffix}`

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {initialText}
    </span>
  )
}
