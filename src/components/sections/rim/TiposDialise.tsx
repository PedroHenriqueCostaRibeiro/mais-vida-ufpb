import { Droplet, House } from 'lucide-react'
import { rim } from '../../../content/rim'
import { Subsecao } from '../../ui/Subsecao'

const ICONES = [Droplet, House]

export function TiposDialise() {
  const { titulo, tipos } = rim.dialise
  return (
    <Subsecao id="tipos-dialise" titulo={titulo}>
      <ul className="grid gap-3 md:grid-cols-2">
        {tipos.map((t, i) => {
          const Icone = ICONES[i] ?? Droplet
          return (
            <li key={t.id} className="flex min-w-0 gap-4 rounded-[16px] bg-page p-5">
              <span
                aria-hidden="true"
                className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-lavender-1 text-violet-text"
              >
                <Icone className="size-6" />
              </span>
              <div className="min-w-0">
                <p className="text-lg font-medium">{t.titulo}</p>
                <p className="mt-1 leading-relaxed text-muted">{t.texto}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </Subsecao>
  )
}
