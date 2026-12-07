import { motion } from 'framer-motion'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

/**
 * Scroll-reveal wrapper. Respects prefers-reduced-motion by disabling motion
 * when the user has requested reduced motion.
 */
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

  return (
    <div className={cn(className)} style={style}>
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
        viewport={{
          once,
          amount: prefersReducedMotion ? 0 : amount,
        }}
        transition={{ duration: 0.7, ease: 'easeOut', delay }}
      >
        {children}
      </motion.div>
    </div>
  )
}
