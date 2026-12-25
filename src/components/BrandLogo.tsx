interface BrandLogoProps {
  light?: boolean
  showSubtitle?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export function BrandLogo({
  light = false,
  showSubtitle = false,
  size = 'md',
}: BrandLogoProps) {
  const markSize =
    size === 'xl'
      ? 'h-20 w-20 sm:h-24 sm:w-24'
      : size === 'lg'
        ? 'h-16 w-16'
        : size === 'sm'
          ? 'h-10 w-10'
          : 'h-12 w-12 xl:h-14 xl:w-14'

  const wordmarkSize =
    size === 'xl'
      ? 'text-[2.75rem] sm:text-[3.5rem] tracking-[0.3em]'
      : size === 'lg'
        ? 'text-[30px] sm:text-[34px] tracking-[0.28em]'
        : size === 'sm'
          ? 'text-[20px] tracking-[0.24em]'
          : 'text-[24px] xl:text-[27px] tracking-[0.26em]'

  const gapSize = size === 'xl' ? 'gap-5 sm:gap-6' : size === 'lg' ? 'gap-4' : 'gap-3'

  const textColor = light ? 'text-white' : 'text-zinc-950'
  const strokeMain = light ? '#FFFFFF' : '#18181B'
  const strokeAccent = '#C5A072'

  return (
    <span className={`inline-flex items-center ${gapSize} select-none`}>
      {/* Authentic HOLZ concentric wood-ring emblem */}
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
          strokeWidth="2.05"
          strokeLinecap="round"
        />
        <path
          d="M52.8 23.8C49.6 15.6 41.5 9.8 32 9.5"
          stroke={strokeAccent}
          strokeWidth="2.05"
          strokeLinecap="round"
        />
        <path
          d="M32 14.2C22.2 14.2 14.2 22.2 14.2 32C14.2 41.8 22.2 49.8 32 49.8C39.2 49.8 45.4 45.5 48.2 39.2"
          stroke={strokeMain}
          strokeWidth="1.85"
          strokeLinecap="round"
        />
        <path
          d="M47.6 24.4C44.8 18.4 38.9 14.2 32 14.2"
          stroke={strokeMain}
          strokeWidth="1.85"
          strokeLinecap="round"
        />
        <path
          d="M32 19C24.8 19 19 24.8 19 32C19 39.2 24.8 45 32 45C37.6 45 42.4 41.4 44.2 36.4"
          stroke={strokeMain}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M43.6 26.8C41.5 22.2 37.1 19 32 19"
          stroke={strokeAccent}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M32 23.8C27.5 23.8 23.8 27.5 23.8 32C23.8 36.5 27.5 40.2 32 40.2C35.8 40.2 39 37.5 39.9 33.9"
          stroke={strokeMain}
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <circle
          cx="32"
          cy="32"
          r="3.8"
          stroke={strokeAccent}
          strokeWidth="1.75"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-sans font-bold whitespace-nowrap ${wordmarkSize} ${textColor}`}
        >
          HOLZ
        </span>
        {showSubtitle && (
          <span
            className={`mt-2 text-[9.5px] tracking-[0.22em] uppercase whitespace-nowrap ${
              light ? 'text-[#C5A072]' : 'text-[#8C6740]'
            }`}
          >
            İç Mimari · Proje · Mobilya · Üretim
          </span>
        )}
      </span>
    </span>
  )
}
