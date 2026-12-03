import { blocos } from '../../../content/blocos'
import { Section } from '../../ui/Section'
import { Compatibilidade } from './Compatibilidade'
import { DialiseTransplante } from './DialiseTransplante'
import { DoencaRenal } from './DoencaRenal'
import { OrigemRins } from './OrigemRins'
import { TiposDialise } from './TiposDialise'

export function BlocoRim() {
  return (
    <Section id="rim" {...blocos.rim} tom="cinza">
      <div className="space-y-16 sm:space-y-20">
        <DoencaRenal />
        <TiposDialise />
        <Compatibilidade />
        <DialiseTransplante />
        <OrigemRins />
      </div>
    </Section>
  )
}
