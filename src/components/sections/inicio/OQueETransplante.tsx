import { ArrowRight, HandHeart, HeartPulse, Landmark, type LucideIcon } from 'lucide-react'
import { TRANSPLANT_INTRO } from '../../../content/home'
import { Reveal } from '../../ui/Reveal'
import { Section } from '../../ui/Section'

const ICONES: Record<(typeof TRANSPLANT_INTRO.cards)[number]['id'], LucideIcon> = {
  'quem-precisa': HeartPulse,
  'de-onde-vem': HandHeart,
  'quem-paga': Landmark,
}

/** "O que é um transplante?": a explicação geral que abre a página, em 3 cartões. */
export function OQueETransplante() {
  return (
    <Section
      id="o-que-e"
      eyebrow={TRANSPLANT_INTRO.eyebrow}
      titulo={TRANSPLANT_INTRO.title}
      intro={TRANSPLANT_INTRO.intro}
      tom="cinza"
    >
      <ul className="grid gap-3 md:grid-cols-3">
        {TRANSPLANT_INTRO.cards.map((c, i) => {
          const Icone = ICONES[c.id]
          return (
            <Reveal as="li" key={c.id} delay={0.06 * i} className="min-w-0 rounded-card bg-page p-7 sm:p-8">
              <span
                aria-hidden="true"
                className="grid size-12 place-items-center rounded-full bg-lavender-1 text-violet-text"
              >
                <Icone className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-medium tracking-[-0.02em] text-balance">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-pretty text-muted">{c.text}</p>
            </Reveal>
          )
        })}
      </ul>
      <Reveal className="mt-8">
        <a
          href={TRANSPLANT_INTRO.link.to}
          className="inline-flex min-h-11 items-center gap-2 font-medium text-ink underline decoration-black/25 underline-offset-4 hover:decoration-current"
        >
          {TRANSPLANT_INTRO.link.label}
          <ArrowRight aria-hidden="true" className="size-4" />
        </a>
      </Reveal>
    </Section>
  )
}
