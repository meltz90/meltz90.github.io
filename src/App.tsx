import { useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  useSearchParams,
  useNavigate,
} from 'react-router-dom'
import { Home } from '@/pages/Home'
import { CaseStudy } from '@/pages/CaseStudy'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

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
  }, [])

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="projects" element={<Home />} />
        <Route path="projects/:id" element={<CaseStudy />} />
      </Routes>
      <Footer />
    </>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  )
}
