import { blocos } from '../../../content/blocos'
import { Section } from '../../ui/Section'
import { OrgaosDoaveis } from './OrgaosDoaveis'
import { VivoFalecido } from './VivoFalecido'

export function BlocoTransplantes() {
  return (
    <Section id="transplantes" {...blocos.transplantes}>
      <div className="space-y-16 sm:space-y-20">
        <OrgaosDoaveis />
        {/* Tarefa 6: inserir <Constelacao /> aqui */}
        <VivoFalecido />
      </div>
    </Section>
  )
}
