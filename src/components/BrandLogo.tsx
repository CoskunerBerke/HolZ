interface BrandLogoProps {
  light?: boolean
  showSubtitle?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function BrandLogo({
  light = false,
  showSubtitle = false,
  size = 'md',
}: BrandLogoProps) {
  const markSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-9 w-9'
  const textColor = light ? 'text-white' : 'text-zinc-950'
  const subColor = light ? 'text-white/65' : 'text-zinc-500'
  const strokeMain = light ? '#FFFFFF' : '#18181B'
  const strokeAccent = '#B58E63'

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Authentic wood-ring emblem inspired directly by Holz Concept's printed catalog */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${markSize} shrink-0`}
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="28"
          stroke={strokeMain}
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <path
          d="M32 9.5C19.6 9.5 9.5 19.6 9.5 32C9.5 44.4 19.6 54.5 32 54.5C40.8 54.5 48.4 49.4 52.1 42"
          stroke={strokeMain}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M52.8 23.8C49.6 15.6 41.5 9.8 32 9.5"
          stroke={strokeAccent}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M32 14.2C22.2 14.2 14.2 22.2 14.2 32C14.2 41.8 22.2 49.8 32 49.8C39.2 49.8 45.4 45.5 48.2 39.2"
          stroke={strokeMain}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M47.6 24.4C44.8 18.4 38.9 14.2 32 14.2"
          stroke={strokeMain}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M32 19C24.8 19 19 24.8 19 32C19 39.2 24.8 45 32 45C37.6 45 42.4 41.4 44.2 36.4"
          stroke={strokeMain}
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M43.6 26.8C41.5 22.2 37.1 19 32 19"
          stroke={strokeAccent}
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M32 23.8C27.5 23.8 23.8 27.5 23.8 32C23.8 36.5 27.5 40.2 32 40.2C35.8 40.2 39 37.5 39.9 33.9"
          stroke={strokeMain}
          strokeWidth="1.55"
          strokeLinecap="round"
        />
        <circle
          cx="32"
          cy="32"
          r="3.6"
          stroke={strokeAccent}
          strokeWidth="1.6"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.22em] whitespace-nowrap ${
            size === 'lg' ? 'text-xl' : size === 'sm' ? 'text-sm' : 'text-[17px]'
          } ${textColor}`}
        >
          HOLZ
        </span>
        <span
          className={`mt-0.5 font-display font-medium tracking-[0.34em] whitespace-nowrap ${
            size === 'lg' ? 'text-[11px]' : 'text-[9.5px]'
          } ${subColor}`}
        >
          CONCEPT
        </span>
        {showSubtitle && (
          <span
            className={`mt-1.5 text-[9px] tracking-[0.22em] uppercase whitespace-nowrap ${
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
