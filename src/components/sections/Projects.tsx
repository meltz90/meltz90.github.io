import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { projects, projectCategories } from '@/data/projects'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All Projects')

  const filtered =
    activeFilter === 'All Projects'
      ? projects
      : projects.filter((p) => p.categories.some((c) => c === activeFilter))

  return (
    <section id="projects" className="relative pt-[var(--section)] pb-[var(--section)] bg-bg-secondary">
      <Container>
        <ScrollReveal className="mb-10">
          <SectionHeader
            label="Featured Projects"
            heading="Selected Work"
            description={
              <>
                A curated selection of projects spanning solutions architecture,
                AI and automation, enterprise systems, and UI/UX design. Duplicate
                entries from the original portfolio have been consolidated.
              </>
            }
          />
        </ScrollReveal>

        {/* Filter bar */}
        <ScrollReveal className="mb-10">
          <div className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                  activeFilter === cat
                    ? 'bg-accent text-white shadow-glow'
                    : 'border border-white/8 bg-white/5 text-text-secondary hover:bg-white/10 hover:text-text-primary',
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Project grid */}
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="mt-12 text-center py-20">
            <p className="text-text-secondary">No projects match this category.</p>
          </div>
        )}
      </Container>
    </section>
  )
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const hasDemo = Boolean(project.liveUrl)

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative rounded-card border border-white/6 bg-card overflow-hidden hover:border-white/12 hover:shadow-glow transition-all duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
        <div className="absolute top-3 left-3 z-10">
          <Badge variant="secondary">{project.category}</Badge>
        </div>
        <div className="absolute bottom-3 right-3 z-10">
          <span className="text-[0.7rem] font-mono font-bold text-white/80">
            {project.year}
          </span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-heading font-bold text-text-primary leading-tight">
            {project.title}
          </h3>
          <span className="text-[0.7rem] font-mono font-bold text-text-secondary">
            {project.status.toUpperCase()}
          </span>
        </div>
        <p className="text-text-secondary text-sm leading-relaxed mb-5 line-clamp-2">
          {project.shortDescription}
        </p>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.slice(0, 4).map((t) => (
            <Badge key={t} variant="secondary" className="text-[0.65rem]">
              {t}
            </Badge>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Link
            to={`/projects/${project.id}`}
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-button border border-white/8 bg-white/5 text-xs font-heading font-medium text-text-secondary hover:bg-white/10 hover:text-text-primary transition-colors"
          >
            View Case Study
          </Link>
          {hasDemo ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-3 py-2 rounded-button border border-white/8 bg-white/5 text-xs font-heading font-medium text-text-secondary hover:bg-white/10 hover:text-text-primary transition-colors"
            >
              Live Demo
            </a>
          ) : null}
        </div>
      </div>
    </motion.div>
  )
}
