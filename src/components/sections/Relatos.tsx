import { ChevronDown, Info } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { relatos } from '../../content/relatos'
import type { Orgao, Relato } from '../../content/types'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE } from '../ui/entrada'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const TONS: Record<Orgao, string> = {
  rim: 'from-mint to-[#b5e6cf]',
  coracao: 'from-[#ffd9d3] to-[#ffb3a7]',
  figado: 'from-[#fdecc8] to-[#f8d58f]',
  cornea: 'from-sky to-[#b7d3f5]',
  'familia-doadora': 'from-lavender-1 to-[#cfc3fb]',
}

function CartaoRelato({ relato }: { relato: Relato }) {
  const reduz = usePrefersReducedMotion()
  const [aberto, setAberto] = useState(false)
  const [primeiro, ...resto] = relato.paragrafos
  const painelId = `relato-${relato.id}`

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[16px] border border-black/10 bg-page">
      <div className={`relative h-40 bg-linear-to-br ${TONS[relato.orgao]}`}>
        {relato.foto ? (
          <img src={relato.foto} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <span aria-hidden="true" className="absolute bottom-4 left-5 text-6xl font-semibold tracking-[-0.05em] text-ink/15">
            {relato.nome.charAt(0)}
          </span>
        )}
        <span className="absolute top-4 left-4 rounded-full bg-page/90 px-3 py-1 text-sm font-medium text-ink">
          {relatos.orgaos[relato.orgao]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl leading-snug font-medium tracking-[-0.02em]">{relato.titulo}</h3>
        <p className="mt-1 text-[0.95rem] text-muted">
          {relato.nome}, {relato.idade} {relatos.anos} · {relato.cidade}
        </p>
        <p className="mt-4 leading-relaxed text-ink">{primeiro}</p>
        <AnimatePresence initial={false}>
          {aberto && (
            <motion.ol
              id={painelId}
              initial={reduz ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduz ? { opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="overflow-hidden"
            >
              {resto.map((p, i) => (
                <li key={i} className="relative mt-3 border-l-2 border-coral/50 pl-4 leading-relaxed text-ink">
                  {p}
                </li>
              ))}
            </motion.ol>
          )}
        </AnimatePresence>
        <button
          type="button"
          aria-expanded={aberto}
          aria-controls={painelId}
          onClick={() => setAberto((a) => !a)}
          className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-4 font-medium text-coral-ink underline-offset-4 hover:underline"
        >
          {aberto ? relatos.lerMenos : relatos.lerMais}
          <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${aberto ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </article>
  )
}

export function Relatos() {
  const reduz = usePrefersReducedMotion()
  const [filtro, setFiltro] = useState<Orgao | 'todos'>('todos')
  const opcoes: (Orgao | 'todos')[] = ['todos', ...(Object.keys(relatos.orgaos) as Orgao[])]
  const itens = relatos.itens.filter((r) => filtro === 'todos' || r.orgao === filtro)

  return (
    <Section id="relatos" eyebrow={relatos.eyebrow} titulo={relatos.titulo} intro={relatos.intro}>
      <Reveal>
        <p className="inline-flex items-start gap-2 rounded-[12px] bg-lavender-1 px-4 py-3 text-[0.95rem] font-medium text-violet-text">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          {relatos.aviso}
        </p>
      </Reveal>

      <div role="group" aria-label={relatos.rotuloFiltro} className="mt-6 flex flex-wrap gap-2">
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
            {o === 'todos' ? relatos.todos : relatos.orgaos[o]}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {itens.map((r) => (
            <motion.li
              key={r.id}
              layout={!reduz}
              initial={reduz ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduz ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <CartaoRelato relato={r} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </Section>
  )
}
