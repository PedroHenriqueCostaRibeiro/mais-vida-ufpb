import { ClipboardCheck, ExternalLink, GraduationCap, Quote } from 'lucide-react'
import { equipe } from '../../content/equipe'
import { quemSomos } from '../../content/quemSomos'
import { sobreElio } from '../../content/sobreElio'
import { referencias } from '../../content/referencias'
import { PixelHeart } from '../ui/PixelHeart'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { Avaliacao } from './sobre/Avaliacao'

export function QuemSomos() {
  const q = quemSomos
  return (
    <Section id="quem-somos" eyebrow={q.eyebrow} titulo={q.titulo} intro={q.intro} tom="cinza">
      <div className="grid gap-3 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="rounded-[16px] bg-page p-7 sm:p-9">
          <p className="text-lg leading-relaxed">{q.objetivo}</p>

          <h3 className="mt-8 text-sm font-semibold tracking-[0.08em] text-muted uppercase">{q.parceirosTitulo}</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {q.parceiros.map((p) => (
              <li key={p.id} className="flex items-start gap-3 rounded-[12px] border border-black/10 p-4">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-panel">
                  {p.id === 'ufpb' ? <GraduationCap className="size-5" /> : <PixelHeart className="h-4 w-5 text-coral" />}
                </span>
                <span>
                  <span className="block font-medium">{p.nome}</span>
                  <span className="block text-[0.95rem] text-muted">{p.papel}</span>
                </span>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-sm font-semibold tracking-[0.08em] text-muted uppercase">{q.equipeTitulo}</h3>
          <dl className="mt-3 space-y-4">
            <div>
              <dt className="text-[0.95rem] text-muted">{q.orientador.papel}</dt>
              <dd className="font-medium">{equipe.orientador ?? q.orientador.pendente}</dd>
            </div>
            <div>
              <dt className="text-[0.95rem] text-muted">{q.alunos.papel}</dt>
              <dd>
                <ul className="mt-1 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {equipe.alunos.map((a) => (
                    <li key={a.nome}>
                      <span className="block font-medium">{a.nome}</span>
                      <span className="block text-[0.95rem] text-muted">{a.papel}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="text-[0.95rem] text-muted">{sobreElio.contato.rotulo}</dt>
              <dd className="font-medium">{sobreElio.contato.texto}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.08}>
          <Avaliacao />
        </Reveal>
      </div>

      <Reveal className="mt-3">
        <div className="rounded-[16px] bg-page p-7 sm:p-9">
          <p className="inline-flex rounded-full bg-lavender-1 px-3 py-1 text-sm font-semibold text-violet-text">
            {sobreElio.depoimentosRotulo}
          </p>
          <p className="mt-2 text-[0.95rem] text-muted">{sobreElio.depoimentosAviso}</p>
          <ul className="mt-5 grid gap-3 md:grid-cols-3">
            {sobreElio.depoimentos.map((d) => (
              <li key={d.id} className="rounded-[14px] bg-panel p-5">
                <Quote aria-hidden="true" className="size-5 text-coral-ink" />
                <blockquote className="mt-2 leading-relaxed">{d.texto}</blockquote>
                <p className="mt-3 text-[0.9rem] text-muted">{d.autor}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal className="mt-3">
        <article aria-labelledby="validacao-titulo" className="rounded-[16px] border-2 border-violet-text/25 bg-page p-7 sm:p-9">
          <h3 id="validacao-titulo" className="flex items-center gap-3 text-2xl font-medium tracking-[-0.03em]">
            <span aria-hidden="true" className="grid size-10 place-items-center rounded-[10px] bg-violet-text text-white">
              <ClipboardCheck className="size-5" />
            </span>
            {q.validacao.titulo}
          </h3>
          <p className="mt-3 text-muted">{q.validacao.intro}</p>
          <ol className="mt-6 grid gap-3 md:grid-cols-3">
            {q.validacao.etapas.map((e, i) => (
              <li key={e.id} className="rounded-[14px] bg-lavender-1 p-5">
                <span className="text-sm font-semibold text-violet-text">{i + 1}</span>
                <p className="mt-1 text-lg font-medium">{e.titulo}</p>
                <p className="mt-2 leading-relaxed text-ink">{e.texto}</p>
              </li>
            ))}
          </ol>
        </article>
      </Reveal>

      <Reveal className="mt-3">
        <div className="rounded-[16px] bg-page p-7 sm:p-9">
          <h3 className="text-2xl font-medium tracking-[-0.03em]">{referencias.titulo}</h3>
          <ol className="mt-5 list-decimal space-y-3 pl-5 marker:text-muted">
            {referencias.itens.map((r) => (
              <li key={r.id} className="pl-1 leading-relaxed">
                {r.texto}{' '}
                {r.url && (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 font-medium break-all text-coral-ink underline underline-offset-4"
                  >
                    {r.url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]}
                    <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
                    <span className="sr-only">{referencias.abreNovaJanela}</span>
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  )
}
