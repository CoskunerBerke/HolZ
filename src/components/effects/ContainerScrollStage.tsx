import type { ReactNode } from 'react'

export interface ContainerScrollStageProps {
  children: ReactNode
  className?: string
  maxRotateX?: number
}

export function ContainerScrollStage({
  children,
  className = '',
}: ContainerScrollStageProps) {
  return <div className={`relative ${className}`}>{children}</div>
}
