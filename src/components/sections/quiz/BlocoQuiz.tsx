import { blocos } from '../../../content/blocos'
import { Section } from '../../ui/Section'
import { Quiz } from './Quiz'

export function BlocoQuiz() {
  return (
    <Section id="quiz" {...blocos.quiz}>
      <Quiz />
    </Section>
  )
}
