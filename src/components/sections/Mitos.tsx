import { RotateCcw } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { faq } from '../../content/faq'
import { mitos } from '../../content/mitos'
import type { Mito } from '../../content/types'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE } from '../ui/entrada'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { Faq } from './Faq'

type Filtro = 'todos' | Mito['tipo']

function Selo({ tipo }: { tipo: Mito['tipo'] }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold tracking-[0.06em] uppercase ${
        tipo === 'mito' ? 'bg-coral-ink text-white' : 'bg-page text-violet-text'
      }`}
    >
      {mitos.selos[tipo]}
    </span>
  )
}

function Cartao({ item }: { item: Mito }) {
  const reduz = usePrefersReducedMotion()
  const [virado, setVirado] = useState(false)

  const frente = (
    <span
      aria-hidden={virado}
      className="face flex flex-col rounded-[16px] border border-black/10 bg-page p-6 shadow-[0_14px_30px_-24px_rgba(0,0,0,0.45)]"
      hidden={reduz && virado}
    >
      <span aria-hidden="true" className="grid size-9 place-items-center rounded-[10px] bg-coral/15 font-semibold text-coral-ink">
        ?
      </span>
      <span className="mt-4 text-xl leading-snug font-medium tracking-[-0.02em] text-ink">{item.afirmacao}</span>
      <span className="mt-auto pt-6 text-sm font-medium text-muted">{mitos.virar}</span>
    </span>
  )

  const verso = (
    <span
      aria-hidden={!virado}
      hidden={reduz && !virado}
      className={`face flex flex-col rounded-[16px] p-6 ${
        item.tipo === 'mito' ? 'bg-ink text-white' : 'bg-linear-to-br from-lavender-1 to-lavender-2 text-ink'
      } ${reduz ? '' : 'face-verso'}`}
    >
      <span className="flex flex-wrap items-center gap-2">
        <Selo tipo={item.tipo} />
      </span>
      <span className={`mt-3 text-[0.95rem] italic ${item.tipo === 'mito' ? 'text-white/75' : 'text-muted'}`}>
        “{item.afirmacao}”
      </span>
      <span className="mt-2 leading-relaxed">{item.explicacao}</span>
      <span
        className={`mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium ${
          item.tipo === 'mito' ? 'text-white/75' : 'text-muted'
        }`}
      >
        <RotateCcw aria-hidden="true" className="size-4" />
        {mitos.voltar}
      </span>
    </span>
  )

  return (
    <button
      type="button"
      aria-pressed={virado}
      onClick={() => setVirado((v) => !v)}
      className="cartao-mito block h-full w-full rounded-[16px] text-left"
    >
      {reduz ? (
        <span className="grid h-full">
          {frente}
          {verso}
        </span>
      ) : (
        <motion.span
          className="flip grid h-full"
          animate={{ rotateY: virado ? 180 : 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {frente}
          {verso}
        </motion.span>
      )}
    </button>
  )
}

/** Seção 9: Mitos & verdades + perguntas frequentes. */
export function SecaoMitos() {
  return (
    <Section id="mitos" eyebrow={mitos.eyebrow} titulo={mitos.titulo} intro={mitos.intro} tom="cinza">
      <Mitos />
      <div id="duvidas" className="mt-20 scroll-mt-16">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.08em] text-coral-ink uppercase">{faq.eyebrow}</p>
          <h3 className="mt-2 text-[clamp(1.7rem,3.4vw,2.4rem)] leading-tight font-medium tracking-[-0.03em]">
            {faq.titulo}
          </h3>
          <p className="mt-3 text-lg text-muted">{faq.intro}</p>
        </Reveal>
        <div className="mt-8">
          <Faq />
        </div>
      </div>
    </Section>
  )
}

export function Mitos() {
  const reduz = usePrefersReducedMotion()
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const itens = mitos.itens.filter((m) => filtro === 'todos' || m.tipo === filtro)
  const opcoes: Filtro[] = ['todos', 'mito', 'verdade']

  return (
    <div>
      <div role="group" aria-label={mitos.rotuloFiltro} className="flex flex-wrap gap-2">
        {opcoes.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={filtro === o}
            onClick={() => setFiltro(o)}
            className={`inline-flex min-h-11 items-center rounded-full border px-5 font-medium transition-colors ${
              filtro === o ? 'border-ink bg-ink text-white' : 'border-black/15 bg-page text-ink hover:border-black/40'
            }`}
          >
            {mitos.filtros[o]}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {itens.map((m) => (
            <motion.li
              key={m.id}
              layout={!reduz}
              initial={reduz ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduz ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="min-h-[17rem] [perspective:1400px]"
            >
              <Cartao item={m} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}
