import {
  Captions,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Hand,
  HeartHandshake,
  Pause,
  Play,
  ShieldCheck,
  Sprout,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useMemo, useReducer, useState } from 'react'
import { useSpeech } from '../../../a11y/useSpeech'
import { STORYBOARD_PLAYER, STORYBOARD_SECTION } from '../../../content/home'
import { STORYBOARD } from '../../../content/storyboard'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { Reveal } from '../../ui/Reveal'
import { Section } from '../../ui/Section'

/** Intervalo do relógio do player (ms). */
const TICK_MS = 200

type State = { index: number; elapsed: number; playing: boolean; ended: boolean }
type Action =
  { type: 'goto'; index: number } | { type: 'play' } | { type: 'pause' } | { type: 'tick'; durations: number[] }

const INITIAL: State = { index: 0, elapsed: 0, playing: false, ended: false }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'goto':
      if (action.index === state.index) return state
      return { ...state, index: action.index, elapsed: 0, ended: false }
    case 'play':
      if (state.ended) return { index: 0, elapsed: 0, playing: true, ended: false }
      return { ...state, playing: true }
    case 'pause':
      return { ...state, playing: false }
    case 'tick': {
      if (!state.playing) return state
      const duration = action.durations[state.index]
      const elapsed = state.elapsed + TICK_MS
      if (elapsed < duration) return { ...state, elapsed }
      if (state.index >= action.durations.length - 1)
        return { ...state, elapsed: duration, playing: false, ended: true }
      return { ...state, index: state.index + 1, elapsed: 0 }
    }
  }
}

