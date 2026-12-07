/**
 * Centralised TypeScript type definitions for portfolio content.
 * All editable content lives in src/data/ and is typed here.
 */

export interface Personal {
  name: string
  headline: string
  roles: string[]
  description: string
  email: string
  location: string
  profileImage: string
  cvFile: string
  experienceYears: string
  since: string
  availability?: { enabled: boolean; text: string }
}

export interface ExperienceItem {
  id: string
  company: string
  position: string
  period: string
  location?: string
  type: 'employment' | 'freelance' | 'consulting'
  summary: string
  responsibilities: string[]
  keyContributions: string[]
  technologies: string[]
  achievements: string[]
  isPlaceholder: boolean
}

export interface Project {
  id: string
  name: string
  title: string
  category: string
  categories: string[]
  description: string
  shortDescription: string
  image: string
  year: number | string
  tech: string[]
  liveUrl?: string
  documentUrl?: string
  sourceUrl?: string
  featured: boolean
  status: 'completed' | 'proposed' | 'demo'
}

export interface SkillCategory {
  category: string
  items: string[]
}

export interface Service {
  id: string
  title: string
  description: string
  longDescription?: string
  icon: string
  benefits: string[]
}

export interface SocialLink {
  label: string
  url: string
  icon: string
}

export interface NavItem {
  label: string
  href: string
  exact?: boolean
}

export interface HighlightItem {
  id: string
  label: string
  value?: string
  icon: string
  description: string
}
