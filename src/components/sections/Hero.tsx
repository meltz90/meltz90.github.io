import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Download } from 'lucide-react'
import { personal } from '@/data/personal'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

/**
 * Hero section.
 * Animated workflow visualization: nodes represent system components, a pulse
 * travels along edges to suggest intelligent automation in motion.
 */
const NODES = [
  { id: 'n1', x: 10, y: 40, label: 'Trigger' },
  { id: 'n2', x: 45, y: 20, label: 'Process' },
  { id: 'n3', x: 80, y: 45, label: 'Integrate' },
  { id: 'n4', x: 55, y: 75, label: 'Output' },
]

const EDGES = [
  ['n1', 'n2'],
  ['n2', 'n3'],
  ['n3', 'n4'],
]

export function Hero() {
  const [pulseIndex, setPulseIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setPulseIndex((i) => (i + 1) % EDGES.length)
    }, 2200)
    return () => clearInterval(timer)
  }, [])

  const activeEdge = EDGES[pulseIndex]

  return (
    <section
      id="hero"
      className="relative min-h-[70vh] sm:min-h-[85vh] lg:min-h-[90vh] flex flex-col"
    >
      {/* Technology-inspired background grid */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(99,102,241,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111827_0%,#080c14_50%,#111827_100%)]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent)]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Animated workflow visualization */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[420px]" aria-hidden="true">
          <defs>
            <marker
              id="arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="2"
              orient="auto"
              markerUnits="strokeWidth"
            >
              <path d="M0,0 L0,4 L4,2 Z" fill="#6366F1" />
            </marker>
          </defs>
          {EDGES.map(([from, to]) => {
            const a = NODES.find((n) => n.id === from)
            const b = NODES.find((n) => n.id === to)
            if (!a || !b) return null
            const active = activeEdge[0] === from && activeEdge[1] === to
            return (
              <motion.line
                key={from + to}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={active ? '#22D3EE' : '#6366F1'}
                strokeWidth={active ? 2.5 : 1.2}
                strokeOpacity={active ? 1 : 0.35}
                markerEnd="url(#arrow)"
                animate={{ strokeDasharray: active ? '12 12' : '0 0', strokeDashoffset: active ? -24 : 0 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
              />
            )
          })}
          {NODES.map((node) => (
            <motion.circle
              key={node.id}
              cx={node.x}
              cy={node.y}
              r={5}
              fill="#6366F1"
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: NODES.indexOf(node) * 0.4,
                ease: 'easeInOut',
              }}
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        <ScrollReveal delay={0.1} className="flex-1 lg:flex-none lg:max-w-[480px]">
          <div className="flex items-center gap-2 mb-4">
            <span className="relative z-10 text-[0.7rem] font-heading font-bold uppercase tracking-wider text-accent">
              {personal.location}
            </span>
          </div>
          <h1 className="text-display font-heading font-bold text-text-primary mb-5 leading-none tracking-tight">
            {personal.name}
          </h1>
          <p className="text-lg font-heading font-semibold text-text-primary mb-4 leading-tight">
            {personal.headline}
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {personal.roles.map((role: string) => (
              <Badge key={role} variant="secondary" className="whitespace-nowrap">
                {role}
              </Badge>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed mb-8 max-w-[460px]">
            {personal.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <LinkWorkButton />
            <a
              href={personal.cvFile}
              download
              className="inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Button variant="outline" size="lg">
                <Download className="w-4 h-4 mr-2" /> Download CV
              </Button>
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Button variant="ghost" size="lg">
                <Mail className="w-4 h-4 mr-2" /> Let&rsquo;s Connect
              </Button>
            </a>
          </div>
          {personal.availability?.enabled && (
            <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-success/30 bg-success/10 text-success text-[0.75rem] font-heading font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              {personal.availability.text}
            </div>
          )}
        </ScrollReveal>

        <ScrollReveal delay={0.3} className="flex-1 lg:flex-none lg:max-w-[420px]">
          <div className="relative group">
            <Avatar src={personal.profileImage} alt={personal.name} className="w-full aspect-[4/5] shadow-glow border border-white/8" />
            <div className="absolute -bottom-4 -left-4 flex items-center gap-2 px-3 py-2 rounded-card border border-white/8 bg-card/80 backdrop-blur shadow-soft">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <div className="text-xs font-heading font-bold text-text-primary">
                {personal.experienceYears} Yrs
              </div>
              <div className="w-px h-4 bg-white/30" />
              <div className="text-xs font-mono text-text-secondary">{personal.since}</div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

function LinkWorkButton() {
  return (
    <a href="#projects" className="inline-flex items-center gap-2 whitespace-nowrap">
      <Button variant="default" size="lg">
        View My Work <ArrowRight className="w-4 h-4 ml-1" />
      </Button>
    </a>
  )
}
