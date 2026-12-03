import { ExternalLink } from 'lucide-react'
import { REFERENCES, REFERENCES_SECTION } from '../../../content/mv/references'
import { Reveal } from '../../ui/Reveal'
import { Subsecao } from '../../ui/Subsecao'

/** Âncora #referencias usada pelo rodapé. */
export function Referencias() {
  return (
    <Subsecao id="referencias" eyebrow={REFERENCES_SECTION.eyebrow} titulo={REFERENCES_SECTION.title}>
      <Reveal className="max-w-3xl rounded-[16px] bg-page p-7 sm:p-9">
        <ol className="list-decimal space-y-4 pl-5 marker:font-semibold marker:text-muted">
          {REFERENCES.map((r) => (
            <li key={r.id} className="pl-1 leading-relaxed [overflow-wrap:anywhere]">
              {r.citation}
              {r.url && (
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-1 font-medium text-coral-ink underline underline-offset-4"
                >
                  {r.url}
                  <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              )}
            </li>
          ))}
        </ol>
      </Reveal>
    </Subsecao>
  )
}
