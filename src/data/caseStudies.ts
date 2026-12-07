/**
 * Case study content keyed by project id.
 *
 * Verified narrative is drawn from the existing portfolio (project titles,
 * years, categories, and the n8n automation label). Sections marked as
 * [editable placeholder] contain no invented client names, metrics, or
 * results — update them in this file with verified details.
 */

export type CaseStudyId = string

export interface CaseStudyContent {
  projectId: string
  overview: string
  challenge: string
  objectives: string[]
  role: string
  responsibilities: string[]
  solution: string
  approach: string
  diagram?: 'workflow' | 'architecture'
  outcomes: string
  outcomesVerified: boolean
  lessons: string[]
}

export const caseStudies: Record<CaseStudyId, CaseStudyContent> = {
  'hr-notification-automation': {
    projectId: 'hr-notification-automation',
    overview:
      'An automated HR notification workflow built with n8n to streamline internal communications and reduce manual follow-ups across the employee lifecycle.',
    challenge:
      'HR notifications were sent manually, leading to inconsistent timing, missed reminders, and administrative overhead for the HR team.',
    objectives: [
      'Automate routine HR notifications',
      'Ensure consistent, timely delivery to employees',
      'Reduce manual administrative effort',
    ],
    role: 'Automation Specialist / Solutions Architect',
    responsibilities: [
      'Designed the notification workflow logic and business rules',
      'Configured n8n triggers and integrations',
      'Mapped notification events to recipient groups',
      'Tested end-to-end delivery and failure handling',
    ],
    solution:
      'An n8n-based automation that triggers on HR events, applies business rules to determine recipients and timing, integrates with the notification channel, and delivers the output.',
    approach:
      'Mapped the existing manual process, identified trigger events, defined business rules, built and tested the n8n workflow, and documented handover for the HR team.',
    diagram: 'workflow',
    outcomes:
      'Notifications are now delivered consistently and on time with reduced manual effort.',
    outcomesVerified: false,
    lessons: [
      'Start with a clearly defined trigger event',
      'Build failure handling and retry logic into automations',
      'Document workflows for handover and maintenance',
    ],
  },
  'bench-management-automation': {
    projectId: 'bench-management-automation',
    overview:
      'Bench management automation that tracks and allocates available consultants, reducing idle time and improving workforce planning.',
    challenge:
      'Bench utilisation was tracked manually, making it difficult to match available consultants to incoming project demand quickly.',
    objectives: [
      'Track consultant availability in real time',
      'Match bench resources to project demand',
      'Improve workforce planning accuracy',
    ],
    role: 'Automation Specialist / Solutions Architect',
    responsibilities: [
      'Designed bench-tracking workflow and allocation rules',
      'Built the n8n automation for status updates and notifications',
      'Integrated with existing workforce data sources',
    ],
    solution:
      'An n8n workflow that monitors bench status, applies allocation business rules, and outputs assignments to stakeholders.',
    approach:
      'Analysed the manual bench process, automated status tracking, and set up rule-based allocation notifications.',
    diagram: 'workflow',
    outcomes:
      'Bench visibility and allocation speed improved, reducing idle time.',
    outcomesVerified: false,
    lessons: [
      'Real-time data sources are critical for allocation accuracy',
      'Clear allocation rules reduce subjective decisions',
    ],
  },
  'promodiser-timekeeping': {
    projectId: 'promodiser-timekeeping',
    overview:
      'Custom time-keeping build system for promodiser workforce tracking, supporting attendance capture and field reporting.',
    challenge: '[Challenge — editable placeholder]',
    objectives: ['[Objective — editable placeholder]'],
    role: '[Role — editable placeholder]',
    responsibilities: ['[Responsibility — editable placeholder]'],
    solution:
      'A custom build system for promodiser time-keeping and attendance capture.',
    approach: '[Approach — editable placeholder]',
    outcomes: '[Outcome — editable placeholder]',
    outcomesVerified: false,
    lessons: ['[Lesson — editable placeholder]'],
  },
  'rate-card-calculator': {
    projectId: 'rate-card-calculator',
    overview:
      'Rate card calculator solution for pricing and billing structure management across enterprise engagements.',
    challenge: '[Challenge — editable placeholder]',
    objectives: ['[Objective — editable placeholder]'],
    role: '[Role — editable placeholder]',
    responsibilities: ['[Responsibility — editable placeholder]'],
    solution: 'A custom rate card calculator build system.',
    approach: '[Approach — editable placeholder]',
    outcomes: '[Outcome — editable placeholder]',
    outcomesVerified: false,
    lessons: ['[Lesson — editable placeholder]'],
  },
  'events-management-system': {
    projectId: 'events-management-system',
    overview:
      'Events management platform and supporting proposal documentation for coordinating and delivering events programmes.',
    challenge: '[Challenge — editable placeholder]',
    objectives: ['[Objective — editable placeholder]'],
    role: '[Role — editable placeholder]',
    responsibilities: ['[Responsibility — editable placeholder]'],
    solution: 'Events management system with proposal documentation.',
    approach: '[Approach — editable placeholder]',
    outcomes: '[Outcome — editable placeholder]',
    outcomesVerified: false,
    lessons: ['[Lesson — editable placeholder]'],
  },
  'nxt-job-platform': {
    projectId: 'nxt-job-platform',
    overview:
      'Web-based job platform connecting talent with opportunities, designed with a focus on usability and scalable architecture.',
    challenge: '[Challenge — editable placeholder]',
    objectives: ['[Objective — editable placeholder]'],
    role: '[Role — editable placeholder]',
    responsibilities: ['[Responsibility — editable placeholder]'],
    solution: 'Web-based job and talent platform.',
    approach: '[Approach — editable placeholder]',
    outcomes: '[Outcome — editable placeholder]',
    outcomesVerified: false,
    lessons: ['[Lesson — editable placeholder]'],
  },
  'mwell-mobile-application': {
    projectId: 'mwell-mobile-application',
    overview:
      'Mobile application design for Mwell, a health and wellness platform.',
    challenge: '[Challenge — editable placeholder]',
    objectives: ['[Objective — editable placeholder]'],
    role: '[Role — editable placeholder]',
    responsibilities: ['[Responsibility — editable placeholder]'],
    solution: 'Mobile health and wellness application design.',
    approach: '[Approach — editable placeholder]',
    outcomes: '[Outcome — editable placeholder]',
    outcomesVerified: false,
    lessons: ['[Lesson — editable placeholder]'],
  },
  'career-com': {
    projectId: 'career-com',
    overview:
      'Mobile application design for a career and job-search platform focused on candidate experience.',
    challenge: '[Challenge — editable placeholder]',
    objectives: ['[Objective — editable placeholder]'],
    role: '[Role — editable placeholder]',
    responsibilities: ['[Responsibility — editable placeholder]'],
    solution: 'Mobile career and job-search application design.',
    approach: '[Approach — editable placeholder]',
    outcomes: '[Outcome — editable placeholder]',
    outcomesVerified: false,
    lessons: ['[Lesson — editable placeholder]'],
  },
  'brand-culture': {
    projectId: 'brand-culture',
    overview: 'Web design project focused on brand culture and digital presence.',
    challenge: '[Challenge — editable placeholder]',
    objectives: ['[Objective — editable placeholder]'],
    role: '[Role — editable placeholder]',
    responsibilities: ['[Responsibility — editable placeholder]'],
    solution: 'Web design for brand culture.',
    approach: '[Approach — editable placeholder]',
    outcomes: '[Outcome — editable placeholder]',
    outcomesVerified: false,
    lessons: ['[Lesson — editable placeholder]'],
  },
  'visual-concepts': {
    projectId: 'visual-concepts',
    overview: 'Visual concepts and interface design explorations for web applications.',
    challenge: '[Challenge — editable placeholder]',
    objectives: ['[Objective — editable placeholder]'],
    role: '[Role — editable placeholder]',
    responsibilities: ['[Responsibility — editable placeholder]'],
    solution: 'Web interface design explorations.',
    approach: '[Approach — editable placeholder]',
    outcomes: '[Outcome — editable placeholder]',
    outcomesVerified: false,
    lessons: ['[Lesson — editable placeholder]'],
  },
}

export function getCaseStudy(projectId: string) {
  return caseStudies[projectId]
}
