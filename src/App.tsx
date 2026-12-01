import { AnnouncementBar } from './components/layout/AnnouncementBar'
import { Footer } from './components/layout/Footer'
import { Nav } from './components/layout/Nav'
import { ProgressBar } from './components/layout/ProgressBar'
import { Section } from './components/ui/Section'
import { diagnostico } from './content/diagnostico'
import { doacao } from './content/doacao'
import { familia } from './content/familia'
import { faq } from './content/faq'
import { mitos } from './content/mitos'
import { morteEncefalica } from './content/morteEncefalica'
import { numeros } from './content/numeros'
import { quemSomos } from './content/quemSomos'
import { quiz } from './content/quiz'
import { relatos } from './content/relatos'
import { rim } from './content/rim'
import { site } from './content/site'
import { useLenis } from './hooks/useLenis'

// Seções provisórias (substituídas nas Tasks 6–9).
const provisorias = [
  { id: 'numeros', c: numeros },
  { id: 'morte-encefalica', c: morteEncefalica },
  { id: 'diagnostico', c: diagnostico },
  { id: 'doacao', c: doacao },
  { id: 'rim', c: rim },
  { id: 'familia', c: familia },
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
          <section className="mx-auto max-w-[1200px] px-4 py-24 text-center">
            <h1 className="text-5xl font-medium tracking-[-0.045em]">
              {site.hero.titulo[0]}
              <br />
              {site.hero.titulo[1]}
            </h1>
          </section>
          {provisorias.map(({ id, c }, i) => (
            <Section key={id} id={id} eyebrow={c.eyebrow} titulo={c.titulo} tom={i % 2 ? 'cinza' : 'claro'}>
              <div className="h-[60vh] rounded-[16px] border border-dashed border-black/15" />
            </Section>
          ))}
        </main>
        <Footer />
      </div>
    </>
  )
}
