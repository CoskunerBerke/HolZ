import { useId } from 'react'

export interface HolzEmblemProps {
  light?: boolean
  className?: string
  spinRing?: boolean
  slowSpin?: boolean
}

const RING_SEGMENTS = [
  { text: 'MİMARLIK', offset: '9.8%', isDash: false },
  { text: '-', offset: '24.2%', isDash: true },
  { text: 'ÜRETİM', offset: '36.1%', isDash: false },
  { text: '-', offset: '48.0%', isDash: true },
  { text: 'PROJE', offset: '58.6%', isDash: false },
  { text: '-', offset: '69.3%', isDash: true },
  { text: 'TASARIM', offset: '82.4%', isDash: false },
  { text: '-', offset: '95.5%', isDash: true },
] as const

/**
 * Authentic HOLZ emblem:
 * - Stationary asymmetric 10-ring concentric wood cross-section mark (offset right)
 * - Outer 360° circular typographic ring: "MİMARLIK - ÜRETİM - PROJE - TASARIM -"
 */
export function HolzEmblem({
  light = false,
  className = 'h-14 w-14',
  spinRing = true,
  slowSpin = false,
}: HolzEmblemProps) {
  const rawId = useId()
  const pathId = `holz-ring-path-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`

  const ringStroke = light ? '#FFFFFF' : '#18181B'
  const textFill = light ? '#F4F0EA' : '#18181B'
  const dashFill = light ? '#C5A072' : '#8C6740'

  return (
    <span className={`relative inline-block shrink-0 select-none ${className}`} aria-hidden="true">
      {/* Layer 1: Stationary authentic 10-ring asymmetric concentric wood mark */}
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        <g stroke={ringStroke} strokeWidth="3.6" strokeLinecap="butt">
          {/* 5 inner closed concentric growth rings (centered slightly right at cx=109, cy=100) */}
          <circle cx="109" cy="100" r="4.4" />
          <circle cx="109" cy="100" r="11.0" />
          <circle cx="109" cy="100" r="17.6" />
          <circle cx="109" cy="100" r="24.2" />
          <circle cx="109" cy="100" r="30.8" />

          {/* 5 outer stepped concentric arcs open on the right — authentic HOLZ silhouette */}
          <path d="M 138.47 123.03 A 37.4 37.4 0 1 1 138.47 76.97" />
          <path d="M 136.09 134.67 A 44.0 44.0 0 1 1 136.09 65.33" />
          <path d="M 129.58 146.23 A 50.6 50.6 0 1 1 129.58 53.77" />
          <path d="M 117.95 156.50 A 57.2 57.2 0 1 1 117.95 43.50" />
          <path d="M 100.12 163.18 A 63.8 63.8 0 0 1 100.12 36.82" />
        </g>
      </svg>

      {/* Layer 2: 360° circular ring text — GPU-composited pure concentric orbit around (50%, 50%) */}
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none absolute inset-0 h-full w-full ${
          spinRing ? (slowSpin ? 'holz-ring-spin-slow' : 'holz-ring-spin') : ''
        }`}
      >
        <defs>
          {/* Full clockwise 360° circle starting at 212° (just before MİMARLIK so no glyph crosses 0%/100%) */}
          <path
            id={pathId}
            d="M 30.46 56.55 A 82 82 0 1 1 169.54 143.45 A 82 82 0 1 1 30.46 56.55"
          />
        </defs>
        <text
          fill={textFill}
          fontFamily="var(--font-sans), Inter, -apple-system, BlinkMacSystemFont, sans-serif"
          fontSize="14.2"
          fontWeight="600"
          letterSpacing="3.4"
          dominantBaseline="central"
        >
          {RING_SEGMENTS.map((seg) => (
            <textPath
              key={`${seg.offset}-${seg.text}`}
              href={`#${pathId}`}
              startOffset={seg.offset}
              textAnchor="middle"
              fill={seg.isDash ? dashFill : textFill}
            >
              {seg.text}
            </textPath>
          ))}
        </text>
      </svg>
    </span>
  )
}

interface BrandLogoProps {
  light?: boolean
  showSubtitle?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
  spinRing?: boolean
}

export function BrandLogo({
  light = false,
  showSubtitle = false,
  size = 'md',
  spinRing = true,
}: BrandLogoProps) {
  const markSize =
    size === 'xl'
      ? 'h-28 w-28 sm:h-36 sm:w-36'
      : size === 'lg'
        ? 'h-20 w-20 sm:h-24 sm:w-24'
        : size === 'sm'
          ? 'h-12 w-12'
          : 'h-14 w-14 xl:h-[60px] xl:w-[60px]'

  const wordmarkSize =
    size === 'xl'
      ? 'text-[2.75rem] sm:text-[3.5rem] tracking-[0.3em]'
      : size === 'lg'
        ? 'text-[30px] sm:text-[34px] tracking-[0.28em]'
        : size === 'sm'
          ? 'text-[20px] tracking-[0.24em]'
          : 'text-[24px] xl:text-[27px] tracking-[0.26em]'

  const gapSize = size === 'xl' ? 'gap-5 sm:gap-7' : size === 'lg' ? 'gap-4' : 'gap-2.5 sm:gap-3'

  const textColor = light ? 'text-white' : 'text-zinc-950'

  return (
    <span className={`inline-flex items-center ${gapSize} select-none`}>
      <HolzEmblem light={light} className={markSize} spinRing={spinRing} slowSpin={size === 'sm' || size === 'md'} />

      <span className="flex flex-col leading-none">
        <span className={`font-sans font-bold whitespace-nowrap ${wordmarkSize} ${textColor}`}>
          HOLZ
        </span>
        {showSubtitle && (
          <span
            className={`mt-2 text-[9.5px] tracking-[0.22em] uppercase whitespace-nowrap ${
              light ? 'text-[#C5A072]' : 'text-[#8C6740]'
            }`}
          >
            Mimarlık · Üretim · Proje · Tasarım
          </span>
        )}
      </span>
    </span>
  )
}
