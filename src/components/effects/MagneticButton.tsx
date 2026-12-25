import type { ReactNode } from 'react'

export interface MagneticButtonProps {
  children: ReactNode
  className?: string
  href?: string
  target?: string
  rel?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  strength?: number
  shimmer?: boolean
  variant?: 'primary' | 'secondary' | 'ghost' | 'custom'
  ariaLabel?: string
  disabled?: boolean
}

const VARIANT_CLASSES: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
  primary:
    'border border-[#141413] bg-[#141413] text-[#F4F0EA] hover:border-[#C5A072] hover:bg-[#1E1C19]',
  secondary:
    'border border-[#141413]/25 bg-[#F4F0EA] text-[#141413] hover:border-[#141413] hover:bg-white',
  ghost:
    'border border-white/30 bg-white/5 text-white hover:border-[#C5A072] hover:bg-white/12',
  custom: '',
}

export function MagneticButton({
  children,
  className = '',
  href,
  target,
  rel,
  onClick,
  type = 'button',
  variant = 'primary',
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  const baseClass =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap shrink-0 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-250 select-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-50'

  const combinedClass = `${baseClass} ${VARIANT_CLASSES[variant]} ${className}`.trim()

  const innerContent = (
    <span className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap">
      {children}
    </span>
  )

  if (href && !disabled) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        className={combinedClass}
      >
        {innerContent}
      </a>
    )
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={combinedClass}
    >
      {innerContent}
    </button>
  )
}
