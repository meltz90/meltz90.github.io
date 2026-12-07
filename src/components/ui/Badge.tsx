import { cn } from '@/lib/utils'

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'success'
}

export function Badge({
  className,
  variant = 'default',
  ...props
}: BadgeProps) {
  const base =
    'inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.65rem] font-mono font-bold tracking-wider uppercase transition-colors'

  const variants = {
    default: 'border border-white/10 bg-white/5 text-text-secondary',
    secondary:
      'border border-accent/30 bg-accent/10 text-accent hover:bg-accent/20',
    success:
      'border border-success/30 bg-success/10 text-success hover:bg-success/20',
  }

  return (
    <div
      className={cn(base, variants[variant], className)}
      {...props}
    />
  )
}
