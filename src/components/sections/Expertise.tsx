import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Container } from '@/components/ui/Container'
import {
  Building2,
  Zap,
  Link,
  PenTool,
  Users,
  Target,
} from '@/components/ui/icons'

export const expertise = [
  {
    id: 'solutions-architecture',
    title: 'Solutions Architecture',
    icon: Building2,
    description:
      'Enterprise architecture, solution design, technical documentation, and scalable system planning that align technology with business goals.',
  },
  {
    id: 'ai-automation',
    title: 'AI & Workflow Automation',
    icon: Zap,
    description:
      'Intelligent workflows, process automation, AI-assisted business operations, and application integration to reduce manual effort.',
  },
  {
    id: 'systems-integration',
    title: 'Systems Integration',
    icon: Link,
    description:
      'API integration, enterprise applications, data exchange, and workflow orchestration connecting systems into a cohesive whole.',
  },
  {
    id: 'product-ux',
    title: 'Product Strategy & UI/UX',
    icon: PenTool,
    description:
      'User research, product design, prototyping, design systems, and usability improvement for web and mobile applications.',
  },
  {
    id: 'hr-technology',
    title: 'HR Technology',
    icon: Users,
    description:
      'HRIS, payroll, employee self-service, workforce management, and employee lifecycle solutions for HR technology environments.',
  },
  {
    id: 'technical-leadership',
    title: 'Technical Leadership',
    icon: Zap,
    description:
      'Technical strategy, stakeholder management, solution delivery, and cross-functional collaboration across enterprise engagements.',
  },
  {
    id: 'pre-sales',
    title: 'Pre-Sales & Consulting',
    icon: Target,
    description:
      'Requirements gathering, technical proposals, solution demonstrations, and architecture presentations that win business and align stakeholders.',
  },
] as const

export function Expertise() {
  return (
    <section id="expertise" className="relative pt-[var(--section)] pb-[var(--section)] bg-bg-secondary">
      <Container>
        <ScrollReveal className="mb-10">
          <SectionHeader
            label="Core Expertise"
            heading="Capabilities That Drive Business Value"
            description={
              <>
                Seven core capabilities spanning architecture, automation,
                integration, design, and leadership — each applied to deliver
                measurable outcomes for enterprise and HR technology clients.
              </>
            }
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {expertise.map((cap) => (
            <div
              key={cap.id}
              className="p-6 rounded-card border border-white/6 bg-card hover:border-white/12 hover:shadow-glow transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-5 group-hover:bg-accent group-hover:text-white transition-colors">
                <cap.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-bold text-text-primary mb-3 leading-tight">
                {cap.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
