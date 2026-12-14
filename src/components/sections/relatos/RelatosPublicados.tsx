import { ExternalLink, Quote } from 'lucide-react'
import { RELATOS_PUBLICADOS, RELATOS_PUBLICADOS_SECAO } from '../../../content/relatosPublicados'
import { Reveal } from '../../ui/Reveal'
import { Subsecao } from '../../ui/Subsecao'

/** Trechos reais publicados na imprensa e em canais oficiais, com link para a fonte. */
export function RelatosPublicados() {
  const s = RELATOS_PUBLICADOS_SECAO
  return (
    <Subsecao id="relatos-publicados" eyebrow={s.eyebrow} titulo={s.titulo} intro={s.intro}>
      <ul className="grid gap-3 md:grid-cols-3">
        {RELATOS_PUBLICADOS.map((r, i) => (
          <Reveal as="li" key={r.id} delay={0.06 * i} className="min-w-0">
            <figure className="flex h-full flex-col rounded-[16px] border border-black/10 bg-page p-7">
              <Quote aria-hidden="true" className="size-8 text-coral-ink" />
              <blockquote className="mt-3 text-lg leading-relaxed text-ink">“{r.trecho}”</blockquote>
              <figcaption className="mt-auto pt-5 text-[0.95rem] text-muted">
                <span className="block font-semibold text-ink">{r.autor}</span>
                <span className="block">{r.contexto}</span>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-11 items-center gap-1 font-medium text-coral-ink underline underline-offset-4"
                >
                  {r.veiculo}, {r.data}
                  <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Subsecao>
  )
}
