import { Users } from 'lucide-react'
import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { diagnostico } from '../../content/diagnostico'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

/** Linha vertical coral que se desenha conforme a rolagem (estática com movimento reduzido). */
function LinhaDoTempo() {
  const reduz = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] })
  const progresso = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute top-3 bottom-3 left-[calc(1.1rem-2px)] w-1 rounded-full bg-[#DADADC] sm:left-[calc(1.35rem-2px)]"
    >
      <motion.div
        className="absolute inset-0 origin-top rounded-full bg-coral"
        style={reduz ? undefined : { scaleY: progresso }}
      />
    </div>
  )
}

export function Diagnostico() {
  const d = diagnostico
  return (
    <Section id="diagnostico" eyebrow={d.eyebrow} titulo={d.titulo} intro={d.intro}>
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div className="relative">
          <LinhaDoTempo />
          <ol className="relative space-y-5">
            {d.etapas.map((e, i) => (
              <Reveal
                as="li"
                key={e.id}
                delay={0.04}
                className="grid grid-cols-[2.2rem_1fr] gap-4 sm:grid-cols-[2.7rem_1fr] sm:gap-6"
              >
                <span
                  aria-hidden="true"
                  className="relative grid size-[2.2rem] place-items-center rounded-[10px] bg-coral-ink text-[1rem] font-semibold text-white shadow-[0_0_0_6px_var(--color-page)] sm:size-[2.7rem] sm:text-lg"
                >
                  {i + 1}
                </span>
                <div className="rounded-[16px] border border-black/10 bg-page p-5 sm:p-6">
                  <p className="text-sm font-semibold tracking-[0.06em] text-coral-ink uppercase">
                    {d.rotuloEtapa} {i + 1}
                  </p>
                  <h3 className="mt-1 text-xl font-medium tracking-[-0.02em]">{e.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-ink">{e.resumo}</p>
                  <ul className="mt-3 space-y-2">
                    {e.detalhes.map((det) => (
                      <li key={det} className="flex gap-3 leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 bg-coral" />
                        <span>{det}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <aside
              aria-labelledby="familia-acompanha"
              className="rounded-[16px] bg-linear-to-b from-lavender-1 to-lavender-2 p-7 sm:p-8"
            >
              <span aria-hidden="true" className="grid size-12 place-items-center rounded-[12px] bg-violet-text text-white">
                <Users className="size-6" />
              </span>
              <h3 id="familia-acompanha" className="mt-5 text-2xl font-medium tracking-[-0.03em]">
                {d.destaqueFamilia.titulo}
              </h3>
              <p className="mt-3 text-[1.05rem] leading-relaxed text-ink">{d.destaqueFamilia.texto}</p>
            </aside>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
