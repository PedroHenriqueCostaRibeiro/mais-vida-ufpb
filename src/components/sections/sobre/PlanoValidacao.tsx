import { ClipboardCheck, ExternalLink } from 'lucide-react'
import {
  METHOD_INSTRUMENTS,
  VALIDATION_FORM,
  VALIDATION_INSTRUMENTS_INTRO,
  VALIDATION_KINDS,
  VALIDATION_SECTION,
} from '../../../content/mv/method'
import { SITE } from '../../../content/mv/site'
import { Reveal } from '../../ui/Reveal'
import { Subsecao } from '../../ui/Subsecao'

export function PlanoValidacao() {
  const url: string = SITE.validationFormUrl
  return (
    <Subsecao eyebrow={VALIDATION_SECTION.eyebrow} titulo={VALIDATION_SECTION.title} intro={VALIDATION_SECTION.intro}>
      <ul className="grid gap-3 md:grid-cols-2">
        {VALIDATION_KINDS.map((k, i) => (
          <Reveal key={k.title} as="li" delay={i * 0.08} className="min-w-0 rounded-[16px] bg-lavender-1 p-6">
            <h4 className="text-xl font-medium tracking-[-0.02em]">{k.title}</h4>
            <p className="mt-2 leading-relaxed text-pretty">{k.text}</p>
          </Reveal>
        ))}
      </ul>
      <Reveal className="mt-8 max-w-3xl">
        <p className="text-lg">{VALIDATION_INSTRUMENTS_INTRO}</p>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-muted marker:text-coral">
          {METHOD_INSTRUMENTS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>
      <Reveal className="mt-8">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-medium text-white"
          >
            <ClipboardCheck aria-hidden="true" className="size-5" />
            {VALIDATION_FORM.cta}
            <ExternalLink aria-hidden="true" className="size-4" />
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        ) : (
          <p className="inline-flex items-center gap-2 font-medium text-muted">
            <ClipboardCheck aria-hidden="true" className="size-5 shrink-0" />
            {VALIDATION_FORM.soon}
          </p>
        )}
      </Reveal>
    </Subsecao>
  )
}
