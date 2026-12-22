import { Quote } from 'lucide-react'
import { GRATITUDE_LETTERS, LETTERS_SECTION, STORIES_COPY } from '../../../content/stories'
import { LinkFonte } from '../../ui/LinkFonte'
import { Reveal } from '../../ui/Reveal'
import { Subsecao } from '../../ui/Subsecao'

export function CartasGratidao() {
  return (
    <Subsecao id="cartas" titulo={LETTERS_SECTION.title} intro={LETTERS_SECTION.intro}>
      <div className="grid gap-3 md:grid-cols-2">
        {GRATITUDE_LETTERS.map((carta) => (
          <Reveal key={carta.id}>
            <figure className="h-full min-w-0 rounded-[16px] bg-lavender-1 p-7">
              <Quote aria-hidden="true" className="size-8 text-violet-text" />
              <blockquote className="mt-3 text-lg leading-relaxed text-ink">“{carta.trecho}”</blockquote>
              <figcaption className="mt-5 text-[0.95rem] text-muted">
                <span className="block font-semibold text-ink">{carta.autor}</span>
                <span className="block">{carta.contexto}</span>
                <LinkFonte fonte={carta.fonte} className="mt-2" />
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-base text-muted">{STORIES_COPY.lettersReality}</p>
    </Subsecao>
  )
}
