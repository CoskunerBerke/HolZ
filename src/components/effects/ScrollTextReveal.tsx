import { Fragment, useMemo, useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'

export interface ScrollTextRevealProps {
  text: string
  highlightPhrases?: ReadonlyArray<string>
  eyebrow?: string
  className?: string
}

interface WordToken {
  word: string
  highlighted: boolean
}

function normalizeTr(str: string): string {
  return str
    .toLocaleLowerCase('tr-TR')
    .replace(/[.,;:!?'"’‘“”()\-—]/g, '')
    .trim()
}

function tokenizeWithHighlights(
  text: string,
  highlightPhrases?: ReadonlyArray<string>
): WordToken[] {
  const rawWords = text.trim().split(/\s+/).filter(Boolean)
  const highlightedIndices = new Set<number>()

  if (highlightPhrases && highlightPhrases.length > 0) {
    const normalizedWords = rawWords.map(normalizeTr)
    for (const phrase of highlightPhrases) {
      const phraseWords = phrase
        .trim()
        .split(/\s+/)
        .map(normalizeTr)
        .filter(Boolean)
      if (phraseWords.length === 0) continue

      for (let i = 0; i <= normalizedWords.length - phraseWords.length; i++) {
        let matched = true
        for (let j = 0; j < phraseWords.length; j++) {
          if (normalizedWords[i + j] !== phraseWords[j]) {
            matched = false
            break
          }
        }
        if (matched) {
          for (let j = 0; j < phraseWords.length; j++) {
            highlightedIndices.add(i + j)
          }
        }
      }
    }
  }

  return rawWords.map((word, idx) => ({
    word,
    highlighted: highlightedIndices.has(idx),
  }))
}

interface RevealWordProps {
  token: WordToken
  progress: MotionValue<number>
  start: number
  end: number
}

function RevealWord({ token, progress, start, end }: RevealWordProps) {
  const opacity = useTransform(progress, [start, end], [0.14, 1])
  const y = useTransform(progress, [start, end], [6, 0])

  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block will-change-[opacity,transform] ${
        token.highlighted
          ? 'italic text-[#C5A072] drop-shadow-[0_0_24px_rgba(197,160,114,0.28)]'
          : 'text-[#F4F0EA]'
      }`}
    >
      {token.word}
    </motion.span>
  )
}

export function ScrollTextReveal({
  text,
  highlightPhrases,
  eyebrow = 'ÖZEL ÜRETİM MANİFESTOSU',
  className = '',
}: ScrollTextRevealProps) {
  const sectionRef = useRef<HTMLElement | null>(null)

  const tokens = useMemo(
    () => tokenizeWithHighlights(text, highlightPhrases),
    [text, highlightPhrases]
  )

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 85%'],
  })

  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      ref={sectionRef}
      className={`relative overflow-x-clip border-y border-white/10 bg-[#100F0E] text-[#F4F0EA] sm:min-h-[150vh] ${className}`}
    >
      {/* Subtle ambient warm bronze atmospheric vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 hidden h-0 w-full overflow-visible sm:block"
      >
        <div
          className="mx-auto h-[60vh] max-w-4xl opacity-30"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(197,160,114,0.22) 0%, rgba(16,15,14,0) 68%)',
          }}
        />
      </div>

      <div className="flex items-center py-20 sm:min-h-svh-safe sm:sticky sm:top-0 sm:py-24">
        <div className="mx-auto w-full max-w-5xl px-6 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
            {eyebrow ? (
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#C5A072] sm:w-10" aria-hidden="true" />
                <span className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#C5A072] sm:text-[11px] sm:tracking-[0.26em]">
                  {eyebrow}
                </span>
              </div>
            ) : (
              <span />
            )}

            <div className="hidden items-center gap-3 sm:flex">
              <span className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-stone-500">
                Kaydırarak Keşfet
              </span>
              <div className="h-[1.5px] w-20 overflow-hidden bg-white/15">
                <motion.div
                  style={{ scaleX: progressScaleX }}
                  className="h-full w-full origin-left bg-[#C5A072]"
                />
              </div>
            </div>
          </div>

          <p className="font-display text-[1.6rem] font-medium leading-[1.32] tracking-[-0.01em] sm:text-5xl sm:leading-[1.18] sm:tracking-[-0.015em] lg:text-[3.5rem]">
            {tokens.map((token, idx) => {
              const total = Math.max(1, tokens.length)
              const start = (idx / total) * 0.88
              const end = Math.min(1, start + Math.max(0.08, 1.4 / total))
              return (
                <Fragment key={`${token.word}-${idx}`}>
                  <RevealWord
                    token={token}
                    progress={scrollYProgress}
                    start={start}
                    end={end}
                  />
                  {idx < tokens.length - 1 ? ' ' : null}
                </Fragment>
              )
            })}
          </p>

          <div className="mt-8 flex flex-col gap-1.5 border-t border-white/10 pt-5 text-[10.5px] uppercase tracking-[0.18em] text-stone-500 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:text-[11px] sm:tracking-[0.2em]">
            <span>Holz Concept · Ankara Siteler</span>
            <span className="text-[#C5A072]">Mimarlık · Üretim · Proje · Tasarım</span>
          </div>
        </div>
      </div>
    </section>
  )
}
