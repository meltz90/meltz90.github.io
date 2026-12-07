import {
  Clock,
  Building2,
  Zap,
  Users,
  PenTool,
  Layout,
  Link,
} from '@/components/ui/icons'
import { highlights } from '@/data/highlights'
import { Badge } from '@/components/ui/Badge'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { cn } from '@/lib/utils'

/**
 * Lucide icon map by highlight id.
 * Kept free of unverified claims — icons are decorative only.
 */
const ICONS: Record<string, React.ElementType> = {
  'hl-experience': Clock,
  'hl-enterprise-architecture': Building2,
  'hl-ai-automation': Zap,
  'hl-hr-tech': Users,
  'hl-product-design': PenTool,
  'hl-technical-leadership': Zap,
  'hl-digital-transformation': Layout,
  'hl-systems-integration': Link,
}

function bentoSpan(id: string) {
  // Bento grid: varied spans for a premium editorial layout
  const spans: Record<string, { col?: number; row?: number }> = {
    'hl-experience': { col: 2, row: 2 },
    'hl-enterprise-architecture': { col: 2, row: 1 },
    'hl-ai-automation': { col: 1, row: 2 },
    'hl-digital-transformation': { col: 2, row: 1 },
  }
  return spans[id] || { col: 1, row: 1 }
}

export function Highlights() {
  return (
    <section id="highlights" className="relative pt-[var(--section)] pb-[var(--section)]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-10">
          <h2 className="text-h1 font-heading font-bold text-text-primary mb-3 leading-tight">
            Professional Highlights
          </h2>
          <p className="text-text-secondary leading-relaxed max-w-2xl">
            A multidisciplinary technology practice at the intersection of
            architecture, automation, and design.
          </p>
        </ScrollReveal>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          style={{
            gridAutoRows: '220px',
          }}
        >
          {highlights.map((item) => {
            const Icon = ICONS[item.id]
            const span = bentoSpan(item.id)
            return (
              <div
                key={item.id}
                style={{
                  gridColumn: `span ${span.col || 1}`,
                  gridRow: `span ${span.row || 1}`,
                }}
                className={cn(
                  'rounded-card border border-white/6 bg-card p-6 text-text-primary hover:border-accent/50 transition-colors duration-300 group',
                  span.row === 2 ? 'flex flex-col justify-between' : '',
                )}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <Badge variant="secondary">{item.label}</Badge>
                </div>
                <div className={span.row === 2 ? 'flex-1' : ''}>
                  <p className="text-lg font-heading font-bold text-text-primary mb-2 leading-tight">
                    {item.value}
                  </p>
                  <p className="text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
