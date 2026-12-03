import { Quote } from 'lucide-react'
import { blocos } from '../../../content/blocos'
import { ABOUT_TEXT } from '../../../content/mv/team'
import { sobreElio } from '../../../content/sobreElio'
import { Reveal } from '../../ui/Reveal'
import { Section } from '../../ui/Section'
import { Avaliacao } from './Avaliacao'
import { Equipe } from './Equipe'
import { Instituicoes } from './Instituicoes'
import { PlanoValidacao } from './PlanoValidacao'
import { Referencias } from './Referencias'

export function BlocoSobre() {
  return (
    <Section id="sobre" tom="cinza" {...blocos.sobre}>
      <div className="space-y-16 sm:space-y-20">
        <Reveal className="max-w-3xl">
          <p className="text-lg leading-relaxed text-pretty">{ABOUT_TEXT}</p>
        </Reveal>

        <Equipe />
        <PlanoValidacao />

        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <Reveal className="min-w-0">
            <Avaliacao />
          </Reveal>
          <Reveal delay={0.08} className="min-w-0 rounded-[16px] bg-page p-5 sm:p-9">
            <p className="inline-flex rounded-full bg-lavender-1 px-3 py-1 text-sm font-semibold text-violet-text">
              {sobreElio.depoimentosRotulo}
            </p>
            <p className="mt-2 text-[0.95rem] text-muted">{sobreElio.depoimentosAviso}</p>
            <ul className="mt-5 grid gap-3">
              {sobreElio.depoimentos.map((d) => (
                <li key={d.id} className="rounded-[14px] bg-panel p-5">
                  <Quote aria-hidden="true" className="size-5 text-coral-ink" />
                  <blockquote className="mt-2 leading-relaxed">{d.texto}</blockquote>
                  <p className="mt-3 text-[0.9rem] text-muted">{d.autor}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal>
          <p className="text-[0.95rem] text-muted">{sobreElio.contato.rotulo}</p>
          <p className="font-medium">{sobreElio.contato.texto}</p>
        </Reveal>

        <Referencias />

        <Reveal>
          <p className="max-w-3xl text-[0.9rem] text-muted">{sobreElio.creditosFotos}</p>
        </Reveal>

        <Instituicoes />
      </div>
    </Section>
  )
}
