import { ArrowRight, Check, RotateCcw, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { quiz } from '../../content/quiz'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { contarAcertos, faixaResultado } from '../../lib/quiz'
import { EASE } from '../ui/entrada'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const LETRAS = ['A', 'B', 'C']

export function Quiz() {
  const reduz = usePrefersReducedMotion()
  const perguntas = quiz.perguntas
  const total = perguntas.length
  const [atual, setAtual] = useState(0)
  const [respostas, setRespostas] = useState<(number | null)[]>(() => perguntas.map(() => null))
  const [fim, setFim] = useState(false)
  const proximaRef = useRef<HTMLButtonElement>(null)
  // Com AnimatePresence mode="wait", o novo título só monta depois da saída do antigo.
  // O foco é pedido em avancar/refazer e aplicado quando o novo título monta.
  const focoPendente = useRef(false)
  const tituloRef = (el: HTMLHeadingElement | null) => {
    if (el && focoPendente.current) {
      focoPendente.current = false
      el.focus({ preventScroll: true })
    }
  }

  const pergunta = perguntas[atual]
  const resposta = respostas[atual]
  const respondida = resposta !== null
  const acertos = contarAcertos(perguntas, respostas)
  const faixa = faixaResultado(acertos, total)

  useEffect(() => {
    if (respondida) proximaRef.current?.focus({ preventScroll: true })
  }, [respondida])

  const responder = (i: number) => {
    if (respondida) return
    setRespostas((r) => r.map((v, j) => (j === atual ? i : v)))
  }

  const avancar = () => {
    focoPendente.current = true
    if (atual < total - 1) setAtual((a) => a + 1)
    else setFim(true)
  }

  const refazer = () => {
    focoPendente.current = true
    setRespostas(perguntas.map(() => null))
    setAtual(0)
    setFim(false)
  }

  const progresso = fim ? 1 : (atual + (respondida ? 1 : 0)) / total

  return (
    <Section id="quiz" eyebrow={quiz.eyebrow} titulo={quiz.titulo} intro={quiz.intro}>
      <Reveal>
        <div className="mx-auto max-w-3xl overflow-hidden rounded-[16px] border border-black/10 bg-page shadow-[0_30px_60px_-40px_rgba(0,0,0,0.45)]">
          <div aria-hidden="true" className="h-1.5 bg-panel">
            <motion.div
              className="h-full origin-left bg-coral"
              initial={false}
              animate={{ scaleX: progresso }}
              transition={{ duration: reduz ? 0 : 0.5, ease: EASE }}
            />
          </div>

          <div className="p-6 sm:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {!fim ? (
                <motion.div
                  key={`p-${atual}`}
                  initial={reduz ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduz ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, x: -24 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <p className="text-sm font-semibold tracking-[0.06em] text-coral-ink uppercase">
                    {quiz.progresso.replace('{atual}', String(atual + 1)).replace('{total}', String(total))}
                  </p>
                  <h3
                    ref={tituloRef}
                    tabIndex={-1}
                    className="mt-2 text-2xl leading-snug font-medium tracking-[-0.02em] outline-none sm:text-3xl"
                  >
                    {pergunta.enunciado}
                  </h3>

                  <ul className="mt-6 space-y-3">
                    {pergunta.opcoes.map((o, i) => {
                      const correta = i === pergunta.correta
                      const escolhida = i === resposta
                      const estilo = !respondida
                        ? 'border-black/15 hover:border-ink hover:bg-black/[0.02]'
                        : correta
                          ? 'border-[#0B6E4F] bg-[#E3F6EC]'
                          : escolhida
                            ? 'border-coral-ink bg-[#FDECEA]'
                            : 'border-black/10 opacity-60'
                      return (
                        <li key={o}>
                          <button
                            type="button"
                            disabled={respondida}
                            onClick={() => responder(i)}
                            className={`flex min-h-14 w-full items-center gap-4 rounded-[14px] border-2 px-4 py-3 text-left text-[1.05rem] text-ink transition-colors disabled:cursor-default ${estilo}`}
                          >
                            <span
                              aria-hidden="true"
                              className={`grid size-8 shrink-0 place-items-center rounded-[8px] text-sm font-semibold ${
                                respondida && correta
                                  ? 'bg-[#0B6E4F] text-white'
                                  : respondida && escolhida
                                    ? 'bg-coral-ink text-white'
                                    : 'bg-panel text-ink'
                              }`}
                            >
                              {respondida && correta ? (
                                <Check className="size-4" />
                              ) : respondida && escolhida ? (
                                <X className="size-4" />
                              ) : (
                                LETRAS[i]
                              )}
                            </span>
                            <span>{o}</span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>

                  <div aria-live="polite">
                    {respondida && (
                      <div className="mt-6 rounded-[14px] bg-[#F5F5F5] p-5">
                        <p className={`font-semibold ${resposta === pergunta.correta ? 'text-[#0B6E4F]' : 'text-coral-ink'}`}>
                          {resposta === pergunta.correta ? quiz.acertou : quiz.errou}
                        </p>
                        <p className="mt-1 leading-relaxed text-ink">{pergunta.explicacao}</p>
                      </div>
                    )}
                  </div>

                  {respondida && (
                    <div className="mt-6 flex justify-end">
                      <button
                        ref={proximaRef}
                        type="button"
                        onClick={avancar}
                        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-medium text-white transition-transform hover:-translate-y-px"
                      >
                        {atual < total - 1 ? quiz.proxima : quiz.verResultado}
                        <ArrowRight aria-hidden="true" className="size-5" />
                      </button>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="resultado"
                  initial={reduz ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduz ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="text-center"
                >
                  <p className="text-sm font-semibold tracking-[0.06em] text-coral-ink uppercase">
                    {quiz.placar.replace('{acertos}', String(acertos)).replace('{total}', String(total))}
                  </p>
                  <h3 ref={tituloRef} tabIndex={-1} className="mt-3 text-4xl font-medium tracking-[-0.03em] outline-none sm:text-5xl">
                    {faixa.titulo}
                  </h3>
                  <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">{faixa.texto}</p>
                  <div aria-hidden="true" className="mx-auto mt-6 flex max-w-sm justify-center gap-1.5">
                    {respostas.map((r, i) => (
                      <span
                        key={i}
                        className={`h-3 flex-1 rounded-[3px] ${r === perguntas[i].correta ? 'bg-[#0B6E4F]' : 'bg-coral-ink/70'}`}
                      />
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={refazer}
                      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-black/20 px-6 font-medium text-ink hover:bg-black/[0.04]"
                    >
                      <RotateCcw aria-hidden="true" className="size-5" />
                      {quiz.refazer}
                    </button>
                    <a
                      href={quiz.ctaFamilia.href}
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-medium text-white"
                    >
                      {quiz.ctaFamilia.rotulo}
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
