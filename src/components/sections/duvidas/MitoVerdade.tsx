import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { MYTHS, MYTHS_COPY, MYTHS_SECTION } from '../../../content/myths'
import type { Myth } from '../../../content/types'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { EASE } from '../../ui/entrada'
import { Subsecao } from '../../ui/Subsecao'

type Resposta = Myth['kind'] | 'revelado'

const BOTAO =
  'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-black/15 bg-page px-5 font-medium text-ink transition-colors hover:border-black/40'

function Selo({ tipo }: { tipo: Myth['kind'] }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold tracking-[0.06em] uppercase ${
        tipo === 'mito' ? 'bg-coral-ink text-white' : 'bg-page text-violet-text'
      }`}
    >
      {tipo === 'mito' ? MYTHS_COPY.mito : MYTHS_COPY.verdade}
    </span>
  )
}

type CartaoProps = { item: Myth; resposta: Resposta | undefined; onResponder: (r: Myth['kind']) => void }

function Cartao({ item, resposta, onResponder }: CartaoProps) {
  const reduz = usePrefersReducedMotion()
  const virado = resposta !== undefined
  const versoRef = useRef<HTMLDivElement>(null)
  const anterior = useRef(resposta)
  useEffect(() => {
    // Quem respondeu não perde o foco: ele vai ao verso, que acabou de ficar disponível.
    if (anterior.current === undefined && resposta !== undefined && resposta !== 'revelado') versoRef.current?.focus()
    anterior.current = resposta
  }, [resposta])

  const claro = item.kind === 'mito'
  const frente = (
    <div
      aria-hidden={virado || undefined}
      inert={virado}
      hidden={reduz && virado}
      className="face flex flex-col rounded-[16px] border border-black/10 bg-page p-6 shadow-[0_14px_30px_-24px_rgba(0,0,0,0.45)]"
    >
      <span className="text-sm font-semibold tracking-[0.06em] text-muted uppercase">{MYTHS_COPY.statementLabel}</span>
      <p className="mt-3 text-xl leading-snug font-medium tracking-[-0.02em] text-ink">{item.statement}</p>
      <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
        <button type="button" onClick={() => onResponder('mito')} className={BOTAO}>
          {MYTHS_COPY.mito}
        </button>
        <button type="button" onClick={() => onResponder('verdade')} className={BOTAO}>
          {MYTHS_COPY.verdade}
        </button>
      </div>
    </div>
  )

  const verso = (
    <div
      ref={versoRef}
      tabIndex={-1}
      aria-hidden={!virado || undefined}
      inert={!virado}
      hidden={reduz && !virado}
      className={`face flex flex-col rounded-[16px] p-6 outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-violet-text ${
        claro ? 'bg-ink text-white' : 'bg-linear-to-br from-lavender-1 to-lavender-2 text-ink'
      } ${reduz ? '' : 'face-verso'}`}
    >
      <span className="flex flex-wrap items-center gap-2">
        <Selo tipo={item.kind} />
        <span className={`text-sm font-medium ${claro ? 'text-white' : 'text-ink'}`}>
          {resposta === 'revelado'
            ? MYTHS_COPY.revealed
            : resposta === item.kind
              ? MYTHS_COPY.correct
              : MYTHS_COPY.wrong}
        </span>
      </span>
      <p className={`mt-3 text-[0.95rem] italic ${claro ? 'text-white/75' : 'text-muted'}`}>“{item.statement}”</p>
      <p className="mt-2 leading-relaxed">{item.explanation}</p>
    </div>
  )

  return (
    <div data-testid="myth-card" className="min-h-[17rem] [perspective:1400px]">
      {reduz ? (
        <div className="grid h-full">
          {frente}
          {verso}
        </div>
      ) : (
        <motion.div
          className="flip grid h-full"
          initial={false}
          animate={{ rotateY: virado ? 180 : 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {frente}
          {verso}
        </motion.div>
      )}
    </div>
  )
}

export function MitoVerdade() {
  const [respostas, setRespostas] = useState<Record<string, Resposta>>({})
  const acertos = MYTHS.filter((m) => respostas[m.id] === m.kind).length
  const tudo = MYTHS.every((m) => respostas[m.id] !== undefined)

  const revelarTodos = () => {
    if (tudo) return
    setRespostas((r) => Object.fromEntries(MYTHS.map((m) => [m.id, r[m.id] ?? ('revelado' as const)])))
  }

  return (
    <Subsecao id="mitos" eyebrow={MYTHS_SECTION.eyebrow} titulo={MYTHS_SECTION.title} intro={MYTHS_SECTION.intro}>
      <div className="flex flex-wrap items-center gap-4">
        <p aria-live="polite" className="text-xl font-medium tracking-[-0.02em]">
          {MYTHS_COPY.score(acertos, MYTHS.length)}
        </p>
        {/* aria-disabled (e não disabled): quem o ativou pelo teclado não perde o foco quando tudo é revelado. */}
        <button
          type="button"
          onClick={revelarTodos}
          aria-disabled={tudo || undefined}
          className={`${BOTAO} px-6 aria-disabled:opacity-60`}
        >
          {MYTHS_COPY.revealAll}
        </button>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {MYTHS.map((m) => (
          <Cartao
            key={m.id}
            item={m}
            resposta={respostas[m.id]}
            onResponder={(r) => setRespostas((prev) => (prev[m.id] ? prev : { ...prev, [m.id]: r }))}
          />
        ))}
      </div>
    </Subsecao>
  )
}
