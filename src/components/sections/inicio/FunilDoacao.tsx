import { motion } from 'motion/react'
import { FUNNEL_ITEMS, FUNNEL_SCALE, FUNNEL_SECTION } from '../../../content/home'
import { STATS } from '../../../content/stats'
import type { StatId } from '../../../content/types'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { formatarNumero, formatarPercentual } from '../../../lib/formatar'
import { ContadorValor } from '../../ui/ContadorValor'
import { EASE } from '../../ui/entrada'
import { Reveal } from '../../ui/Reveal'
import { Section } from '../../ui/Section'

/** Cor de cada barra e do marcador (decorativas: rótulo e número sempre em texto). */
const CORES: Record<string, { barra: string; ponto: string }> = {
  familyInterviews2024: { barra: 'bg-violet', ponto: 'bg-violet' },
  familyRefusals2024: { barra: 'bg-coral', ponto: 'bg-coral' },
  effectiveDonors2024: { barra: 'bg-ink', ponto: 'bg-ink' },
  medicalContraindications2024: { barra: 'bg-lavender-2', ponto: 'bg-lavender-2' },
  cardiacArrestLosses2024: { barra: 'bg-muted', ponto: 'bg-muted' },
}
const COR_PADRAO = { barra: 'bg-muted', ponto: 'bg-muted' }

const TOTAL = STATS.potentialDonors2024.value

type Item = (typeof FUNNEL_ITEMS)[number]

function frase(item: Item): string {
  const valor = STATS[item.statId].value
  return `${formatarNumero(valor)} ${item.label} (${formatarPercentual(valor / STATS[item.base as StatId].value, 0)} ${item.baseLabel})`
}

function Barra({ razao, indice, className }: { razao: number; indice: number; className: string }) {
  const reduz = usePrefersReducedMotion()
  const largura = `${(razao * 100).toFixed(2)}%`
  const classes = `h-full origin-left rounded-full ${className}`
  if (reduz) return <div data-barra="" className={classes} style={{ width: largura }} />
  return (
    <motion.div
      data-barra=""
      className={classes}
      style={{ width: largura }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.1, ease: EASE, delay: 0.15 + indice * 0.12 }}
    />
  )
}

/**
 * Funil da doação: uma barra por etapa, com largura proporcional aos potenciais doadores notificados.
 * O gráfico é visual (aria-hidden); a lista abaixo traz cada número em frase completa.
 */
export function FunilDoacao() {
  return (
    <Section
      id="funil"
      eyebrow={FUNNEL_SECTION.eyebrow ?? ''}
      titulo={FUNNEL_SECTION.title}
      intro={FUNNEL_SECTION.intro}
      tom="cinza"
    >
      <Reveal>
        <div aria-hidden="true" className="min-w-0 rounded-card bg-page p-5 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-dashed border-black/15 pb-5">
            <p className="text-sm font-semibold text-ink">
              <span className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{formatarNumero(TOTAL)}</span>{' '}
              <span className="text-muted">= {formatarPercentual(1, 0)}</span>
            </p>
            <p className="text-sm text-muted">{FUNNEL_SCALE.label}</p>
          </div>
          <div className="mt-6 space-y-5 sm:space-y-6">
            {FUNNEL_ITEMS.map((item, i) => {
              const valor = STATS[item.statId].value
              const cor = CORES[item.statId] ?? COR_PADRAO
              return (
                <div
                  key={item.statId}
                  className="grid gap-2 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-center sm:gap-6"
                >
                  <div className="flex min-w-0 items-baseline justify-between gap-3 sm:block">
                    <span className="block text-sm font-medium text-ink">{item.shortLabel}</span>
                    <span className="block text-xl font-semibold tracking-[-0.02em] sm:mt-0.5 sm:text-2xl">
                      <ContadorValor valor={valor} />
                    </span>
                  </div>
                  <div className="h-4 overflow-hidden rounded-full bg-panel sm:h-5">
                    <Barra razao={valor / TOTAL} indice={i} className={cor.barra} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Reveal>

      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {FUNNEL_ITEMS.map((item, i) => {
          const cor = CORES[item.statId] ?? COR_PADRAO
          const recusa = item.statId === 'familyRefusals2024'
          return (
            <Reveal
              as="li"
              key={item.statId}
              delay={0.05 * i}
              className={`flex min-w-0 items-start gap-3 rounded-card p-4 text-sm leading-relaxed sm:text-base ${
                recusa ? 'bg-page font-semibold text-ink ring-1 ring-coral-ink/40' : 'bg-page text-ink'
              }`}
            >
              <span aria-hidden="true" className={`mt-[0.45em] size-2.5 shrink-0 rounded-full ${cor.ponto}`} />
              <span>{frase(item)}</span>
            </Reveal>
          )
        })}
      </ul>
      <p className="mt-4 text-xs text-muted">{FUNNEL_SCALE.source}</p>
    </Section>
  )
}