/** "m:ss". */
function formatTime(ms: number): string {
  const s = Math.floor(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

const ICONES: Record<string, LucideIcon> = {
  transplante: Sprout,
  'quando-doar': ShieldCheck,
  rim: Droplets,
  familia: HeartHandshake,
}

const botao =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink'

/**
 * Vídeo-roteiro em quatro capítulos: "Assistir" avança sozinho após `durationSec` de cada capítulo
 * (com movimento reduzido não há "Assistir": só Anterior/Próximo e os capítulos); "Narração" lê o capítulo (só com suporte do navegador).
 */
export function VideoRoteiro() {
  const [state, dispatch] = useReducer(reducer, INITIAL)
  const [narracao, setNarracao] = useState(false)
  const { supported, speak, stop } = useSpeech()
  const reduzido = usePrefersReducedMotion()
  const durations = useMemo(() => STORYBOARD.map((c) => c.durationSec * 1000), [])

  const total = STORYBOARD.length
  const chapter = STORYBOARD[state.index]
  const duration = durations[state.index]
  const Icone = ICONES[chapter.id] ?? Play

  // Relógio: só existe enquanto toca e sem movimento reduzido.
  useEffect(() => {
    if (!state.playing || reduzido) return
    const id = window.setInterval(() => dispatch({ type: 'tick', durations }), TICK_MS)
    return () => window.clearInterval(id)
  }, [state.playing, reduzido, durations])

  // Narração: lê o capítulo exibido quando ele muda ou quando é ligada.
  useEffect(() => {
    if (narracao) speak(STORYBOARD[state.index].text)
  }, [narracao, state.index, speak])

  function togglePlay() {
    if (state.playing) {
      dispatch({ type: 'pause' })
      if (narracao) stop()
      return
    }
    dispatch({ type: 'play' })
    if (narracao && !(state.ended && state.index !== 0)) speak(STORYBOARD[state.ended ? 0 : state.index].text)
  }

  function toggleNarracao(on: boolean) {
    setNarracao(on)
    if (!on) stop()
  }

  const goTo = (index: number) => {
    if (index >= 0 && index < total) dispatch({ type: 'goto', index })
  }
  const noInicio = state.index === 0
  const noFim = state.index === total - 1

  return (
    <Section
      id="video-roteiro"
      eyebrow={STORYBOARD_SECTION.eyebrow ?? 'Vídeo-roteiro'}
      titulo={STORYBOARD_SECTION.title}
      intro={STORYBOARD_SECTION.intro}
    >
      <Reveal>
        <div className="overflow-hidden rounded-card bg-[linear-gradient(160deg,var(--color-mint)_0%,#d8efee_48%,var(--color-sky)_100%)] text-ink">
          <div className="px-5 pt-5 pb-7 sm:px-10 sm:pt-8 sm:pb-10">
            {/* Barra de progresso: um segmento por capítulo */}
            <div aria-hidden="true" className="flex gap-1.5">
              {durations.map((d, i) => {
                const fill = i < state.index ? 1 : i === state.index ? Math.min(state.elapsed / d, 1) : 0
                return (
                  <span
                    key={STORYBOARD[i].id}
                    data-progress-segment
                    className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/15"
                  >
                    <span className="block h-full rounded-full bg-ink" style={{ width: `${fill * 100}%` }} />
                  </span>
                )
              })}
            </div>

            <p aria-live="polite" className="sr-only">
              {`Capítulo ${state.index + 1} de ${total}: ${chapter.title}`}
            </p>
            <div className="mt-6 min-h-[22rem] min-w-0 sm:mt-8 sm:min-h-[18rem]">
              <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.08em] uppercase">
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-white/70">
                  <Icone className="size-4" />
                </span>
                <span className="min-w-0">
                  Capítulo {state.index + 1} de {total} · {chapter.label}
                </span>
              </p>
              <h3 className="mt-5 max-w-2xl text-2xl font-medium tracking-[-0.02em] text-balance sm:text-4xl">
                {chapter.title}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">{chapter.text}</p>
              <p className="mt-6 inline-flex max-w-full items-start gap-2 rounded-xl bg-ink px-3 py-2 font-medium text-white">
                <Captions aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                <span className="min-w-0">
                  <span className="sr-only">Legenda: </span>
                  {chapter.caption}
                </span>
              </p>
            </div>
          </div>

          {/* Controles */}
          <div className="flex flex-wrap items-center gap-2 border-t border-ink/10 px-4 py-4 sm:gap-3 sm:px-8">
            <button
              type="button"
              onClick={() => goTo(state.index - 1)}
              aria-disabled={noInicio || undefined}
              className={`${botao} bg-white/70 hover:bg-white aria-disabled:opacity-55`}
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
              Anterior
            </button>
            {!reduzido && (
              <button
                type="button"
                aria-pressed={state.playing}
                onClick={togglePlay}
                className={`${botao} min-w-[8.5rem] bg-ink text-white hover:bg-ink/85`}
              >
                {state.playing ? (
                  <Pause aria-hidden="true" className="size-4" />
                ) : (
                  <Play aria-hidden="true" className="size-4" />
                )}
                {state.playing ? 'Pausar' : 'Assistir'}
              </button>
            )}
            <button
              type="button"
              onClick={() => goTo(state.index + 1)}
              aria-disabled={noFim || undefined}
              className={`${botao} bg-white/70 hover:bg-white aria-disabled:opacity-55`}
            >
              Próximo
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
            {!reduzido && (
              <span className="px-1 text-sm tabular-nums">
                {formatTime(state.elapsed)} / {formatTime(duration)}
              </span>
            )}
            {supported && (
              <label className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full px-3 text-sm font-medium hover:bg-white/50 sm:ml-auto">
                <input
                  type="checkbox"
                  checked={narracao}
                  onChange={(e) => toggleNarracao(e.target.checked)}
                  className="size-5 cursor-pointer accent-ink"
                />
                Narração (pt-BR)
              </label>
            )}
          </div>

          {/* Capítulos */}
          <ol aria-label="Capítulos" className="flex flex-wrap gap-2 px-4 pb-5 sm:px-8">
            {STORYBOARD.map((c, i) => {
              const ativo = i === state.index
              return (
                <li key={c.id} className="min-w-0">
                  <button
                    type="button"
                    aria-current={ativo ? 'step' : undefined}
                    onClick={() => goTo(i)}
                    className={`${botao} ${ativo ? 'bg-ink text-white' : 'bg-white/70 hover:bg-white'}`}
                  >
                    {`${i + 1}. ${c.label}`}
                  </button>
                </li>
              )
            })}
          </ol>

          <p className="flex items-start gap-2.5 border-t border-ink/10 px-4 py-4 text-sm sm:px-8">
            <Hand aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span className="min-w-0">{STORYBOARD_PLAYER.librasNote}</span>
          </p>
        </div>
      </Reveal>
    </Section>
  )
}
