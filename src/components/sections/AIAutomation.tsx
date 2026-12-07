import { motion } from 'framer-motion'
import { WorkflowDiagram } from '@/components/common/WorkflowDiagram'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Container } from '@/components/ui/Container'
import { cn } from '@/lib/utils'

export interface AutomationExample {
  id: string
  title: string
  description: string
  status: 'completed' | 'proposed' | 'demo'
  verified: boolean
}

export const automations: AutomationExample[] = [
  {
    id: 'hr-process-automation',
    title: 'HR Process Automation',
    description:
      'End-to-end HR process automation covering onboarding, notifications, and employee lifecycle events, reducing manual HR administration.',
    status: 'completed',
    verified: true,
  },
  {
    id: 'automated-notifications',
    title: 'Automated Notifications',
    description:
      'Automated notification workflows (n8n) that alert the right stakeholders at the right time across HR and enterprise systems.',
    status: 'completed',
    verified: true,
  },
  {
    id: 'document-processing',
    title: 'Document Processing',
    description:
      'Intelligent document ingestion, classification, and routing with business-rule validation before system integration.',
    status: 'demo',
    verified: false,
  },
  {
    id: 'data-consolidation',
    title: 'Data Consolidation',
    description:
      'Scheduled consolidation of fragmented data sources into a unified view for reporting and decision-making.',
    status: 'demo',
    verified: false,
  },
  {
    id: 'business-workflow-automation',
    title: 'Business Workflow Automation',
    description:
      'Multi-step business workflows orchestrating approvals, data transformation, and cross-system notifications.',
    status: 'proposed',
    verified: false,
  },
  {
    id: 'ai-assisted-operations',
    title: 'AI-Assisted Operations',
    description:
      'AI-assisted triage and operations support that surfaces recommendations and reduces resolution time.',
    status: 'proposed',
    verified: false,
  },
  {
    id: 'system-integrations',
    title: 'System Integrations',
    description:
      'API-based integrations connecting enterprise applications, enabling reliable data exchange and workflow orchestration.',
    status: 'completed',
    verified: true,
  },
]

const STATUS_LABEL: Record<string, { label: string; variant: 'default' | 'secondary' | 'success' }> = {
  completed: { label: 'Completed', variant: 'success' },
  proposed: { label: 'Proposed', variant: 'default' },
  demo: { label: 'Demonstration', variant: 'secondary' },
}

export function AIAutomation() {
  return (
    <section id="ai-automation" className="relative pt-[var(--section)] pb-[var(--section)] bg-bg-secondary">
      <Container>
        <ScrollReveal className="mb-12">
          <SectionHeader
            label="AI & Automation Showcase"
            heading="Intelligent Workflows in Motion"
            description={
              <>
                Representative automation patterns presented as trigger-to-output
                workflows. Completed items reflect verified delivered work;
                proposed and demonstration items are illustrative capability
                examples and are clearly labelled.
              </>
            }
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {automations.map((auto) => (
            <motion.div
              key={auto.id}
              whileHover={{ y: -6 }}
              className={cn(
                'rounded-card border border-white/6 bg-card p-6 hover:border-white/12 hover:shadow-glow transition-all duration-300 flex flex-col',
                auto.status === 'completed' ? 'border-success/20' : '',
              )}
            >
              <div className="flex items-center gap-2 mb-4">
                <span
                  className={cn(
                    'inline-flex items-center gap-1 px-2 py-0.5 rounded text-[0.65rem] font-mono font-bold',
                    auto.status === 'completed'
                      ? 'bg-success/10 text-success border border-success/30'
                      : auto.status === 'proposed'
                      ? 'bg-white/5 text-accent border border-accent/30'
                      : 'bg-white/5 text-text-secondary border border-white/10',
                  )}
                >
                  {STATUS_LABEL[auto.status].label}
                </span>
                {!auto.verified && (
                  <span className="text-[0.65rem] font-mono text-text-secondary/70 italic">
                    illustrative
                  </span>
                )}
              </div>
              <h3 className="font-heading font-bold text-text-primary mb-3 leading-tight">
                {auto.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-5 flex-1">
                {auto.description}
              </p>
              <WorkflowDiagram title="Workflow" />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
