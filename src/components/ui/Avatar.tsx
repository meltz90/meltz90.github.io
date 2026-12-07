import { cn } from '@/lib/utils'

export interface AvatarProps {
  src: string
  alt: string
  className?: string
}

export function Avatar({ src, alt, className }: AvatarProps) {
  return (
    <div className={cn('relative overflow-hidden rounded-card', className)}>
      <img
        src={src}
        alt={alt}
        className="block w-full h-full object-cover"
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}
