import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface WorkflowDiagramProps {
  title?: string
  steps?: string[]
  activeStepIndex?: number
  className?: string
}

const DEFAULT_STEPS = [
  'Trigger',
  'Processing',
  'Business Rules',
  'Integration',
  'Output',
]

export function WorkflowDiagram({
  title,
  steps = DEFAULT_STEPS,
  activeStepIndex = 0,
  className,
}: WorkflowDiagramProps) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {title && (
        <h4 className="font-heading font-bold text-text-primary text-sm">
          {title}
        </h4>
      )}
      <div className="flex items-center justify-between gap-2">
        {steps.map((step, i) => {
          const active = i === activeStepIndex
          const completed = i < activeStepIndex
          return (
            <motion.div
              key={step}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.15, duration: 0.4 }}
              className="flex flex-col items-center gap-1.5 relative z-10"
            >
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-[0.7rem] font-mono font-bold border transition-colors duration-300',
                  active
                    ? 'bg-accent text-white border-accent shadow-glow'
                    : completed
                    ? 'bg-success text-white border-success'
                    : 'border-white/10 text-text-secondary',
                )}
              >
                {i + 1}
              </div>
              <span
                className={cn(
                  'text-[0.65rem] font-mono font-bold uppercase tracking-wider text-center leading-none',
                  active
                    ? 'text-accent'
                    : completed
                    ? 'text-success'
                    : 'text-text-secondary',
                )}
              >
                {step}
              </span>
              {i < steps.length - 1 && (
                <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-px h-8 bg-white/8 z-0" />
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
