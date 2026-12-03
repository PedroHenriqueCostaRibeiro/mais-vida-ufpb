import { Star } from 'lucide-react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { sobreElio } from '../../../content/sobreElio'
import { gravarLocal, lerLocal } from '../../../lib/storage'

const CHAVE = 'mv:avaliacao'
const ESTRELAS = [1, 2, 3, 4, 5]

function notaValida(v: unknown): number {
  return typeof v === 'number' && Number.isInteger(v) && v >= 1 && v <= 5 ? v : 0
}

/** Avaliação por estrelas, salva só neste aparelho (funciona em memória se não houver armazenamento). */
export function Avaliacao() {
  const a = sobreElio.avaliacao
  const [nota, setNota] = useState(() => notaValida(lerLocal<unknown>(CHAVE, 0)))
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const escolher = (n: number, focar = false) => {
    const v = Math.min(5, Math.max(1, n))
    setNota(v)
    gravarLocal(CHAVE, v)
    if (focar) refs.current[v - 1]?.focus()
  }

  const aoTeclar = (e: KeyboardEvent<HTMLButtonElement>, n: number) => {
    const mapa: Record<string, number> = { ArrowRight: n + 1, ArrowUp: n + 1, ArrowLeft: n - 1, ArrowDown: n - 1, Home: 1, End: 5 }
    if (!(e.key in mapa)) return
    e.preventDefault()
    escolher(mapa[e.key], true)
  }

  return (
    <div className="rounded-[16px] bg-ink p-5 text-white sm:p-9">
      <h3 className="text-2xl font-medium tracking-[-0.03em]">{a.titulo}</h3>
      <p className="mt-2 text-white/80">{a.intro}</p>
      <p id="avaliacao-pergunta" className="mt-6 font-medium">
        {a.pergunta}
      </p>
      <div role="radiogroup" aria-labelledby="avaliacao-pergunta" className="mt-3 flex flex-wrap gap-1">
        {ESTRELAS.map((n) => {
          const marcada = n <= nota
          return (
            <button
              key={n}
              ref={(el) => {
                refs.current[n - 1] = el
              }}
              type="button"
              role="radio"
              aria-checked={nota === n}
              aria-label={a.estrela.replace('{n}', String(n))}
              tabIndex={nota === n || (nota === 0 && n === 1) ? 0 : -1}
              onClick={() => escolher(n)}
              onKeyDown={(e) => aoTeclar(e, n)}
              className="grid size-11 place-items-center sm:size-12 rounded-[12px] transition-transform hover:scale-110 focus-visible:outline-white"
            >
              <Star
                aria-hidden="true"
                className={`size-8 transition-colors ${marcada ? 'fill-coral text-coral' : 'fill-transparent text-white/50'}`}
              />
            </button>
          )
        })}
      </div>
      <p role="status" aria-live="polite" className="mt-3 min-h-6 text-white/85">
        {nota ? a.obrigado.replace('{n}', String(nota)) : a.semNota}
      </p>
    </div>
  )
}
