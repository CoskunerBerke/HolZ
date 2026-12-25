import type { ReactNode } from 'react'

export interface HolzPosterFrameProps {
  children: ReactNode
  /** 'wide' adapts strip width & margins for horizontal spreads; 'poster' matches exact 4:5 / 1:1 Image #1 template */
  variant?: 'poster' | 'wide'
  className?: string
}

/**
 * Official HOLZ Architectural Poster Frame:
 * White gallery passe-partout, left geometric architectural line-art strip,
 * charcoal outer border crossing over the pattern, and bold HOLZ wordmark
 * centered precisely on the bottom-right border line.
 */
export function HolzPosterFrame({
  children,
  variant = 'poster',
  className = '',
}: HolzPosterFrameProps) {
  const isWide = variant === 'wide'

  return (
    <div
      className={`relative w-full overflow-hidden bg-white select-none ${
        isWide
          ? 'pl-[12.6%] pr-[4.0%] pt-[4.0%] pb-[9.2%]'
          : 'pl-[18.8%] pr-[5.4%] pt-[4.8%] pb-[10.2%]'
      } ${className}`}
    >
      {/* Left architectural line-art strip */}
      <img
        src="/catalog/holz-frame-strip.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className={`pointer-events-none absolute inset-y-0 left-0 z-[1] h-full object-cover object-left opacity-95 ${
          isWide ? 'w-[10.8%]' : 'w-[16.4%]'
        }`}
      />

      {/* Inner photograph slot — 100% unobstructed furniture framing */}
      <div className="relative z-[2] w-full overflow-hidden bg-[#ECE8E1]">{children}</div>

      {/* Crisp charcoal outer architectural border crossing over the left pattern strip */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute z-[3] border-[1.75px] border-[#262422] sm:border-[2px] ${
          isWide
            ? 'left-[2.2%] right-[2.2%] top-[2.2%] bottom-[4.8%]'
            : 'left-[3.4%] right-[3.4%] top-[2.4%] bottom-[4.6%]'
        }`}
      >
        {/* Bold HOLZ geometric wordmark centered mathematically on the bottom-right border */}
        <span
          className={`absolute bottom-0 flex translate-y-1/2 items-center bg-white px-2 sm:px-2.5 ${
            isWide ? 'right-[3.8%]' : 'right-[4.6%]'
          }`}
        >
          <img
            src="/catalog/holz-frame-logo.png"
            alt=""
            width={198}
            height={69}
            loading="lazy"
            decoding="async"
            className={`block w-auto object-contain ${
              isWide ? 'h-[17px] sm:h-[21px]' : 'h-[16px] sm:h-[20px]'
            }`}
          />
        </span>
      </div>
    </div>
  )
}

export default HolzPosterFrame
