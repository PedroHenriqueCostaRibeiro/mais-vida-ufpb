import { Quote } from 'lucide-react'
import { GRATITUDE_LETTERS, LETTERS_SECTION, STORIES_COPY } from '../../../content/mv/stories'
import { Reveal } from '../../ui/Reveal'
import { Subsecao } from '../../ui/Subsecao'
import { RotuloIlustrativo } from './RotuloIlustrativo'

export function CartasGratidao() {
  return (
    <Subsecao id="cartas" titulo={LETTERS_SECTION.title} intro={LETTERS_SECTION.intro}>
      <RotuloIlustrativo />
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {GRATITUDE_LETTERS.map((carta) => (
          <Reveal key={carta.id}>
            <figure className="h-full min-w-0 rounded-[16px] bg-lavender-1 p-7">
              <Quote aria-hidden="true" className="size-8 text-violet-text" />
              <blockquote className="mt-3 text-lg leading-relaxed text-ink">{carta.text}</blockquote>
              <figcaption className="mt-5 text-[0.95rem] text-muted">
                <span className="block font-semibold text-ink">{carta.author}</span>
                {carta.note}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-base text-muted">{STORIES_COPY.lettersReality}</p>
    </Subsecao>
  )
}
