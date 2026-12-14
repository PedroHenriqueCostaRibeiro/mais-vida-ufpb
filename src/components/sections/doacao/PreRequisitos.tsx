import { Brain, Clock, PillBottle, Thermometer } from 'lucide-react'
import { BRAIN_DEATH } from '../../../content/brainDeath'
import { Reveal } from '../../ui/Reveal'

const ICONES = [Brain, Clock, PillBottle, Thermometer]

/** Os 4 requisitos obrigatórios antes do protocolo. */
export function PreRequisitos() {
  return (
    <div>
      <Reveal className="max-w-3xl">
        <h4 className="text-2xl leading-tight font-medium tracking-[-0.03em] text-balance sm:text-3xl">
          {BRAIN_DEATH.prerequisitesHeading}
        </h4>
      </Reveal>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {BRAIN_DEATH.prerequisites.map((p, i) => {
          const Icone = ICONES[i]
          return (
            <Reveal as="li" key={p.title} delay={0.05 * i} className="min-w-0">
              <div className="h-full rounded-[16px] bg-page p-6">
                <span
                  aria-hidden="true"
                  className="grid size-12 place-items-center rounded-[12px] bg-lavender-2 text-violet-text"
                >
                  <Icone className="size-6" />
                </span>
                <h5 className="mt-5 text-lg font-medium tracking-[-0.02em]">{p.title}</h5>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            </Reveal>
          )
        })}
      </ul>
    </div>
  )
}
