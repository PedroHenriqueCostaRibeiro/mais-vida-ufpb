import { Landmark, ListChecks, Scale, type LucideIcon } from 'lucide-react'
import { ListenButton } from '../../../a11y/ListenButton'
import { BRAZIL_LISTEN_LABEL, BRAZIL_SECTION, BRAZIL_SPEECH, BRAZIL_SYSTEM } from '../../../content/mv/brazil'
import { Reveal } from '../../ui/Reveal'

const ICONES: Record<string, LucideIcon> = {
  'snt-sus': Landmark,
  'fila-unica': ListChecks,
  'lei-10211': Scale,
}

/** Os 3 pilares do sistema brasileiro, com leitura em voz alta. Alvo do atalho `#como-funciona`. */
export function SistemaBrasil() {
  return (
    <div id="como-funciona" tabIndex={-1} aria-labelledby="como-funciona-titulo" role="group" className="scroll-mt-16 outline-none">
      <Reveal className="max-w-3xl">
        <p className="flex items-center gap-2 text-sm font-semibold tracking-[0.08em] text-coral-ink uppercase">
          <span aria-hidden="true" className="inline-block size-2 bg-coral" />
          {BRAZIL_SECTION.eyebrow}
        </p>
        <h4 id="como-funciona-titulo" className="mt-3 text-2xl leading-tight font-medium tracking-[-0.03em] text-balance sm:text-3xl">
          {BRAZIL_SECTION.title}
        </h4>
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">{BRAZIL_SYSTEM.intro}</p>
        <ListenButton text={BRAZIL_SPEECH} label={BRAZIL_LISTEN_LABEL} className="mt-5" />
      </Reveal>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {BRAZIL_SYSTEM.items.map((item, i) => {
          const Icone = ICONES[item.id] ?? Landmark
          return (
            <Reveal as="li" key={item.id} delay={0.05 * i} className="min-w-0">
              <div className="h-full rounded-[16px] bg-page p-6 sm:p-7">
                <span aria-hidden="true" className="grid size-12 place-items-center rounded-[12px] bg-lavender-2 text-violet-text">
                  <Icone className="size-6" />
                </span>
                <p className="mt-5 inline-block rounded-full bg-lavender-1 px-3 py-1 text-sm font-semibold text-violet-text">
                  {item.badge}
                </p>
                <h5 className="mt-3 text-lg leading-snug font-medium tracking-[-0.02em] text-balance">{item.title}</h5>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-pretty text-muted">{item.text}</p>
              </div>
            </Reveal>
          )
        })}
      </ul>
    </div>
  )
}
