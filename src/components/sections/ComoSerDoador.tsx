import { ExternalLink, HandHeart, Heart, Landmark, ListOrdered, Lock, ShieldCheck, Users, type LucideIcon } from 'lucide-react'
import { comoSerDoador } from '../../content/comoSerDoador'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { TermoConsentimento } from './TermoConsentimento'

const ICONES_BLOCO: Record<string, LucideIcon> = {
  'snt-sus': Landmark,
  'quem-autoriza': Users,
  'fila-unica': ListOrdered,
  sigilo: Lock,
  'cuidado-corpo': HandHeart,
  'sem-custo': Heart,
}

export function ComoSerDoador() {
  const c = comoSerDoador
  return (
    <Section id="como-ser-doador" eyebrow={c.eyebrow} titulo={c.titulo} intro={c.intro} tom="cinza">
      <h3 className="text-sm font-semibold tracking-[0.08em] text-muted uppercase">{c.comoFuncionaTitulo}</h3>
      <ul className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {c.blocos.map((b, i) => {
          const Icone = ICONES_BLOCO[b.id] ?? Heart
          return (
            <Reveal as="li" key={b.id} delay={(i % 3) * 0.06} className="rounded-[16px] bg-page p-6 sm:p-7">
              <span aria-hidden="true" className="grid size-10 place-items-center rounded-[10px] bg-ink text-white">
                <Icone className="size-5" />
              </span>
              <h4 className="mt-4 text-xl font-medium tracking-[-0.02em]">{b.titulo}</h4>
              <p className="mt-2 leading-relaxed text-muted">{b.texto}</p>
            </Reveal>
          )
        })}
      </ul>

      <div className="mt-12 grid gap-3 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <h3 id="passos-titulo" className="text-sm font-semibold tracking-[0.08em] text-muted uppercase">
            {c.passosTitulo}
          </h3>
          <ol aria-labelledby="passos-titulo" className="mt-3 grid gap-3 md:grid-cols-3 lg:grid-cols-1">
            {c.passos.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 0.06} className="flex flex-col rounded-[16px] bg-page p-6 sm:p-7">
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-full bg-coral/15 font-semibold text-coral-ink"
                >
                  {i + 1}
                </span>
                <h4 className="mt-4 text-xl font-medium tracking-[-0.02em]">{p.titulo}</h4>
                <p className="mt-2 leading-relaxed text-muted">{p.texto}</p>
                {'link' in p && p.link ? (
                  <a
                    href={p.link.href}
                    className="mt-4 inline-flex min-h-11 items-center self-start font-medium text-violet-text underline underline-offset-4"
                  >
                    {p.link.rotulo}
                  </a>
                ) : null}
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal>
          <article aria-labelledby="aedo-titulo" className="flex h-full flex-col rounded-[16px] bg-ink p-7 text-white sm:p-9">
            <span aria-hidden="true" className="grid size-11 place-items-center rounded-[12px] bg-violet">
              <ShieldCheck className="size-6" />
            </span>
            <h3 id="aedo-titulo" className="mt-5 text-2xl font-medium tracking-[-0.03em]">
              {c.aedo.titulo}
            </h3>
            <p className="mt-1 text-white/75">{c.aedo.subtitulo}</p>
            <ul className="mt-5 space-y-2.5">
              {c.aedo.itens.map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed text-white/90">
                  <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 bg-coral" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
              <a
                href={c.aedo.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-page px-5 font-medium text-ink transition-colors hover:bg-white/90"
              >
                {c.aedo.link.rotulo}
                <ExternalLink aria-hidden="true" className="size-4" />
                <span className="sr-only"> {c.aedo.linkAviso}</span>
              </a>
              <span className="text-[0.8rem] text-white/70">{c.aedo.norma}</span>
            </div>
          </article>
        </Reveal>
      </div>

      <Reveal className="mt-3">
        <TermoConsentimento />
      </Reveal>
    </Section>
  )
}
