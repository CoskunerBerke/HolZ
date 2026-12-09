import { Fragment, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export interface BlurRevealTextProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  delay?: number
  stagger?: number
  immediate?: boolean
}

export function BlurRevealText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: BlurRevealTextProps) {
  const containerRef = useRef<HTMLElement | null>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.25 })
  const prefersReducedMotion = useReducedMotion()

  const Tag = as
  const words = text.trim().split(/\s+/).filter(Boolean)
  const shouldReveal = immediate || isInView

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>
  }

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        containerRef.current = node
      }}
      className={className}
    >
      {words.map((word, idx) => (
        <Fragment key={`${word}-${idx}`}>
          <motion.span
            className="inline-block will-change-[transform,opacity,filter]"
            initial={{ opacity: 0, filter: 'blur(8px)', y: 14 }}
            animate={
              shouldReveal
                ? { opacity: 1, filter: 'blur(0px)', y: 0 }
                : { opacity: 0, filter: 'blur(8px)', y: 14 }
            }
            transition={{
              duration: 0.68,
              delay: delay + idx * stagger,
              ease: EASE,
            }}
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  )
}
