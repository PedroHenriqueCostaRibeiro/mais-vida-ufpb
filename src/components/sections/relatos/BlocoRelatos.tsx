import { blocos } from '../../../content/blocos'
import { Section } from '../../ui/Section'
import { CartasGratidao } from './CartasGratidao'
import { GradeRelatos } from './GradeRelatos'

export function BlocoRelatos() {
  return (
    <Section id="relatos" {...blocos.relatos}>
      <div className="space-y-16 sm:space-y-20">
        <GradeRelatos />
        <CartasGratidao />
      </div>
    </Section>
  )
}
