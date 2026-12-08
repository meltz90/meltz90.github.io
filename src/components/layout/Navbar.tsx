import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Download } from '@/components/ui/icons'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { personal } from '@/data/personal'
import { navItems } from '@/data/nav'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { cn } from '@/lib/utils'

const sectionIds = ['about', 'expertise', 'experience', 'projects', 'services', 'contact']

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const activeId = useScrollSpy(sectionIds)

  const closeMenu = () => setIsOpen(false)

  const isAnchor = (href: string) => href.includes('#')

  const isActive = (href: string) => {
    if (isAnchor(href)) {
      return activeId === href.split('#')[1]
    }
    return location.pathname === href
  }

  const handleAnchorClick = (hash: string, close: () => void) => {
    close()
    const id = hash.split('#')[1]
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const NavLink = ({ item, close }: { item: (typeof navItems)[number]; close: () => void }) => {
    if (isAnchor(item.href)) {
      return (
        <a
          key={item.label}
          href={item.href}
          onClick={() => handleAnchorClick(item.href, close)}
          className={cn(
            'text-sm font-medium transition-colors',
            isActive(item.href)
              ? 'text-accent'
              : 'text-text-secondary hover:text-text-primary',
          )}
        >
          {item.label}
        </a>
      )
    }
    return (
      <Link
        key={item.label}
        to={item.href}
        onClick={close}
        className={cn(
          'text-sm font-medium transition-colors',
          isActive(item.href)
            ? 'text-accent'
            : 'text-text-secondary hover:text-text-primary',
        )}
      >
        {item.label}
      </Link>
    )
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-white/6 bg-bg/80 backdrop-blur-lg supports-[backdrop-filter]:bg-bg/60 transition-colors duration-300">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            to="/"
            className="font-heading font-bold text-xl text-text-primary tracking-tight"
          >
            Mel Catuiran
          </Link>

          <div className="flex items-center gap-3">
            {/* Desktop navigation */}
            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <NavLink key={item.label} item={item} close={closeMenu} />
              ))}
              <ThemeToggle />
              {personal.cvFile && (
                <a
                  href={personal.cvFile}
                  download
                  className="text-sm font-medium text-text-secondary hover:text-accent transition-colors underline underline-offset-4"
                >
                  <Download className="w-4 h-4 mr-1.5" /> CV
                </a>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className="md:hidden p-2 text-text-secondary hover:text-text-primary rounded-md hover:bg-white/5"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-md"
          onClick={closeMenu}
          aria-hidden="true"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center py-24 text-center">
            <Link
              to="/"
              onClick={closeMenu}
              className="block mb-8 font-heading font-bold text-3xl text-text-primary"
            >
              Mel Catuiran
            </Link>
            <div className="space-y-4">
              {navItems.map((item) => (
                <NavLink key={item.label} item={item} close={closeMenu} />
              ))}
              <ThemeToggle />
              {personal.cvFile && (
                <a
                  href={personal.cvFile}
                  download
                  className="mt-6 inline-block text-sm font-medium text-text-secondary hover:text-accent underline underline-offset-4"
                >
                  Download CV
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
