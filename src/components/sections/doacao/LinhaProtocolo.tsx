import { motion, useScroll, useSpring } from 'motion/react'
import { useRef, type RefObject } from 'react'
import { PROTOCOL_SECTION, PROTOCOL_STEPS } from '../../../content/mv/protocol'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { Reveal } from '../../ui/Reveal'

const TRILHO = 'absolute top-3 bottom-3 left-[calc(1.1rem-2px)] w-1 rounded-full sm:left-[calc(1.35rem-2px)]'

/** Linha coral que enche conforme a rolagem; com movimento reduzido, fica inteira. */
function LinhaPreenchida({ alvo }: { alvo: RefObject<HTMLElement | null> }) {
  const reduz = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: alvo, offset: ['start 70%', 'end 55%'] })
  const progresso = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <>
      <span aria-hidden="true" className={`${TRILHO} bg-[#DADADC]`} />
      {reduz ? (
        <span aria-hidden="true" data-testid="protocol-fill" className={`${TRILHO} bg-coral`} />
      ) : (
        <motion.span
          aria-hidden="true"
          data-testid="protocol-fill"
          className={`${TRILHO} origin-top bg-coral`}
          style={{ scaleY: progresso }}
        />
      )}
    </>
  )
}

/** Resolução CFM em 4 etapas, com linha preenchida pela rolagem. */
export function LinhaProtocolo() {
  const trilha = useRef<HTMLDivElement>(null)
  return (
    <div>
      <Reveal className="max-w-3xl">
        <p className="flex items-center gap-2 text-sm font-semibold tracking-[0.08em] text-coral-ink uppercase">
          <span aria-hidden="true" className="inline-block size-2 bg-coral" />
          {PROTOCOL_SECTION.eyebrow}
        </p>
        <h4 className="mt-3 text-2xl leading-tight font-medium tracking-[-0.03em] text-balance sm:text-3xl">
          {PROTOCOL_SECTION.title}
        </h4>
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">{PROTOCOL_SECTION.intro}</p>
      </Reveal>
      {/* A linha decorativa fica no invólucro, fora do <ol>: a lista só tem <li>. */}
      <div ref={trilha} className="relative mt-8">
        <LinhaPreenchida alvo={trilha} />
        <ol className="relative space-y-5">
          {PROTOCOL_STEPS.map((etapa, i) => (
            <Reveal
              as="li"
              key={etapa.title}
              delay={0.04}
              className="grid grid-cols-[2.2rem_1fr] gap-4 sm:grid-cols-[2.7rem_1fr] sm:gap-6"
            >
              <span
                aria-hidden="true"
                className="relative grid size-[2.2rem] place-items-center rounded-[10px] bg-coral-ink text-[1rem] font-semibold text-white shadow-[0_0_0_6px_var(--color-page)] sm:size-[2.7rem] sm:text-lg"
              >
                {i + 1}
              </span>
              <div data-testid="protocol-step" className="min-w-0 rounded-[16px] border border-black/10 bg-page p-5 sm:p-6">
                <p className="text-sm font-semibold tracking-[0.06em] text-coral-ink uppercase">Etapa {i + 1}</p>
                <h5 className="mt-1 text-xl font-medium tracking-[-0.02em]">{etapa.title}</h5>
                <p className="mt-2 leading-relaxed text-ink">{etapa.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  )
}
