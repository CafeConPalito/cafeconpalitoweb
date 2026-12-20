import { Appreciation } from '@/components/Appreciation'
import { Closing } from '@/components/Closing'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { Navbar } from '@/components/Navbar'
import { Projects } from '@/components/Projects'
import { Seo } from '@/components/Seo'
import { Services } from '@/components/Services'
import { Team } from '@/components/Team'
import { people } from '@/data/people'
import { homeMeta } from '@/lib/seo'

export default function Home() {
  return (
    <>
      <Seo meta={homeMeta(people)} />
      <Navbar anchors />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <Team />
        <Projects />
        <Appreciation />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
