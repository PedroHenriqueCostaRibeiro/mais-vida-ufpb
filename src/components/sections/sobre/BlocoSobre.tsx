import { blocos } from '../../../content/blocos'
import { ABOUT_TEXT } from '../../../content/team'
import { sobreElio } from '../../../content/sobreElio'
import { Reveal } from '../../ui/Reveal'
import { Section } from '../../ui/Section'
import { Equipe } from './Equipe'
import { Instituicoes } from './Instituicoes'
// Plano de validação fora da página por enquanto (22/12/2026); para voltar, descomente aqui e no JSX abaixo
// import { PlanoValidacao } from './PlanoValidacao'
import { Referencias } from './Referencias'

export function BlocoSobre() {
  return (
    <Section id="sobre" tom="cinza" {...blocos.sobre}>
      <div className="space-y-16 sm:space-y-20">
        <Reveal className="max-w-3xl">
          <p className="text-lg leading-relaxed text-pretty">{ABOUT_TEXT}</p>
        </Reveal>

        <Equipe />
        {/* <PlanoValidacao /> */}

        <Referencias />

        <Reveal>
          <p className="max-w-3xl text-[0.9rem] text-muted">{sobreElio.creditosFotos}</p>
        </Reveal>

        <Instituicoes />
      </div>
    </Section>
  )
}
