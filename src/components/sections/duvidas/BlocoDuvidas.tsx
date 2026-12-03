import { blocos } from '../../../content/blocos'
import { Section } from '../../ui/Section'
import { BuscaFaq } from './BuscaFaq'
import { MitoVerdade } from './MitoVerdade'

export function BlocoDuvidas() {
  return (
    <Section id="duvidas" tom="cinza" {...blocos.duvidas}>
      <div className="space-y-16 sm:space-y-20">
        <MitoVerdade />
        <BuscaFaq />
      </div>
    </Section>
  )
}
