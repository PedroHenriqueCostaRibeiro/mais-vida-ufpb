import { ArrowDown, ArrowRight, Info } from 'lucide-react'
import { LIFE_IMPACT } from '../../../content/home'
import { DISCLAIMERS } from '../../../content/geral'
import { STORIES } from '../../../content/stories'
import type { Story } from '../../../content/types'
import { LinkFonte } from '../../ui/LinkFonte'
import { Reveal } from '../../ui/Reveal'
import { Section } from '../../ui/Section'

/** Relato com este id; falha cedo se o id de LIFE_IMPACT não existir em STORIES. */
function relato(id: string): Story {
  const s = STORIES.find((x) => x.id === id)
  if (!s) throw new Error(`Relato desconhecido: ${id}`)
  return s
}

const MOSTRADOS = LIFE_IMPACT.storyIds.map(relato)

/** "O que muda depois do transplante": antes e depois de três relatos reais, com a fonte. */
export function VidasTransformadas() {
  return (
    <Section
      id="vidas-transformadas"
      eyebrow={LIFE_IMPACT.eyebrow}
      titulo={LIFE_IMPACT.title}
      intro={LIFE_IMPACT.intro}
    >
      <ul className="grid gap-3 md:grid-cols-3">
        {MOSTRADOS.map((s, i) => (
          <Reveal
            as="li"
            key={s.id}
            delay={0.06 * i}
            className="flex min-w-0 flex-col rounded-card border border-black/10 bg-page p-6 sm:p-7"
          >
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-lavender-1 text-lg font-semibold text-violet-text"
              >
                {s.name.replace(/^(Dona|Seu)\s+/, '').charAt(0)}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg leading-tight font-medium">{s.name}</h3>
                <p className="text-sm text-muted">{s.ageLabel ? `${s.ageLabel} · ${s.city}` : s.city}</p>
              </div>
            </div>
            <dl className="mt-6 flex flex-1 flex-col gap-2">
              <div className="rounded-[12px] bg-panel p-4">
                <dt className="text-sm font-semibold tracking-wide text-ink uppercase">{LIFE_IMPACT.beforeLabel}</dt>
                <dd className="mt-1 leading-relaxed text-ink">{s.before}</dd>
              </div>
              <ArrowDown aria-hidden="true" className="mx-auto size-5 shrink-0 text-coral-ink" />
              <div className="rounded-[12px] bg-lavender-1 p-4">
                <dt className="text-sm font-semibold tracking-wide text-violet-text uppercase">
                  {LIFE_IMPACT.afterLabel}
                </dt>
                <dd className="mt-1 leading-relaxed text-ink">{s.after}</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm text-muted">
              Fonte: <LinkFonte fonte={s.fonte} />
            </p>
          </Reveal>
        ))}
      </ul>
      <Reveal className="mt-8 flex flex-col items-start gap-5">
        <p className="flex items-start gap-2 text-sm text-muted">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{DISCLAIMERS.storiesSource}</span>
        </p>
        <a
          href={LIFE_IMPACT.link.to}
          className="inline-flex min-h-11 items-center gap-2 font-medium text-ink underline decoration-black/25 underline-offset-4 hover:decoration-current"
        >
          {LIFE_IMPACT.link.label}
          <ArrowRight aria-hidden="true" className="size-4" />
        </a>
      </Reveal>
    </Section>
  )
}
