import { motion } from 'framer-motion'
import { highlights } from '@/data/highlights'
import { Badge } from '@/components/ui/Badge'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { cn } from '@/lib/utils'

// Lucide icon map by highlight id (kept free of unverified claims)
const ICONS: Record<string, string> = {
  'hl-experience': 'Clock',
  'hl-enterprise-architecture': 'Building2',
  'hl-ai-automation': 'Zap',
  'hl-hr-tech': 'Users',
  'hl-product-design': 'PenTool',
  'hl-technical-leadership': 'Zap',
  'hl-digital-transformation': 'Layout',
  'hl-systems-integration': 'Link',
}

function bentoSpan(id: string) {
  // Bento grid: varied spans for a premium editorial layout
  const spans: Record<string, { col?: number; row?: number }> = {
    'hl-experience': { col: 2, row: 2 },
    'hl-enterprise-architecture': { col: 2, row: 1 },
    'hl-ai-automation': { col: 1, row: 2 },
    'hl-digital-transformation': { col: 2, row: 1 },
  }
  return spans[id]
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
            const span = bentoSpan(item.id)
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6 }}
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
                    <span
                      dangerouslySetInnerHTML={{
                        __html: iconMarkup(ICONS[item.id]),
                      }}
                      aria-hidden="true"
                    />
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
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function iconMarkup(name: string) {
  // Minimal inline SVGs to avoid heavy icon imports for decorative bento icons
  const svgs: Record<string, string> = {
    Clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    Building2: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2V7H9V2"/><path d="M17 2V7H15V2"/><path d="M21 2V7H19V2"/><path d="M5 2V7H3V2"/><path d="M9 22V15H7V22"/><path d="M15 22V11H13V22"/><path d="M21 22V17H19V22"/></svg>',
    Zap: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    Users: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    PenTool: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>',
    Layout: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    Link: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  }
  return svgs[name] || svgs.Zap
}
