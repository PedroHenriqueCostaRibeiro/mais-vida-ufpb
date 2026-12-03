import { ArrowRight, HeartHandshake, HeartPulse, ShieldCheck, type LucideIcon } from 'lucide-react'
import { quandoDoar } from '../../content/quandoDoar'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { MorteEncefalica } from './MorteEncefalica'

const ICONES_SITUACAO: Record<string, LucideIcon> = {
  'em-vida': HeartHandshake,
  'apos-morte-encefalica': HeartPulse,
  'apos-parada-cardiaca': HeartPulse,
}

export function QuandoDoar() {
  const q = quandoDoar
  return (
    <Section id="quando-doar" eyebrow={q.eyebrow} titulo={q.titulo} intro={q.intro} tom="cinza">
      <Reveal>
        <article aria-labelledby="garantia-titulo" className="rounded-[16px] bg-ink p-7 text-white sm:p-9">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
            <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-violet">
              <ShieldCheck className="size-6" />
            </span>
            <div>
              <h3 id="garantia-titulo" className="text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
                {q.garantia.titulo}
              </h3>
              <p className="mt-3 max-w-3xl text-[1.05rem] leading-relaxed text-white/85">{q.garantia.texto}</p>
              <a
                href={q.garantia.link.href}
                className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {q.garantia.link.rotulo}
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </article>
      </Reveal>

      <ul className="mt-3 grid gap-3 md:grid-cols-3">
        {q.situacoes.map((s, i) => {
          const Icone = ICONES_SITUACAO[s.id] ?? HeartHandshake
          return (
            <Reveal as="li" key={s.id} delay={i * 0.06} className="rounded-[16px] bg-page p-6 sm:p-7">
              <span aria-hidden="true" className="grid size-10 place-items-center rounded-[10px] bg-ink text-white">
                <Icone className="size-5" />
              </span>
              <h3 className="mt-4 text-xl font-medium tracking-[-0.02em]">{s.titulo}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.texto}</p>
            </Reveal>
          )
        })}
      </ul>

      <MorteEncefalica />
    </Section>
  )
}
