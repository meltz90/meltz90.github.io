/**
 * Professional highlights for the Bento Grid.
 * Values avoid unverified metrics. "20+ years" is confirmed by the site's
 * stated "active since 2006". All other items are capability statements.
 */

import { HighlightItem } from '@/types'

export const highlights: HighlightItem[] = [
  {
    id: 'hl-experience',
    label: 'Industry Experience',
    value: '20+ Years',
    icon: 'Clock',
    description:
      'Active in the web and technology industry since 2006, spanning enterprise systems, mobile, web, and HR technology.',
  },
  {
    id: 'hl-enterprise-architecture',
    label: 'Enterprise Systems Architecture',
    icon: 'Building2',
    description:
      'Scalable architecture and solution design for enterprise applications, from planning to technical documentation.',
  },
  {
    id: 'hl-ai-automation',
    label: 'AI & Workflow Automation',
    icon: 'Zap',
    description:
      'Intelligent workflows and AI-assisted operations, including n8n-based automation for HR and enterprise processes.',
  },
  {
    id: 'hl-hr-tech',
    label: 'HR Technology',
    icon: 'Users',
    description:
      'HRIS, payroll, employee self-service, workforce management, and employee lifecycle solutions.',
  },
  {
    id: 'hl-product-design',
    label: 'Product Design',
    icon: 'PenTool',
    description:
      'Human-centered UI/UX design, design systems, prototyping, and usability improvement for digital products.',
  },
  {
    id: 'hl-technical-leadership',
    label: 'Technical Leadership',
    icon: 'Zap',
    description:
      'Technical strategy, stakeholder management, solution delivery, and cross-functional collaboration.',
  },
  {
    id: 'hl-digital-transformation',
    label: 'Digital Transformation',
    icon: 'Layout',
    description:
      'Modernising legacy processes and systems to deliver measurable business impact and digital maturity.',
  },
  {
    id: 'hl-systems-integration',
    label: 'Systems Integration',
    icon: 'Link',
    description:
      'API integration, data exchange, and workflow orchestration connecting enterprise applications.',
  },
] as const
