import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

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
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (prefersReducedMotion) {
      node.textContent = `${prefix}${formatNumber(value, decimals)}${suffix}`
      return
    }

    if (!isInView) return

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
  }, [value, decimals, prefix, suffix, duration, isInView, prefersReducedMotion])

  const initialText = prefersReducedMotion
    ? `${prefix}${formatNumber(value, decimals)}${suffix}`
    : `${prefix}${formatNumber(0, decimals)}${suffix}`

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {initialText}
    </span>
  )
}
