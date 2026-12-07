import { skills } from '@/data/skills'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'

export function TechStack() {
  return (
    <section id="tech-stack" className="relative pt-[var(--section)] pb-[var(--section)]">
      <Container>
        <ScrollReveal className="mb-10">
          <SectionHeader
            label="Technology Stack"
            heading="Tools & Domains of Practice"
            description={
              <>
                Technologies and domains supported by actual professional
                experience. No arbitrary skill percentages — only areas of
                demonstrated practice.
              </>
            }
          />
        </ScrollReveal>

        <div className="space-y-8">
          {skills.map((cat) => (
            <ScrollReveal key={cat.category}>
              <div className="scroll-reveal-wrap">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="w-px h-3 bg-accent flex-shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading font-bold text-text-primary text-sm">
                    {cat.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {cat.items.map((item: string) => (
                    <Badge
                      key={item}
                      variant="secondary"
                      className="whitespace-nowrap"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
