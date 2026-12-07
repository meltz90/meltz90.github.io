import { Project } from '@/types'

/**
 * Portfolio projects.
 *
 * Sources: existing portfolio cards. Duplicate "Mwell" entries were
 * consolidated into a single "Mwell Mobile Application" entry. Technology
 * stacks list only what is verified or clearly evident from the source
 * material (n8n is verified from the original cards; other items describe
 * the delivery type rather than inventing specific tools).
 *
 * liveUrl      -> public-facing demo / site
 * documentUrl  -> PPTX / PDF proposal or case-study document (Google Drive)
 * status       -> completed | proposed | demo
 */

export const projects: Project[] = [
  {
    id: 'hr-notification-automation',
    name: 'HR Notification Automation',
    title: 'HR Notification Automation',
    category: 'AI & Automation',
    categories: ['AI & Automation', 'Enterprise Systems'],
    description:
      'Automated HR notification workflow built with n8n to streamline internal communications and reduce manual follow-ups across the employee lifecycle.',
    shortDescription: 'Automated HR notification workflow (n8n)',
    image: '/assets/hr.png',
    year: 2026,
    tech: ['n8n', 'Workflow Automation', 'HR Technology'],
    liveUrl: undefined,
    documentUrl: undefined,
    featured: true,
    status: 'completed',
  },
  {
    id: 'bench-management-automation',
    name: 'Bench Management Automation',
    title: 'Bench Management Automation',
    category: 'AI & Automation',
    categories: ['AI & Automation', 'Enterprise Systems'],
    description:
      'Bench management automation that tracks and allocates available consultants, reducing idle time and improving workforce planning.',
    shortDescription: 'Bench management and workforce allocation (n8n)',
    image: '/assets/floating.png',
    year: 2026,
    tech: ['n8n', 'Workflow Automation', 'Enterprise Systems'],
    liveUrl: undefined,
    documentUrl: undefined,
    featured: true,
    status: 'completed',
  },
  {
    id: 'promodiser-timekeeping',
    name: 'Promodiser Time Keeping',
    title: 'Promodiser Time Keeping System',
    category: 'Enterprise Systems',
    categories: ['Enterprise Systems', 'Systems Integration'],
    description:
      'Custom time-keeping build system for promodiser workforce tracking, supporting attendance capture and field reporting.',
    shortDescription: 'Custom time-keeping build system',
    image: '/assets/ipro.png',
    year: 2024,
    tech: ['Custom Build System', 'Enterprise Systems', 'Systems Integration'],
    liveUrl: undefined,
    documentUrl:
      'https://drive.google.com/file/d/11sRrGNFHdIPljvPV7yEYzt4EnF8UH4NY/view?usp=drive_link',
    featured: true,
    status: 'completed',
  },
  {
    id: 'rate-card-calculator',
    name: 'Rate Card Calculator',
    title: 'Rate Card Calculator',
    category: 'Solutions Architecture',
    categories: ['Solutions Architecture', 'Enterprise Systems'],
    description:
      'Rate card calculator solution for pricing and billing structure management across enterprise engagements.',
    shortDescription: 'Custom rate card calculator build system',
    image: '/assets/rate.png',
    year: 2026,
    tech: ['Custom Build System', 'Solutions Architecture', 'Systems Integration'],
    liveUrl: undefined,
    documentUrl:
      'https://drive.google.com/file/d/1zpU6Q0CoLfEqsO3FGXWJgSe4uef99CwT/view?usp=sharing',
    featured: true,
    status: 'completed',
  },
  {
    id: 'events-management-system',
    name: 'Events Management System',
    title: 'Events Management System',
    category: 'Enterprise Systems',
    categories: ['Enterprise Systems', 'Web Applications'],
    description:
      'Events management platform and supporting proposal documentation for coordinating and delivering events programmes.',
    shortDescription: 'Events management system (proposal)',
    image: '/assets/event.png',
    year: 2026,
    tech: ['Event Management', 'Enterprise Systems', 'Proposal Design'],
    liveUrl: undefined,
    documentUrl: undefined,
    featured: false,
    status: 'completed',
  },
  {
    id: 'nxt-job-platform',
    name: 'NXT Job Platform',
    title: 'NXT Job Platform',
    category: 'Web Applications',
    categories: ['Web Applications', 'Enterprise Systems', 'UI/UX Design'],
    description:
      'Web-based job platform connecting talent with opportunities, designed with a focus on usability and scalable architecture.',
    shortDescription: 'Web-based job and talent platform',
    image: '/assets/nxt.png',
    year: 2023,
    tech: ['Web Design', 'Job Platform', 'Enterprise Systems'],
    liveUrl:
      'https://drive.google.com/file/d/1dkZFB5r-NuvctTM2A-bgYQgqfgxhEwVC/view?usp=sharing',
    documentUrl: undefined,
    featured: true,
    status: 'completed',
  },
  {
    id: 'mwell-mobile-application',
    name: 'Mwell Mobile Application',
    title: 'Mwell Mobile Application',
    category: 'Mobile Applications',
    categories: ['Mobile Applications', 'UI/UX Design'],
    description:
      'Mobile application design for Mwell, a health and wellness platform. Consolidated from duplicate Mwell entries in the original portfolio.',
    shortDescription: 'Mobile health & wellness app design',
    image: '/assets/mwell1.png',
    year: 2024,
    tech: ['Mobile Design', 'UI/UX Design'],
    liveUrl: undefined,
    documentUrl: undefined,
    featured: true,
    status: 'completed',
  },
  {
    id: 'career-com',
    name: 'Career.com',
    title: 'Career.com',
    category: 'Mobile Applications',
    categories: ['Mobile Applications', 'UI/UX Design'],
    description:
      'Mobile application design for a career and job-search platform focused on candidate experience.',
    shortDescription: 'Mobile career & job-search app design',
    image: '/assets/careerapp.png',
    year: 2020,
    tech: ['Mobile Design', 'UI/UX Design'],
    liveUrl: undefined,
    documentUrl: undefined,
    featured: false,
    status: 'completed',
  },
  {
    id: 'brand-culture',
    name: 'Brand Culture',
    title: 'Brand Culture',
    category: 'Web Applications',
    categories: ['Web Applications', 'UI/UX Design'],
    description:
      'Web design project focused on brand culture and digital presence.',
    shortDescription: 'Web design — brand culture',
    image: '/assets/brandculture.jpg',
    year: 2016,
    tech: ['Web Design', 'UI/UX Design'],
    liveUrl: undefined,
    documentUrl: undefined,
    featured: false,
    status: 'completed',
  },
  {
    id: 'visual-concepts',
    name: 'Visual Concepts',
    title: 'Visual Concepts',
    category: 'Web Applications',
    categories: ['Web Applications', 'UI/UX Design'],
    description:
      'Visual concepts and interface design explorations for web applications.',
    shortDescription: 'Web design — visual concepts',
    image: '/assets/visual.jpg',
    year: 2017,
    tech: ['Web Design', 'UI/UX Design'],
    liveUrl: undefined,
    documentUrl: undefined,
    featured: false,
    status: 'completed',
  },
]

export const projectCategories: string[] = [
  'All Projects',
  'Solutions Architecture',
  'AI & Automation',
  'Enterprise Systems',
  'Web Applications',
  'Mobile Applications',
  'UI/UX Design',
]
