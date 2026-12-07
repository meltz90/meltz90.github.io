import { useEffect, useState, useRef } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

export interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  once?: boolean
  amount?: number
  style?: React.CSSProperties
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  once = true,
  amount = 0.14,
  style,
}: ScrollRevealProps) {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [visible, setVisible] = useState(prefersReducedMotion)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (prefersReducedMotion) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold: amount, rootMargin: '0px 0px -10% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [prefersReducedMotion, once, amount])

  const styleWithDelay = {
    ...style,
    transitionDelay: delay > 0 ? `${delay}s` : undefined,
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(30px)',
    transition:
      'opacity 0.7s ease-out, transform 0.7s ease-out' +
      (delay > 0 ? `, transition-delay ${delay}s` : ''),
  }

  return (
    <div className={cn(className)} style={style} ref={ref}>
      <div style={styleWithDelay}>{children}</div>
    </div>
  )
}
