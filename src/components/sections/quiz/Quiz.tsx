import { ArrowRight, Check, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useId, useReducer, useRef } from 'react'
import { QUIZ } from '../../../content/mv/quiz'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { initQuiz, quizReducer, quizScore } from '../../../lib/mv/quiz'
import { EASE } from '../../ui/entrada'
import { Reveal } from '../../ui/Reveal'
import { ResultadoQuiz } from './ResultadoQuiz'

type Foco = 'nenhum' | 'proxima' | 'titulo'
const LETRAS = ['A', 'B', 'C']

export function Quiz() {
  const reduz = usePrefersReducedMotion()
  const [estado, dispatch] = useReducer(quizReducer, QUIZ.length, initQuiz)
  const tituloRef = useRef<HTMLHeadingElement>(null)
  const proximaRef = useRef<HTMLButtonElement>(null)
  const foco = useRef<Foco>('nenhum')
  const feedbackId = useId()

  const pergunta = QUIZ[estado.index]
  const escolhida = estado.answers[estado.index]
  const respondida = escolhida !== null
  const acertos = quizScore(estado, QUIZ)
  const ultima = estado.index === estado.total - 1
  const respondidas = estado.answers.filter((a) => a !== null).length

  // Ao responder, as opções ficam desabilitadas: o foco vai ao botão de avançar.
  // Depois de "Próxima pergunta" ou "Refazer quiz", vai ao título da pergunta.
  useEffect(() => {
    if (foco.current === 'proxima') proximaRef.current?.focus({ preventScroll: true })
    else if (foco.current === 'titulo') tituloRef.current?.focus({ preventScroll: true })
    foco.current = 'nenhum'
  }, [estado])

  const responder = (opcao: number) => {
    if (respondida) return
    foco.current = 'proxima'
    dispatch({ type: 'answer', option: opcao })
  }
  const avancar = () => {
    foco.current = ultima ? 'nenhum' : 'titulo'
    dispatch({ type: 'next' })
  }
  const refazer = () => {
    foco.current = 'titulo'
    dispatch({ type: 'restart' })
  }

  const acertou = escolhida === pergunta.correctIndex

  return (
    <Reveal>
      <div className="mx-auto max-w-3xl overflow-hidden rounded-[16px] border border-black/10 bg-page shadow-[0_30px_60px_-40px_rgba(0,0,0,0.45)]">
        <div
          role="progressbar"
          aria-label="Progresso do quiz"
          aria-valuemin={0}
          aria-valuemax={estado.total}
          aria-valuenow={estado.finished ? estado.total : respondidas}
          aria-valuetext={`${estado.finished ? estado.total : respondidas} de ${estado.total} perguntas respondidas`}
          className="h-1.5 bg-panel"
        >
          <motion.div
            className="h-full bg-coral"
            initial={false}
            animate={{ width: `${((estado.finished ? estado.total : respondidas) / estado.total) * 100}%` }}
            transition={{ duration: reduz ? 0 : 0.5, ease: EASE }}
          />
        </div>

        <div className="p-6 sm:p-10">
          {estado.finished ? (
            <ResultadoQuiz acertos={acertos} total={estado.total} respostas={estado.answers} onRefazer={refazer} />
          ) : (
            <motion.div
              key={estado.index}
              initial={reduz ? false : { opacity: 0, x: 24 }}
              animate={reduz ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: reduz ? 0 : 0.3, ease: EASE }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-semibold tracking-[0.06em] text-coral-ink uppercase">
                <p>
                  Pergunta {estado.index + 1} de {estado.total}
                </p>
                <p>Acertos: {acertos}</p>
              </div>
              <h3
                ref={tituloRef}
                tabIndex={-1}
                className="mt-2 text-2xl leading-snug font-medium tracking-[-0.02em] text-balance outline-none sm:text-3xl"
              >
                {pergunta.prompt}
              </h3>

              <ul className="mt-6 space-y-3">
                {pergunta.options.map((opcao, i) => {
                  const correta = i === pergunta.correctIndex
                  const minha = i === escolhida
                  const estilo = !respondida
                    ? 'border-black/15 hover:border-ink hover:bg-black/[0.02]'
                    : correta
                      ? 'border-[#0B6E4F] bg-[#E3F6EC]'
                      : minha
                        ? 'border-coral-ink bg-[#FDECEA]'
                        : 'border-black/10 opacity-60'
                  return (
                    <li key={opcao}>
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
                              : respondida && minha
                                ? 'bg-coral-ink text-white'
                                : 'bg-panel text-ink'
                          }`}
                        >
                          {respondida && correta ? (
                            <Check className="size-4" />
                          ) : respondida && minha ? (
                            <X className="size-4" />
                          ) : (
                            LETRAS[i]
                          )}
                        </span>
                        <span className="min-w-0">{opcao}</span>
                        {respondida && correta && <span className="sr-only">(correta)</span>}
                        {respondida && minha && !correta && <span className="sr-only">(sua resposta)</span>}
                      </button>
                    </li>
                  )
                })}
              </ul>

              {/* Sem região viva: o foco vai ao botão de avançar, que lê este feedback como descrição. */}
              {respondida && (
                <>
                  <div id={feedbackId} className="mt-6 rounded-[14px] bg-[#F5F5F5] p-5">
                    <p className={`font-semibold ${acertou ? 'text-[#0B6E4F]' : 'text-coral-ink'}`}>
                      {acertou ? 'Resposta correta!' : 'Resposta incorreta'}
                    </p>
                    {!acertou && (
                      <p className="mt-1 font-medium">A resposta certa é: {pergunta.options[pergunta.correctIndex]}</p>
                    )}
                    <p className="mt-1 leading-relaxed text-ink">{pergunta.explanation}</p>
                  </div>
                  <div className="mt-6 flex justify-end">
                    <button
                      ref={proximaRef}
                      type="button"
                      onClick={avancar}
                      aria-describedby={feedbackId}
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-medium text-white transition-transform hover:-translate-y-px"
                    >
                      {ultima ? 'Ver resultado' : 'Próxima pergunta'}
                      <ArrowRight aria-hidden="true" className="size-5" />
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </Reveal>
  )
}
