import { useId } from 'react'

export interface HolzEmblemProps {
  light?: boolean
  className?: string
  spinRing?: boolean
  slowSpin?: boolean
}

const RING_SEGMENTS = [
  { text: 'MİMARLIK', offset: '10.95%', isDash: false },
  { text: '-', offset: '25.55%', isDash: true },
  { text: 'ÜRETİM', offset: '37.35%', isDash: false },
  { text: '-', offset: '49.15%', isDash: true },
  { text: 'PROJE', offset: '59.55%', isDash: false },
  { text: '-', offset: '69.95%', isDash: true },
  { text: 'TASARIM', offset: '83.15%', isDash: false },
  { text: '-', offset: '96.35%', isDash: true },
] as const

/**
 * Authentic HOLZ emblem:
 * - Stationary asymmetric 10-ring concentric wood cross-section mark (offset right)
 * - Prominent outer 360° circular typographic ring: "MİMARLIK - ÜRETİM - PROJE - TASARIM -"
 */
export function HolzEmblem({
  light = false,
  className = 'h-16 w-16',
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
        <g stroke={ringStroke} strokeWidth="3.9" strokeLinecap="butt">
          {/* 5 inner closed concentric growth rings (centered slightly right at cx=109.5, cy=100) */}
          <circle cx="109.5" cy="100" r="4.6" />
          <circle cx="109.5" cy="100" r="11.45" />
          <circle cx="109.5" cy="100" r="18.3" />
          <circle cx="109.5" cy="100" r="25.15" />
          <circle cx="109.5" cy="100" r="32.0" />

          {/* 5 outer stepped concentric arcs open on the right — authentic HOLZ silhouette */}
          <path d="M 140.11 123.92 A 38.85 38.85 0 1 1 140.11 76.08" />
          <path d="M 137.64 136.01 A 45.7 45.7 0 1 1 137.64 63.99" />
          <path d="M 130.87 148.01 A 52.55 52.55 0 1 1 130.87 51.99" />
          <path d="M 118.79 158.67 A 59.4 59.4 0 1 1 118.79 41.33" />
          <path d="M 100.28 165.61 A 66.25 66.25 0 0 1 100.28 34.39" />
        </g>
      </svg>

      {/* Layer 2: Bold 360° circular ring text — GPU-composited pure concentric orbit */}
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none absolute inset-0 h-full w-full ${
          spinRing ? (slowSpin ? 'holz-ring-spin-slow' : 'holz-ring-spin') : ''
        }`}
      >
        <defs>
          {/* Full clockwise 360° circle (r=87.5) starting at 212° so no word crosses 0%/100% */}
          <path
            id={pathId}
            d="M 25.80 53.63 A 87.5 87.5 0 1 1 174.20 146.37 A 87.5 87.5 0 1 1 25.80 53.63"
          />
        </defs>
        <text
          fill={textFill}
          fontFamily="var(--font-sans), Inter, -apple-system, BlinkMacSystemFont, sans-serif"
          fontSize="18"
          fontWeight="700"
          letterSpacing="2.8"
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
      ? 'h-36 w-36 sm:h-44 sm:w-44'
      : size === 'lg'
        ? 'h-20 w-20 sm:h-24 sm:w-24 xl:h-28 xl:w-28'
        : size === 'sm'
          ? 'h-14 w-14'
          : 'h-16 w-16 xl:h-[72px] xl:w-[72px]'

  const wordmarkSize =
    size === 'xl'
      ? 'text-[3rem] sm:text-[4rem] tracking-[0.3em]'
      : size === 'lg'
        ? 'text-[30px] sm:text-[34px] xl:text-[38px] tracking-[0.26em]'
        : size === 'sm'
          ? 'text-[22px] tracking-[0.24em]'
          : 'text-[26px] xl:text-[30px] tracking-[0.26em]'

  const gapSize = size === 'xl' ? 'gap-6 sm:gap-8' : size === 'lg' ? 'gap-3.5 sm:gap-4' : 'gap-2.5 sm:gap-3.5'

  const textColor = light ? 'text-white' : 'text-zinc-950'

  return (
    <span className={`inline-flex max-w-full items-center ${gapSize} select-none`}>
      <HolzEmblem
        light={light}
        className={markSize}
        spinRing={spinRing}
        slowSpin={size === 'sm' || size === 'md'}
      />

      <span className="flex min-w-0 flex-col leading-none">
        <span className={`font-sans font-bold whitespace-nowrap ${wordmarkSize} ${textColor}`}>
          HOLZ
        </span>
        {showSubtitle && (
          <span
            className={`mt-2 text-[9.5px] leading-relaxed tracking-[0.16em] uppercase sm:text-[10px] sm:tracking-[0.18em] ${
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
