import { services } from '@/data/services'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Container } from '@/components/ui/Container'
import { Card, CardTitle, CardDescription } from '@/components/ui/Card'
import {
  Building2,
  Zap,
  Link,
  PenTool,
  Users,
  Layout,
  Target,
} from '@/components/ui/icons'

const ICONS: Record<string, React.ElementType> = {
  Building2,
  Zap,
  Link,
  Users,
  Layout,
  PenTool,
  Target,
}

export function Services() {
  return (
    <section id="services" className="relative pt-[var(--section)] pb-[var(--section)] bg-bg-secondary">
      <Container>
        <ScrollReveal className="mb-10">
          <SectionHeader
            label="Professional Services"
            heading="How I Can Help"
            description={
              <>
                Service offerings focused on business value — from architecture
                and automation to digital transformation and product design.
              </>
            }
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => {
            const Icon = ICONS[service.icon]
            return (
              <Card
                key={service.id}
                className="p-6 hover:border-white/12 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-5 group-hover:bg-accent group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
                <div className="mt-5 space-y-2">
                  {service.benefits.map((b) => (
                    <div key={b} className="flex items-start gap-2 text-sm text-text-secondary">
                      <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent mt-1.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
