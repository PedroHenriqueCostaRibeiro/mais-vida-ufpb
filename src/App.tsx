import { Hero } from './components/hero/Hero'
import { AnnouncementBar } from './components/layout/AnnouncementBar'
import { Footer } from './components/layout/Footer'
import { Nav } from './components/layout/Nav'
import { ProgressBar } from './components/layout/ProgressBar'
import { Diagnostico } from './components/sections/Diagnostico'
import { Doacao } from './components/sections/Doacao'
import { Familia } from './components/sections/Familia'
import { Rim } from './components/sections/Rim'
import { MorteEncefalica } from './components/sections/MorteEncefalica'
import { Numeros } from './components/sections/Numeros'
import { Section } from './components/ui/Section'
import { faq } from './content/faq'
import { mitos } from './content/mitos'
import { quemSomos } from './content/quemSomos'
import { quiz } from './content/quiz'
import { relatos } from './content/relatos'
import { site } from './content/site'
import { useLenis } from './hooks/useLenis'

// Seções provisórias (substituídas nas Tasks 8–9).
const provisorias = [
  { id: 'relatos', c: relatos },
  { id: 'mitos', c: mitos },
  { id: 'faq', c: faq },
  { id: 'quiz', c: quiz },
  { id: 'quem-somos', c: quemSomos },
]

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
      <div id="inicio">
        <AnnouncementBar />
      </div>
      <Nav />
      <div className="overflow-x-clip">
        <main id="conteudo" tabIndex={-1} className="outline-none">
          <Hero />
          <Numeros />
          <MorteEncefalica />
          <Diagnostico />
          <Doacao />
          <Rim />
          <Familia />
          {provisorias.map(({ id, c }, i) => (
            <Section key={id} id={id} eyebrow={c.eyebrow} titulo={c.titulo} tom={i % 2 ? 'cinza' : 'claro'}>
              <div className="h-[40vh] rounded-[16px] border border-dashed border-black/15" />
            </Section>
          ))}
        </main>
        <Footer />
      </div>
    </>
  )
}
