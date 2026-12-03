import { Hero } from './components/hero/Hero'
import { FaixaInstitucional } from './components/layout/FaixaInstitucional'
import { Footer } from './components/layout/Footer'
import { Nav } from './components/layout/Nav'
import { ProgressBar } from './components/layout/ProgressBar'
import { ComoSerDoador } from './components/sections/ComoSerDoador'
import { Diagnostico } from './components/sections/Diagnostico'
import { Familia } from './components/sections/Familia'
import { SecaoMitos } from './components/sections/Mitos'
import { QuandoDoar } from './components/sections/QuandoDoar'
import { Numeros } from './components/sections/Numeros'
import { QuemSomos } from './components/sections/QuemSomos'
import { Quiz } from './components/sections/Quiz'
import { Relatos } from './components/sections/Relatos'
import { Rim } from './components/sections/Rim'
import { Transplantes } from './components/sections/Transplantes'
import { site } from './content/site'
import { useLenis } from './hooks/useLenis'

export default function App() {
  useLenis()
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-full bg-ink px-5 py-3 font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {site.pularConteudo}
      </a>
      <ProgressBar />
      {/* o menu vem primeiro e fica sempre no topo (sticky); a seção institucional rola embaixo dele */}
      <Nav />
      <div id="inicio">
        <FaixaInstitucional />
      </div>
      <div className="overflow-x-clip">
        {/* 12 seções, na ordem da spec docs/superpowers/specs/2026-12-02-ajustes-feedback-alunos-design.md (§6) */}
        <main id="conteudo" tabIndex={-1} className="outline-none">
          <Hero />
          <Transplantes />
          <Numeros />
          <QuandoDoar />
          <Diagnostico />
          <ComoSerDoador />
          <Rim />
          <Familia />
          <Relatos />
          <SecaoMitos />
          <Quiz />
          <QuemSomos />
        </main>
        <Footer />
      </div>
    </>
  )
}
