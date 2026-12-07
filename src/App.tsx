import { useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  ScrollRestoration,
  useSearchParams,
  useNavigate,
} from 'react-router-dom'
import { Home } from '@/pages/Home'
import { CaseStudy } from '@/pages/CaseStudy'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'

/**
 * App router.
 *
 * GitHub Pages static hosting note:
 * - Client-side routes (/projects/:id) are served via public/404.html which
 *   redirects to /index.html?gp=<path>. This component reads `gp` and
 *   navigates to the original path so case studies resolve correctly.
 */

function AppRouter() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  useEffect(() => {
    const gp = searchParams.get('gp')
    const pathname = window.location.pathname
    const target =
      gp ||
      (pathname === '/index.html' ? '/' : null)

    if (target && target !== pathname) {
      navigate(target, { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <ErrorBoundary>
      <ScrollRestoration />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="projects" element={<Home />} />
        <Route path="projects/:id" element={<CaseStudy />} />
      </Routes>
      <Footer />
    </ErrorBoundary>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  )
}
