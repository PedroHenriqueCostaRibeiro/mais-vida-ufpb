import { blocos } from '../../../content/blocos'
import { Section } from '../../ui/Section'
import { CartasGratidao } from './CartasGratidao'
import { GradeRelatos } from './GradeRelatos'
import { RelatosPublicados } from './RelatosPublicados'

export function BlocoRelatos() {
  return (
    <Section id="relatos" {...blocos.relatos}>
      <div className="space-y-16 sm:space-y-20">
        <RelatosPublicados />
        <GradeRelatos />
        <CartasGratidao />
      </div>
    </Section>
  )
}
