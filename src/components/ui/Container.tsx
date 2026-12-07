import { cn } from '@/lib/utils'

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {}
export function Container({ className, children }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8',
        className,
      )}
    >
      {children}
    </div>
  )
}
