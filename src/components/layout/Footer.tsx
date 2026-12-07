import { Link } from 'react-router-dom'
import {
  ChevronUp,
  Github,
  Mail,
  MapPin,
  Download,
} from '@/components/ui/icons'
import { personal } from '@/data/personal'
import { email } from '@/data/social'
import { navItems } from '@/data/nav'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/6 bg-bg-secondary text-text-secondary">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 items-start justify-between pt-12 pb-8">
          {/* Branding */}
          <div className="flex flex-col gap-4 lg:w-[260px]">
            <span className="font-heading font-bold text-xl text-text-primary">Mel Catuiran</span>
            <p className="text-sm leading-relaxed max-w-xs">
              Solutions Architect &amp; AI Automation Specialist. Designing
              intelligent systems and delivering meaningful digital solutions.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="https://github.com/meltz90" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent transition-colors" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href={`mailto:${email}`} className="text-text-secondary hover:text-accent transition-colors" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick navigation */}
          <div className="hidden lg:flex lg:flex-col lg:gap-6 lg:w-[200px]">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-text-primary mb-4">Quick Navigation</h3>
            <div className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-sm text-text-secondary hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="hidden lg:flex lg:flex-col lg:gap-3 lg:w-[200px]">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-text-primary mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
                <span>{personal.location}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
                <a href={`mailto:${email}`} className="text-text-primary hover:text-accent transition-colors underline underline-offset-2">
                  {email}
                </a>
              </div>
              <a
                href={personal.cvFile}
                download
                className="flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-accent transition-colors"
              >
                <Download className="w-4 h-4" /> Download CV
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/6 mt-12 pt-8 pb-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <span className="text-text-secondary">
            &copy; {currentYear} Mel Catuiran. All rights reserved.
          </span>
          <span className="text-text-secondary">Manila, Philippines</span>
          <button
            className="text-text-secondary hover:text-accent transition-colors flex items-center gap-1 rounded-md p-1.5 hover:bg-white/5"
            aria-label="Back to top"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
