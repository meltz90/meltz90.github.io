import { useParams } from 'react-router-dom'
import {
  ArrowLeft,
  FileText,
  Image as ImageIcon,
} from '@/components/ui/icons'
import { Link } from 'react-router-dom'
import { projects } from '@/data/projects'
import { getCaseStudy } from '@/data/caseStudies'
import { personal } from '@/data/personal'
import { WorkflowDiagram } from '@/components/common/WorkflowDiagram'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

export function CaseStudy() {
  const { id } = useParams<{ id: string }>()
  const project = projects.find((p) => p.id === id)
  const cs = id ? getCaseStudy(id) : undefined

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-h1 font-heading font-bold text-text-primary mb-3">
          Project not found
        </h1>
        <p className="text-text-secondary mb-6">
          The requested case study could not be found.
        </p>
        <Link to="/projects" className="text-accent hover:underline">
          &larr; Return to projects
        </Link>
      </div>
    )
  }

  return (
    <section className="min-h-[70vh] pt-20 pb-24 px-6">
      <div className="mx-auto max-w-[1000px]">
        {/* Breadcrumb / back */}
        <ScrollReveal className="mb-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-[0.75rem] font-heading font-bold uppercase tracking-wider text-accent hover:text-accent/90 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> View All Projects
          </Link>
        </ScrollReveal>

        {/* Header */}
        <ScrollReveal className="mb-10">
          <div className="flex flex-col lg:flex-row lg:items-start lg:gap-12">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="secondary">{project.category}</Badge>
                <Badge
                  variant={
                    project.status === 'completed' ? 'success' : 'secondary'
                  }
                >
                  {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                </Badge>
              </div>
              <h1 className="text-[clamp(2rem,4vw,3rem)] font-heading font-bold text-text-primary mb-5 leading-tight">
                {project.title}
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed mb-6">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <Badge key={t} variant="secondary" className="whitespace-nowrap">
                    {t}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-3 text-xs font-mono text-text-secondary/70">
                <span className="flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" />
                  {project.year}
                </span>
                <span className="w-px h-3 bg-white/10" />
                <span>{personal.location}</span>
              </div>
            </div>
            <div className="flex-1 lg:flex-none lg:w-[420px]">
              <div className="aspect-video rounded-card overflow-hidden border border-white/6 bg-card shadow-glow">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {cs && (
          <>
            {/* Body sections */}
            <div className="space-y-14">
              <ScrollReveal>
                <section>
                  <h2 className="text-h2 font-heading font-bold text-text-primary mb-4">Project Overview</h2>
                  <p className="text-text-secondary leading-relaxed">
                    {cs.overview}
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal className="mt-4">
                <section>
                  <h2 className="text-h2 font-heading font-bold text-text-primary mb-4">Business Challenge</h2>
                  <p className="text-text-secondary leading-relaxed">
                    {cs.challenge}
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal className="mt-4">
                <section>
                  <h2 className="text-h2 font-heading font-bold text-text-primary mb-4">Project Objectives</h2>
                  <ul className="list-disc list-inside text-text-secondary space-y-2 leading-relaxed">
                    {cs.objectives.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </section>
              </ScrollReveal>

              <ScrollReveal className="mt-4">
                <section>
                  <h2 className="text-h2 font-heading font-bold text-text-primary mb-4">My Role &amp; Responsibilities</h2>
                  <p className="text-text-secondary leading-relaxed mb-4">
                    {cs.role}
                  </p>
                  <ul className="list-disc list-inside text-text-secondary space-y-2 leading-relaxed">
                    {cs.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </section>
              </ScrollReveal>

              <ScrollReveal className="mt-4">
                <section>
                  <h2 className="text-h2 font-heading font-bold text-text-primary mb-4">Proposed Solution</h2>
                  <p className="text-text-secondary leading-relaxed">
                    {cs.solution}
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal className="mt-4">
                <section>
                  <h2 className="text-h2 font-heading font-bold text-text-primary mb-4">
                    {cs.diagram === 'architecture'
                      ? 'System Architecture'
                      : 'Workflow'}
                  </h2>
                  <p className="text-text-secondary text-sm mb-4">
                    {cs.diagram === 'architecture'
                      ? 'High-level system architecture for this engagement.'
                      : 'Trigger-to-output workflow for this automation.'}
                  </p>
                  <WorkflowDiagram
                    title={cs.diagram === 'architecture' ? 'System Architecture' : 'Automation Workflow'}
                  />
                </section>
              </ScrollReveal>

              <ScrollReveal className="mt-4">
                <section>
                  <h2 className="text-h2 font-heading font-bold text-text-primary mb-4">Design &amp; Implementation Approach</h2>
                  <p className="text-text-secondary leading-relaxed">
                    {cs.approach}
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal className="mt-4">
                <section>
                  <h2 className="text-h2 font-heading font-bold text-text-primary mb-4">Technologies Used</h2>
                  <div className="flex flex-wrap gap-3">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal className="mt-4">
                <section>
                  <h2 className="text-h2 font-heading font-bold text-text-primary mb-4">Screenshots &amp; Visual Assets</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="aspect-square rounded-card border border-white/6 bg-card overflow-hidden">
                      <img
                        src={project.image}
                        alt={`${project.title} — interface`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40" />
                      <div className="absolute bottom-2 left-2 z-10 text-[0.7rem] font-mono font-bold text-white bg-black/60 px-2 py-0.5 rounded">
                        Interface Screenshot
                      </div>
                    </div>
                    <div className="aspect-square rounded-card border border-white/6 bg-card flex flex-col justify-center items-center gap-2 p-6">
                      <ImageIcon className="w-10 h-10 text-text-secondary" />
                      <p className="text-xs text-text-secondary text-center">
                        Additional visual assets (wireframes, prototypes,
                        architecture diagrams) available on request.
                      </p>
                    </div>
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal className="mt-4">
                <section>
                  <h2 className="text-h2 font-heading font-bold text-text-primary mb-4">Business Outcomes</h2>
                  <div className={cn('p-5 rounded-lg', cs.outcomesVerified ? 'bg-success/10 border border-success/20' : 'bg-white/5 border border-white/8')}>
                    <p className="text-text-secondary leading-relaxed mb-3">
                      {cs.outcomes}
                    </p>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 px-2 py-0.5 rounded text-[0.65rem] font-mono font-bold uppercase tracking-wider',
                        cs.outcomesVerified
                          ? 'bg-success/20 text-success border border-success/30'
                          : 'bg-white/5 text-text-secondary border border-white/10',
                      )}
                    >
                      {cs.outcomesVerified ? 'Verified outcome' : 'Outcome not independently verified'}
                    </span>
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal className="mt-4">
                <section>
                  <h2 className="text-h2 font-heading font-bold text-text-primary mb-4">Lessons Learned</h2>
                  <ul className="list-disc list-inside text-text-secondary space-y-2 leading-relaxed">
                    {cs.lessons.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </section>
              </ScrollReveal>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
