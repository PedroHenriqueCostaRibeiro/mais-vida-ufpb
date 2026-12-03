import { Dna, Droplet, FlaskConical } from 'lucide-react'
import { KIDNEY } from '../../../content/mv/kidney'
import { Subsecao } from '../../ui/Subsecao'

const ICONES = [Droplet, Dna, FlaskConical]

/** Compatibilidade imunológica: ABO → HLA → Prova cruzada. */
export function Compatibilidade() {
  const { title, intro, steps } = KIDNEY.compatibility
  return (
    <Subsecao id="compatibilidade" titulo={title} intro={intro}>
      <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {steps.map((s, i) => {
          const Icone = ICONES[i]
          return (
            <li key={s.title} data-testid="compat-step" className="min-w-0 rounded-[16px] bg-page p-5 sm:p-6">
              <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-ink text-white">
                <Icone className="size-5" />
              </span>
              <p className="mt-4 inline-flex rounded-full bg-lavender-1 px-3 py-1 text-sm font-semibold text-violet-text">
                Etapa {i + 1} · {s.short}
              </p>
              <h4 className="mt-3 text-xl font-medium tracking-[-0.02em] text-balance">{s.title}</h4>
              <p className="mt-2 leading-relaxed text-pretty text-muted">{s.text}</p>
            </li>
          )
        })}
      </ol>
    </Subsecao>
  )
}
