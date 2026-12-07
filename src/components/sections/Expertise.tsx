import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Container } from '@/components/ui/Container'

export const expertise = [
  {
    id: 'solutions-architecture',
    title: 'Solutions Architecture',
    icon: 'Building2',
    description:
      'Enterprise architecture, solution design, technical documentation, and scalable system planning that align technology with business goals.',
  },
  {
    id: 'ai-automation',
    title: 'AI & Workflow Automation',
    icon: 'Zap',
    description:
      'Intelligent workflows, process automation, AI-assisted business operations, and application integration to reduce manual effort.',
  },
  {
    id: 'systems-integration',
    title: 'Systems Integration',
    icon: 'Link',
    description:
      'API integration, enterprise applications, data exchange, and workflow orchestration connecting systems into a cohesive whole.',
  },
  {
    id: 'product-ux',
    title: 'Product Strategy & UI/UX',
    icon: 'PenTool',
    description:
      'User research, product design, prototyping, design systems, and usability improvement for web and mobile applications.',
  },
  {
    id: 'hr-technology',
    title: 'HR Technology',
    icon: 'Users',
    description:
      'HRIS, payroll, employee self-service, workforce management, and employee lifecycle solutions for HR technology environments.',
  },
  {
    id: 'technical-leadership',
    title: 'Technical Leadership',
    icon: 'Zap',
    description:
      'Technical strategy, stakeholder management, solution delivery, and cross-functional collaboration across enterprise engagements.',
  },
  {
    id: 'pre-sales',
    title: 'Pre-Sales & Consulting',
    icon: 'Target',
    description:
      'Requirements gathering, technical proposals, solution demonstrations, and architecture presentations that win business and align stakeholders.',
  },
] as const

const ICONS: Record<string, string> = {
  'Building2': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2V7H9V2"/><path d="M17 2V7H15V2"/><path d="M21 2V7H19V2"/><path d="M5 2V7H3V2"/><path d="M9 22V15H7V22"/><path d="M15 22V11H13V22"/><path d="M21 22V17H19V22"/></svg>',
  'Zap': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  'Link': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  'PenTool': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>',
  'Users': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  'Target': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
}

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
                <span
                  dangerouslySetInnerHTML={{ __html: ICONS[cap.icon] }}
                  aria-hidden="true"
                />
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
