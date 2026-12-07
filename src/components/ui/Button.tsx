import React, { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'default',
      size = 'md',
      asChild = false,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? (React as any).Fragment : 'button'

    const base =
      'inline-flex items-center justify-center font-heading font-medium transition-all duration-200 ease-out outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50'

    const variants = {
      default: 'bg-accent text-white hover:bg-accent/90 shadow-glow',
      outline:
        'border border-white/10 bg-transparent hover:bg-white/5 text-text-primary',
      ghost: 'hover:bg-white/5 text-text-secondary hover:text-text-primary',
      accent:
        'bg-accent-secondary text-bg hover:bg-accent-secondary/90 text-bg font-bold',
    }

    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-8 py-4 text-base',
    }

    return (
      <Comp
        ref={ref as any}
        className={cn(base, variants[variant], sizes[size], 'rounded-button', className)}
        {...(asChild ? {} : { type: 'button' })}
        {...props}
      />
    )
  },
)

Button.displayName = 'Button'
