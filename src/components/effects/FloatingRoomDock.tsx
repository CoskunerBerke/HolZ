import { useEffect, useRef, type KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export interface FloatingRoomDockItem {
  id: string
  number: string
  label: string
  subtitle?: string
}

export interface FloatingRoomDockProps {
  items: ReadonlyArray<FloatingRoomDockItem>
  activeIndex: number
  onSelect: (index: number) => void
  className?: string
}

export function FloatingRoomDock({
  items,
  activeIndex,
  onSelect,
  className = '',
}: FloatingRoomDockProps) {
  const tablistRef = useRef<HTMLDivElement | null>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const hasInteractedRef = useRef(false)

  const safeIndex =
    items.length > 0 ? Math.max(0, Math.min(items.length - 1, activeIndex)) : 0

  useEffect(() => {
    if (!hasInteractedRef.current) return
    const container = tablistRef.current
    const activeBtn = tabRefs.current[safeIndex]
    if (container && activeBtn) {
      // Pure horizontal scroll so iOS Safari never jerks vertical page scroll
      const targetLeft =
        activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.offsetWidth / 2
      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      })
    }
  }, [safeIndex])

  if (items.length === 0) return null

  const selectIndex = (nextIdx: number) => {
    hasInteractedRef.current = true
    const wrapped = ((nextIdx % items.length) + items.length) % items.length
    onSelect(wrapped)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      const next = (safeIndex + 1) % items.length
      selectIndex(next)
      tabRefs.current[next]?.focus()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      const prev = (safeIndex - 1 + items.length) % items.length
      selectIndex(prev)
      tabRefs.current[prev]?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      selectIndex(0)
      tabRefs.current[0]?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      const last = items.length - 1
      selectIndex(last)
      tabRefs.current[last]?.focus()
    }
  }

  return (
    <div
      className={`flex w-full max-w-full items-center gap-1.5 border border-black/12 bg-[#141413] p-1.5 text-white shadow-[0_14px_38px_rgba(20,20,19,0.14)] ${className}`}
    >
      <button
        type="button"
        onClick={() => selectIndex(safeIndex - 1)}
        aria-label="Önceki showroom odası"
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/12 bg-white/5 text-stone-300 transition-colors hover:border-[#C5A072] hover:bg-white/10 hover:text-white cursor-pointer"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div className="relative min-w-0 flex-1 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-4 bg-gradient-to-r from-[#141413] to-transparent sm:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-4 bg-gradient-to-l from-[#141413] to-transparent sm:hidden"
        />
        <div
          ref={tablistRef}
          role="tablist"
          aria-label="Showroom odaları"
          onKeyDown={handleKeyDown}
          className="flex min-w-0 items-center gap-1 overflow-x-auto px-1 py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
        {items.map((item, idx) => {
          const isActive = idx === safeIndex
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectIndex(idx)}
              className={`relative flex shrink-0 items-center gap-2 whitespace-nowrap px-3.5 py-2.5 text-left transition-colors cursor-pointer lg:flex-auto lg:justify-center lg:gap-1.5 lg:px-2 xl:gap-2 xl:px-3 ${
                isActive ? 'text-white' : 'text-stone-400 hover:text-stone-100'
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="holz-room-dock-active"
                  aria-hidden="true"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="pointer-events-none absolute inset-0 border border-[#C5A072]/85 bg-white/12 shadow-[0_0_20px_rgba(197,160,114,0.22)]"
                />
              ) : null}
              {isActive ? (
                <motion.span
                  layoutId="holz-room-dock-underline"
                  aria-hidden="true"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#C5A072]"
                />
              ) : null}

              <span
                className={`relative z-10 font-display text-base italic leading-none tabular-nums lg:text-[15px] xl:text-base ${
                  isActive ? 'text-[#C5A072]' : 'text-stone-500'
                }`}
              >
                {item.number}
              </span>
              <span className="relative z-10 flex flex-col">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.11em] leading-none lg:text-[10.5px] lg:tracking-[0.06em] xl:text-[11.5px] xl:tracking-[0.11em]">
                  {item.label}
                </span>
                {item.subtitle ? (
                  <span className="mt-1 hidden text-[10px] font-normal tracking-normal text-stone-400 xl:block">
                    {item.subtitle}
                  </span>
                ) : null}
              </span>
            </button>
          )
        })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => selectIndex(safeIndex + 1)}
        aria-label="Sonraki showroom odası"
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/12 bg-white/5 text-stone-300 transition-colors hover:border-[#C5A072] hover:bg-white/10 hover:text-white cursor-pointer"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}
