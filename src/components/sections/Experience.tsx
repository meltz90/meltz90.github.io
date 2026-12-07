import { motion } from 'framer-motion'
import { experience } from '@/data/experience'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

export function Experience() {
  return (
    <section id="experience" className="relative pt-[var(--section)] pb-[var(--section)]">
      <Container>
        <ScrollReveal className="mb-12">
          <SectionHeader
            label="Professional Experience"
            heading="A Career in Technology Delivery"
            description={
              <>
                Verified career information drawn from the existing portfolio.
                Entries marked as placeholders contain editable text — replace
                them with specific companies, dates, and achievements in
                <code className="text-accent">src/data/experience.ts</code>.
              </>
            }
          />
        </ScrollReveal>

        <div className="relative max-w-[700px] mx-auto">
          {/* Timeline spine */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/8 -translate-x-1/2" />

          {experience.map((entry, i) => {
            const isLeft = i % 2 === 0
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.7 }}
                className={cn(
                  'relative mb-14',
                  isLeft ? 'pr-[52%]' : 'pl-[52%]',
                )}
              >
                <div className="absolute left-1/2 top-4 w-2 h-2 rounded-full border-2 border-accent bg-accent -translate-x-1/2 shadow-[0_0_0_8px_rgba(99,102,241,0.2)]" />
                {entry.isPlaceholder && (
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-px h-4 bg-white/8" />
                )}

                <div className={cn('flex flex-col gap-2', isLeft ? 'items-end' : 'items-start')}>
                  <div className="flex items-center gap-2">
                    <span className="text-[0.7rem] font-heading font-bold uppercase tracking-wider text-accent">
                      {entry.period}
                    </span>
                    <Badge variant="secondary">{entry.position}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-heading font-bold text-text-primary">
                      {entry.company}
                    </span>
                    {entry.isPlaceholder && (
                      <span className="text-xs font-mono text-text-secondary">[placeholder]</span>
                    )}
                  </div>
                  {entry.location && (
                    <p className="text-xs text-text-secondary">
                      {entry.location}
                    </p>
                  )}
                </div>

                <div className={cn('mt-4 rounded-card border border-white/6 bg-card p-5 shadow-soft', isLeft ? 'ml-4' : 'mr-4')}>
                  <p className="text-text-secondary leading-relaxed mb-4">
                    {entry.summary}
                  </p>

                  {entry.keyContributions.length > 0 && (
                    <>
                      <h4 className="font-heading font-bold text-text-primary mb-3">Key Contributions</h4>
                      <ul className="list-disc list-inside text-text-secondary space-y-2 mb-5">
                        {entry.keyContributions.map((c: string) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {entry.technologies.map((t: string) => (
                      <Badge key={t} variant="secondary">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-12">
          {experience.some((e) => e.isPlaceholder) && (
            <div className="rounded-card border border-white/6 bg-card p-6">
              <p className="text-sm text-text-secondary">
                Some timeline entries use editable placeholders. Update{' '}
                <code className="text-accent">src/data/experience.ts</code> with
                verified employment history to personalise this section.
              </p>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
