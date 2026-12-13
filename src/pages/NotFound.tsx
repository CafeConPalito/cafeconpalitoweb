import { Link } from 'react-router-dom'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { Seo } from '@/components/Seo'
import { buttonVariants } from '@/components/ui/button'
import { site } from '@/data/site'
import { notFoundMeta } from '@/lib/seo'

export default function NotFound() {
  return (
    <>
      <Seo meta={notFoundMeta} />
      <Navbar />
      <main
        id="contenido"
        tabIndex={-1}
        className="mx-auto flex min-h-[70dvh] max-w-2xl flex-col items-center justify-center gap-6 px-4 pt-16 text-center outline-none"
      >
        {/* La taza vacía: el logotipo sobre el número */}
        <img src={site.logoMark} alt="" width={584} height={640} className="h-20 w-auto opacity-80" />
        <p className="text-accent-ink text-[56px] leading-[60px] font-bold tabular-nums">404</p>
        <h1 className="text-[40px] leading-12 font-bold">Esta taza está vacía</h1>
        <p className="text-ink-muted">
          La página que buscas no existe o se ha movido. Vuelve al inicio y te ponemos otro café.
        </p>
        <Link to="/" className={buttonVariants({ variant: 'primary', shape: 'pill' })}>
          Volver al inicio
        </Link>
      </main>
      <Footer />
    </>
  )
}
