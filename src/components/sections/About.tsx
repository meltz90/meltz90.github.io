import { personal } from '@/data'
import { Avatar } from '@/components/ui/Avatar'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Container } from '@/components/ui/Container'

/**
 * About Me section.
 * Copy is grounded in verified statements from the existing portfolio
 * (active since 2006; previously UI/UX Manager; HR technology domain;
 * cross-functional leadership; pre-sales engagement; Manila-based).
 */

const aboutCopy = [
  'A multidisciplinary technology professional based in Manila, Philippines, active in the web industry since 2006. I operate at the intersection of solutions architecture, intelligent automation, and human-centered design.',
  'Previously a UI/UX Manager, I have led cross-functional teams to improve user experience, mobile and web application design, and product usability — with deep domain expertise in Talent and Human Resource technology products.',
  'I bridge business strategy, enterprise architecture, AI-driven workflow transformation, and seamless user-centered delivery to help organisations modernise legacy systems and scale with confidence.',
]

const pillars = [
  {
    title: 'Technology Leadership',
    body: 'Technical strategy, stakeholder management, and solution delivery across enterprise engagements.',
  },
  {
    title: 'Architecture & Design',
    body: 'Scalable system planning, technical documentation, and human-centered UI/UX design for web and mobile.',
  },
  {
    title: 'Business Process Improvement',
    body: 'AI-driven workflow transformation and automation that reduce manual effort and improve operational efficiency.',
  },
  {
    title: 'Cross-Functional Collaboration',
    body: 'Pre-sales consulting, requirements gathering, and architecture presentations that align technical and business stakeholders.',
  },
]

export function About() {
  return (
    <section id="about" className="relative pt-[var(--section)] pb-[var(--section)]">
      <Container>
        <ScrollReveal className="mb-14">
          <SectionHeader
            label="About Me"
            heading="Where Design Meets System Thinking"
            description={
              <>
                {aboutCopy.map((p, i) => (
                  <p key={i} className="text-text-secondary leading-relaxed mb-5">
                    {p}
                  </p>
                ))}
              </>
            }
          />
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          {/* Text column */}
          <ScrollReveal className="lg:order-2">
            <div className="space-y-6">
              <h3 className="text-h3 font-heading font-bold text-text-primary">
                Professional Background
              </h3>
              <p className="text-text-secondary leading-relaxed">
                I bring {personal.experienceYears} years of industry experience
                to every engagement, with a particular focus on HR technology,
                enterprise systems, and intelligent automation. My practice
                combines architecture rigor with design sensibility to deliver
                solutions that are both technically sound and human-centered.
              </p>

              <h3 className="text-h3 font-heading font-bold text-text-primary mt-8">
                Verified Experience Highlights
              </h3>
              <ul className="space-y-4 text-text-secondary leading-relaxed">
                {[
                  `Active in the web industry since ${personal.since}`,
                  `Previously served as UI/UX Manager leading cross-functional teams`,
                  'Deep domain expertise in Talent and Human Resource technology products',
                  'Pre-sales engagement: requirements gathering, technical proposals, solution demonstrations',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="p-5 rounded-card border border-white/6 bg-card hover:border-white/12 transition-colors"
                >
                  <h4 className="font-heading font-bold text-text-primary mb-2">
                    {p.title}
                  </h4>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Image column */}
          <ScrollReveal className="lg:order-1">
            <div className="relative">
              <Avatar
                src={personal.profileImage}
                alt={personal.name}
                className="w-full aspect-[4/5] shadow-glow border border-white/8"
              />
              <div className="absolute -bottom-6 -left-6 flex flex-col gap-1 px-4 py-3 rounded-card border border-white/8 bg-card/90 backdrop-blur shadow-soft">
                <div className="text-xs font-mono text-text-secondary">{personal.since}</div>
                <div className="text-2xl font-heading font-bold text-text-primary">
                  {personal.experienceYears}
                </div>
                <div className="text-xs font-heading font-bold text-text-secondary uppercase tracking-wider">
                  Industry
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/6 pt-10">
          {[
            { value: personal.experienceYears, label: 'Years Experience' },
            { value: personal.since, label: 'Active Since' },
            { value: 'UI/UX Manager', label: 'Previous Role' },
            { value: 'HR Tech', label: 'Domain' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-2xl font-heading font-bold text-text-primary mb-1">
                {item.value}
              </div>
              <div className="text-xs text-text-secondary uppercase tracking-wider">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
