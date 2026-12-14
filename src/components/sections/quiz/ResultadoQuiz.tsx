import { RotateCcw, Users } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { QUIZ, QUIZ_RESULT_MESSAGES } from '../../../content/quiz'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

type Props = { acertos: number; total: number; respostas: (number | null)[]; onRefazer: () => void }

/** Maior chave de QUIZ_RESULT_MESSAGES que não passa da nota. */
function mensagem(acertos: number): string {
  const chave = Object.keys(QUIZ_RESULT_MESSAGES)
    .map(Number)
    .filter((k) => k <= acertos)
    .sort((a, b) => b - a)[0]
  return QUIZ_RESULT_MESSAGES[chave ?? 0]
}

export function ResultadoQuiz({ acertos, total, respostas, onRefazer }: Props) {
  const reduz = usePrefersReducedMotion()
  const tituloRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    tituloRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (acertos < 5 || reduz) return
    let cancelado = false
    void import('canvas-confetti')
      .then(({ default: confetti }) => {
        if (!cancelado) {
          void confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.7 },
            colors: ['#f8533f', '#7a5cf0', '#fb7565'],
          })
        }
      })
      .catch(() => {})
    return () => {
      cancelado = true
    }
  }, [acertos, reduz])

  return (
    <div className="text-center">
      <h3 ref={tituloRef} tabIndex={-1} className="text-2xl font-medium tracking-[-0.02em] outline-none">
        Seu resultado
      </h3>
      <p className="mt-3 text-5xl font-medium tracking-[-0.03em] sm:text-6xl">
        <span>
          {acertos} de {total}
        </span>
      </p>
      <div aria-hidden="true" className="mx-auto mt-6 flex max-w-sm justify-center gap-1.5">
        {respostas.map((r, i) => (
          <span
            key={i}
            className={`h-3 flex-1 rounded-[3px] ${r === QUIZ[i].correctIndex ? 'bg-success' : 'bg-coral-ink/70'}`}
          />
        ))}
      </div>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink">{mensagem(acertos)}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onRefazer}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-black/20 px-6 font-medium text-ink hover:bg-black/[0.04]"
        >
          <RotateCcw aria-hidden="true" className="size-5" />
          Refazer quiz
        </button>
        <a
          href="#como-ser-doador"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-medium text-white"
        >
          <Users aria-hidden="true" className="size-5" />
          Avisar minha família
        </a>
      </div>
    </div>
  )
}
