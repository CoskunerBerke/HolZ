import type { KeyboardEvent, ReactNode } from 'react'

export interface Perspective3DCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  glare?: boolean
  tone?: 'light' | 'dark'
  onClick?: () => void
}

export interface Perspective3DLayerProps {
  children: ReactNode
  translateZ?: number
  className?: string
}

export function Perspective3DLayer({
  children,
  className = '',
}: Perspective3DLayerProps) {
  return <div className={className}>{children}</div>
}

export function Perspective3DCard({
  children,
  className = '',
  tone = 'light',
  onClick,
}: Perspective3DCardProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onClick()
    }
  }

  const surfaceTone =
    tone === 'dark'
      ? 'border-white/15 bg-[#161514] text-white hover:border-[#C5A072]/60'
      : 'border-black/10 bg-white text-[#1C1B19] hover:border-[#B58E63]/70'

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={`relative border shadow-[0_6px_24px_rgba(16,15,14,0.08)] transition-[border-color,box-shadow] duration-300 hover:shadow-[0_14px_38px_rgba(16,15,14,0.14)] ${surfaceTone} ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
