export interface ScrollVelocityRibbonProps {
  rows: ReadonlyArray<string>
  baseVelocity?: number
  tone?: 'dark' | 'light'
  className?: string
}

export function ScrollVelocityRibbon({
  rows,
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
      aria-label="HOLZ Mimari Şerit"
      className={`relative overflow-hidden py-6 select-none sm:py-8 ${surface} ${className}`}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-2 px-5 text-center sm:px-8">
        {rows.map((rowText, idx) => {
          const isAccentRow = idx % 2 === 1
          const textStyle = isAccentRow
            ? tone === 'dark'
              ? 'text-xs font-medium uppercase tracking-[0.24em] text-[#C5A072] sm:text-[13px]'
              : 'text-xs font-medium uppercase tracking-[0.24em] text-[#8C6740] sm:text-[13px]'
            : tone === 'dark'
              ? 'font-display text-2xl font-medium tracking-[-0.01em] text-[#F4F0EA]/95 sm:text-4xl'
              : 'font-display text-2xl font-medium tracking-[-0.01em] text-[#141413]/95 sm:text-4xl'

          return (
            <p key={`${rowText}-${idx}`} className={textStyle}>
              {rowText}
            </p>
          )
        })}
      </div>
    </div>
  )
}
