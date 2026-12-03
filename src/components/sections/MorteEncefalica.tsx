import { Check, HeartPulse, Minus, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { morteEncefalica, type EstadoComparado } from '../../content/morteEncefalica'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE } from '../ui/entrada'
import { Reveal } from '../ui/Reveal'

/** Ícone da resposta curta: Sim / Não / parcial. */
function IconeResposta({ curta }: { curta: string }) {
  const c = curta.toLowerCase()
  if (c === 'sim') return <Check aria-hidden="true" className="size-4" />
  if (c === 'não') return <X aria-hidden="true" className="size-4" />
  return <Minus aria-hidden="true" className="size-4" />
}

function Comparador() {
  const reduz = usePrefersReducedMotion()
  const { comparador } = morteEncefalica
  const estados = comparador.estados as EstadoComparado[]
  const [ativo, setAtivo] = useState(0)
  const abasRef = useRef<(HTMLButtonElement | null)[]>([])
  const estado = estados[ativo]

  const selecionar = (i: number) => {
    const n = (i + estados.length) % estados.length
    setAtivo(n)
    abasRef.current[n]?.focus()
  }

  const aoTeclar = (e: KeyboardEvent<HTMLButtonElement>) => {
    const mapa: Record<string, number> = {
      ArrowRight: ativo + 1,
      ArrowDown: ativo + 1,
      ArrowLeft: ativo - 1,
      ArrowUp: ativo - 1,
      Home: 0,
      End: estados.length - 1,
    }
    if (!(e.key in mapa)) return
    e.preventDefault()
    selecionar(mapa[e.key])
  }

  return (
    <div className="rounded-[16px] border border-black/10 bg-page p-2 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.35)]">
      <h4 className="px-4 pt-4 pb-3 text-lg font-medium tracking-[-0.02em]">{comparador.titulo}</h4>
      <div
        role="tablist"
        aria-label={comparador.rotuloAbas}
        className="grid grid-cols-1 gap-1 rounded-[12px] bg-panel p-1 min-[420px]:grid-cols-3"
      >
        {estados.map((e, i) => (
          <button
            key={e.id}
            ref={(el) => {
              abasRef.current[i] = el
            }}
            role="tab"
            id={`aba-${e.id}`}
            type="button"
            aria-selected={ativo === i}
            aria-controls={`painel-${e.id}`}
            tabIndex={ativo === i ? 0 : -1}
            onClick={() => setAtivo(i)}
            onKeyDown={aoTeclar}
            className={`relative min-h-12 rounded-[10px] px-2 py-2 text-[0.9rem] leading-tight font-medium transition-colors sm:text-base ${
              ativo === i ? 'text-white' : 'text-nav-ink hover:bg-white/60'
            }`}
          >
            {ativo === i && (
              <motion.span
                layoutId={reduz ? undefined : 'comparador-aba'}
                className={`absolute inset-0 rounded-[10px] ${i === 0 ? 'bg-ink' : 'bg-violet-text'}`}
                transition={{ duration: 0.35, ease: EASE }}
              />
            )}
            <span className="relative">{e.nome}</span>
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`painel-${estado.id}`}
        aria-labelledby={`aba-${estado.id}`}
        tabIndex={0}
        className="px-4 pt-5 pb-4 outline-none"
      >
        <motion.div
            key={estado.id}
            initial={reduz ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <p className="text-[1.05rem] leading-relaxed text-ink">{estado.resumo}</p>
            <dl className="mt-5 divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {comparador.criterios.map((c) => {
                const r = estado.respostas[c.id]
                const sim = r.curta.toLowerCase() === 'sim'
                const nao = r.curta.toLowerCase() === 'não'
                return (
                  <div key={c.id} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-4">
                    <dt className="font-medium text-ink">{c.pergunta}</dt>
                    <dd className="flex items-start gap-3">
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-sm font-semibold ${
                          sim ? 'bg-ink text-white' : nao ? 'bg-coral-ink text-white' : 'bg-lavender-1 text-violet-text'
                        }`}
                      >
                        <IconeResposta curta={r.curta} />
                        {r.curta}
                      </span>
                      <span className="text-muted">{r.texto}</span>
                    </dd>
                  </div>
                )
              })}
            </dl>
          </motion.div>
      </div>
    </div>
  )
}

export function MorteEncefalica() {
  const m = morteEncefalica
  return (
    <div className="mt-16">
      <h3 className="text-2xl font-medium tracking-[-0.03em] sm:text-3xl">{m.subtitulo}</h3>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-pretty text-muted">{m.intro}</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.4fr] lg:gap-12">
        <Reveal>
          <ul className="space-y-4">
            {m.pontos.map((p, i) => (
              <li key={p} className="flex gap-4 rounded-[16px] bg-page p-5">
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-ink text-sm font-semibold text-white"
                >
                  {i + 1}
                </span>
                <span className="leading-relaxed text-ink">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <Comparador />
        </Reveal>
      </div>

      <Reveal className="mt-8">
        <aside
          aria-labelledby="coracao-titulo"
          className="relative grid gap-6 overflow-hidden rounded-[16px] bg-ink p-7 text-white sm:grid-cols-[auto_1fr] sm:items-center sm:p-10"
        >
          <span aria-hidden="true" className="grid size-16 place-items-center rounded-[14px] bg-coral">
            <HeartPulse className="size-9 text-ink" />
          </span>
          <div>
            <h4 id="coracao-titulo" className="text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
              {m.coracao.titulo}
            </h4>
            <p className="mt-3 max-w-3xl text-[1.05rem] leading-relaxed text-white/85">{m.coracao.texto}</p>
          </div>
        </aside>
      </Reveal>
    </div>
  )
}
