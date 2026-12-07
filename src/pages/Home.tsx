import { Hero } from '@/components/sections/Hero'
import { Highlights } from '@/components/sections/Highlights'
import { About } from '@/components/sections/About'
import { Expertise } from '@/components/sections/Expertise'
import { Experience } from '@/components/sections/Experience'
import { Projects } from '@/components/sections/Projects'
import { AIAutomation } from '@/components/sections/AIAutomation'
import { TechStack } from '@/components/sections/TechStack'
import { Services } from '@/components/sections/Services'
import { Contact } from '@/components/sections/Contact'

export function Home() {
  return (
    <div className="bg-bg text-text-primary">
      <Hero />
      <Highlights />
      <About />
      <Expertise />
      <Experience />
      <Projects />
      <AIAutomation />
      <TechStack />
      <Services />
      <Contact />
    </div>
  )
}
