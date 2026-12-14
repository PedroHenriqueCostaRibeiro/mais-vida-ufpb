import { MapPin } from 'lucide-react'
import { heroPaineis } from '../../../content/heroPaineis'
import { IMPACT_SECTION, IMPACT_STATS } from '../../../content/home'
import { STATS } from '../../../content/stats'
import { ContadorValor, LinhaFonte } from '../../ui/ContadorValor'
import { Reveal } from '../../ui/Reveal'
import { Section } from '../../ui/Section'

const TONS = [
  { caixa: 'bg-ink text-white', fonte: 'text-white/75', numero: 'text-[clamp(2.4rem,5vw,3.6rem)]' },
  { caixa: 'bg-coral-ink text-white', fonte: 'text-white', numero: 'text-[clamp(2.4rem,5vw,3.6rem)]' },
  { caixa: 'bg-panel text-ink', fonte: 'text-muted', numero: 'text-[clamp(2.2rem,4.4vw,3.2rem)]' },
  { caixa: 'bg-panel text-ink', fonte: 'text-muted', numero: 'text-[clamp(2.2rem,4.4vw,3.2rem)]' },
]

/** "O cenário em números": contadores da fila e o cartão "E na Paraíba?". */
export function CenarioNumeros() {
  const pb = heroPaineis.paraiba
  return (
    <Section
      id="numeros"
      eyebrow={IMPACT_SECTION.eyebrow ?? ''}
      titulo={IMPACT_SECTION.title}
      intro={IMPACT_SECTION.intro}
    >
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {IMPACT_STATS.map((id, i) => {
          const s = STATS[id]
          const tom = TONS[i % TONS.length]
          return (
            <Reveal
              as="li"
              key={id}
              delay={0.06 * i}
              className={`flex min-w-0 flex-col rounded-card p-7 sm:p-8 ${tom.caixa}`}
            >
              <ContadorValor
                valor={s.value}
                casas={s.decimals}
                className={`leading-none font-semibold tracking-[-0.04em] ${tom.numero}`}
              />
              <span className="mt-3 text-[1.05rem] leading-snug">{s.label}</span>
              <span className={`mt-auto pt-6 text-[0.8rem] ${tom.fonte}`}>Fonte: {s.source}</span>
            </Reveal>
          )
        })}
      </ul>

      <Reveal className="mt-3">
        <article
          aria-labelledby="paraiba-titulo"
          className="grid gap-8 rounded-card border border-black/10 bg-linear-to-br from-mint/70 via-page to-sky/70 p-7 sm:p-9 lg:grid-cols-[1fr_2fr] lg:gap-12"
        >
          <div>
            <h3 id="paraiba-titulo" className="flex items-center gap-2 text-2xl font-medium tracking-[-0.03em]">
              <MapPin aria-hidden="true" className="size-6 text-coral-ink" />
              {pb.titulo}
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{pb.intro}</p>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {pb.itens.map((id) => {
              const s = STATS[id]
              return (
                <li key={id} className="flex min-w-0 flex-col border-t border-black/10 pt-4">
                  <ContadorValor
                    valor={s.value}
                    casas={s.decimals}
                    sufixo={s.suffix}
                    className="text-[2.2rem] leading-none font-semibold tracking-[-0.03em]"
                  />
                  <span className="mt-2 leading-snug text-ink">{s.label}</span>
                  <LinhaFonte fonte={s.source} className="mt-1" />
                </li>
              )
            })}
          </ul>
        </article>
      </Reveal>
    </Section>
  )
}
