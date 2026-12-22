import { Hero } from './components/hero/Hero'
import { Footer } from './components/layout/Footer'
import { Nav } from './components/layout/Nav'
import { ProgressBar } from './components/layout/ProgressBar'
import { BlocoDoacao } from './components/sections/doacao/BlocoDoacao'
import { BlocoDuvidas } from './components/sections/duvidas/BlocoDuvidas'
import { CenarioNumeros } from './components/sections/inicio/CenarioNumeros'
import { FunilDoacao } from './components/sections/inicio/FunilDoacao'
import { OQueETransplante } from './components/sections/inicio/OQueETransplante'
import { RecusaFamiliar } from './components/sections/inicio/RecusaFamiliar'
import { VidasTransformadas } from './components/sections/inicio/VidasTransformadas'
// Vídeo-roteiro fora da página até decidirmos o formato (22/12/2026); para voltar, descomente aqui, no <main> e em App.spec.tsx
// import { VideoRoteiro } from './components/sections/inicio/VideoRoteiro'
import { BlocoQuiz } from './components/sections/quiz/BlocoQuiz'
import { BlocoRelatos } from './components/sections/relatos/BlocoRelatos'
import { BlocoRim } from './components/sections/rim/BlocoRim'
import { BlocoSobre } from './components/sections/sobre/BlocoSobre'
import { BlocoTransplantes } from './components/sections/transplantes/BlocoTransplantes'
import { site } from './content/site'
import { useLenis } from './hooks/useLenis'

export default function App() {
  useLenis()
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-full bg-ink font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-5 focus:py-3"
      >
        {site.pularConteudo}
      </a>
      <ProgressBar />
      {/* o menu vem primeiro e fica sempre no topo (sticky) */}
      <Nav />
      {/* #inicio: alvo de "voltar ao início" no menu e no rodapé */}
      <div id="inicio" className="overflow-x-clip outline-none">
        {/* blocos na ordem da spec docs/superpowers/specs/2026-12-03-conteudo-mais-vida-02-design.md */}
        <main id="conteudo" tabIndex={-1} className="outline-none">
          <Hero />
          <OQueETransplante />
          <CenarioNumeros />
          <FunilDoacao />
          <RecusaFamiliar />
          <VidasTransformadas />
          {/* <VideoRoteiro /> */}
          <BlocoTransplantes />
          <BlocoRim />
          <BlocoDoacao />
          <BlocoRelatos />
          <BlocoDuvidas />
          <BlocoQuiz />
          <BlocoSobre />
        </main>
        <Footer />
      </div>
    </>
  )
}
