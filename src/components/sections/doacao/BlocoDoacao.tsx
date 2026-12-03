import { HeartPulse, Users } from 'lucide-react'
import { blocos } from '../../../content/blocos'
import { diagnostico } from '../../../content/diagnostico'
import { morteEncefalica } from '../../../content/morteEncefalica'
import { ROUTES } from '../../../content/mv/navigation'
import { Reveal } from '../../ui/Reveal'
import { Section } from '../../ui/Section'
import { Subsecao } from '../../ui/Subsecao'
import { ComoSerDoador } from './ComoSerDoador'
import { Conceito } from './Conceito'
import { Garantias } from './Garantias'
import { LinhaProtocolo } from './LinhaProtocolo'
import { PreRequisitos } from './PreRequisitos'

const TITULO_QUANDO_DOAR = ROUTES.find((r) => r.path === '/quando-doar')?.title ?? 'Quando um órgão pode ser doado?'

/** Processo de doação. "Como ser doador" vem logo depois da subseção. */
export function BlocoDoacao() {
  const { coracao } = morteEncefalica
  const { destaqueFamilia } = diagnostico
  return (
    <Section id="processo-doacao" {...blocos['processo-doacao']}>
      <Subsecao id="quando-doar" titulo={TITULO_QUANDO_DOAR}>
        <div className="space-y-16 sm:space-y-20">
          <Garantias />
          <Conceito />

          <Reveal>
            <aside
              aria-labelledby="coracao-titulo"
              className="grid gap-6 rounded-[16px] bg-ink p-7 text-white sm:grid-cols-[auto_1fr] sm:items-center sm:p-10"
            >
              <span aria-hidden="true" className="grid size-16 place-items-center rounded-[14px] bg-coral">
                <HeartPulse className="size-9 text-ink" />
              </span>
              <div className="min-w-0">
                <h4 id="coracao-titulo" className="text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
                  {coracao.titulo}
                </h4>
                <p className="mt-3 max-w-3xl text-[1.05rem] leading-relaxed text-white/85">{coracao.texto}</p>
              </div>
            </aside>
          </Reveal>

          <PreRequisitos />
          <LinhaProtocolo />

          <Reveal>
            <aside
              aria-labelledby="familia-acompanha"
              className="rounded-[16px] bg-linear-to-b from-lavender-1 to-lavender-2 p-7 sm:p-8"
            >
              <span aria-hidden="true" className="grid size-12 place-items-center rounded-[12px] bg-violet-text text-white">
                <Users className="size-6" />
              </span>
              <h4 id="familia-acompanha" className="mt-5 text-2xl font-medium tracking-[-0.03em]">
                {destaqueFamilia.titulo}
              </h4>
              <p className="mt-3 max-w-3xl text-[1.05rem] leading-relaxed text-ink">{destaqueFamilia.texto}</p>
            </aside>
          </Reveal>
        </div>
      </Subsecao>

      <div className="mt-20 sm:mt-24">
        <ComoSerDoador />
      </div>
    </Section>
  )
}
