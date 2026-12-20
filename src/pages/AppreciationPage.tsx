import { Appreciation } from '@/components/Appreciation'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { Seo } from '@/components/Seo'
import { appreciationMeta } from '@/lib/seo'

export default function AppreciationPage() {
  return (
    <>
      <Seo meta={appreciationMeta} />
      <Navbar />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Appreciation />
      </main>
      <Footer />
    </>
  )
}
