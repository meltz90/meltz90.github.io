import { ExperienceItem } from '@/types'

/**
 * Professional experience / career timeline.
 *
 * Verified details are drawn from the existing portfolio (active in the web
 * industry since 2006; previously UI/UX Manager; HR technology domain;
 * cross-functional team leadership; pre-sales engagement; based in Manila).
 *
 * Entries marked isPlaceholder: true contain editable placeholder text and no
 * invented company names, dates, or achievements. Replace them with verified
 * information in this file — no component changes required.
 */

export const experience: ExperienceItem[] = [
  {
    id: 'exp-1',
    company: 'Independent Practice',
    position: 'Solutions Architect | UI/UX Designer',
    period: '2006 – Present',
    location: 'Manila, Philippines',
    type: 'consulting',
    summary:
      'Delivering enterprise architecture, intelligent automation, and human-centered design solutions since 2006. Bridging business strategy and technical delivery across HR technology, enterprise systems, and digital transformation initiatives.',
    responsibilities: [
      'Architect and design scalable digital solutions for enterprise and HR technology clients',
      'Lead AI and workflow automation initiatives using n8n and related integration platforms',
      'Drive UI/UX strategy, design systems, and product usability across web and mobile',
      'Manage pre-sales engagement: requirements gathering, technical proposals, solution demonstrations',
      'Collaborate with cross-functional stakeholders and technical leadership teams',
    ],
    keyContributions: [
      '20+ years of continuous delivery across enterprise systems, mobile, and web applications',
      'Specialised in HR technology: HRIS, payroll, employee self-service, workforce management',
      'Built automated notification and bench management workflows (n8n)',
    ],
    technologies: [
      'Enterprise Architecture',
      'AI & Workflow Automation (n8n)',
      'Systems Integration',
      'UI/UX Design & Design Systems',
      'HR Technology',
      'Pre-Sales & Technical Strategy',
    ],
    achievements: [
      'Active in the web industry since 2006',
      'Previously served as UI/UX Manager leading cross-functional teams',
      'Deep domain expertise in Talent and Human Resource technology products',
    ],
    isPlaceholder: false,
  },
  {
    id: 'exp-2',
    company: '[Company name — editable placeholder]',
    position: 'UI/UX Manager',
    period: '[Employment period — editable placeholder]',
    location: '[Location — editable placeholder]',
    type: 'employment',
    summary:
      'Led cross-functional teams to improve user experience, mobile and web application design, and product usability within HR technology products.',
    responsibilities: [
      'Managed UI/UX design for web and mobile applications',
      'Improved product usability through research, prototyping, and usability testing',
      'Collaborated with product, engineering, and stakeholder teams',
    ],
    keyContributions: [
      'Led cross-functional design teams',
      'Delivered usability improvements across mobile and web products',
    ],
    technologies: ['UI/UX Design', 'Mobile Design', 'Usability Testing', 'Design Systems'],
    achievements: [],
    isPlaceholder: true,
  },
  {
    id: 'exp-3',
    company: '[Company name — editable placeholder]',
    position: 'Technical Lead | Pre-Sales Consultant',
    period: '[Employment period — editable placeholder]',
    location: '[Location — editable placeholder]',
    type: 'employment',
    summary:
      'Provided technical strategy, stakeholder management, and solution delivery for enterprise engagements, including architecture presentations and solution demonstrations.',
    responsibilities: [
      'Technical strategy and solution delivery',
      'Stakeholder management and cross-functional collaboration',
      'Solution demonstrations and architecture presentations',
      'Requirements gathering and technical proposals',
    ],
    keyContributions: [],
    technologies: ['Technical Leadership', 'Pre-Sales Consulting', 'Solution Architecture'],
    achievements: [],
    isPlaceholder: true,
  },
]
