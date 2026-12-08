import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

export interface SectionHeaderProps {
  label?: string
  heading: string
  description?: string | ReactNode
  className?: string
}

export function SectionHeader({
  label,
  heading,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('max-w-2xl', className)}>
      {label && (
        <div className="flex items-center gap-2 mb-3">
          <span className="relative z-10 text-[0.7rem] font-heading font-bold uppercase tracking-wider text-accent">
            {label}
          </span>
        </div>
      )}
      <h2 className="text-h1 font-heading font-bold text-text-primary mb-3 leading-tight">
        {heading}
      </h2>
      {description && (
        <div className="text-text-secondary leading-relaxed">
          {description}
        </div>
      )}
    </div>
  )
}
