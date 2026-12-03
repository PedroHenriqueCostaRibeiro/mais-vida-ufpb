import { ListenButton } from '../../../a11y/ListenButton'
import { BRAIN_DEATH, BRAIN_DEATH_SECTION } from '../../../content/mv/brainDeath'
import { Reveal } from '../../ui/Reveal'
import { TabelaComparativa } from './TabelaComparativa'
import { TracadosEncefalo } from './TracadosEncefalo'

/** Definição de morte encefálica (termos-chave em negrito), traçados ilustrativos e tabela comparativa. */
export function Conceito() {
  return (
    <div>
      <Reveal className="max-w-3xl">
        <p className="flex items-center gap-2 text-sm font-semibold tracking-[0.08em] text-coral-ink uppercase">
          <span aria-hidden="true" className="inline-block size-2 bg-coral" />
          {BRAIN_DEATH_SECTION.eyebrow}
        </p>
        <h4 className="mt-3 text-2xl leading-tight font-medium tracking-[-0.03em] text-balance sm:text-3xl">
          {BRAIN_DEATH_SECTION.title}
        </h4>
      </Reveal>
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal className="min-w-0">
          <p className="text-2xl leading-relaxed text-pretty text-ink sm:text-3xl">
            {BRAIN_DEATH.definitionSegments.map((s, i) =>
              s.strong ? (
                <strong key={i} className="font-semibold text-violet-text">
                  {s.text}
                </strong>
              ) : (
                <span key={i}>{s.text}</span>
              ),
            )}
          </p>
          <ListenButton text={BRAIN_DEATH.definition} label={BRAIN_DEATH.listenLabel} className="mt-6" />
        </Reveal>
        <Reveal delay={0.08} className="min-w-0">
          <TracadosEncefalo className="rounded-[16px] bg-page p-6 sm:p-8" />
        </Reveal>
      </div>

      <div className="mt-14">
        <Reveal className="max-w-3xl">
          <h4 className="text-2xl leading-tight font-medium tracking-[-0.03em] text-balance sm:text-3xl">
            {BRAIN_DEATH.comparisonTitle}
          </h4>
          <p className="mt-3 text-lg leading-relaxed text-pretty text-muted">{BRAIN_DEATH.comparisonNote}</p>
        </Reveal>
        <Reveal className="mt-8">
          <TabelaComparativa />
        </Reveal>
      </div>
    </div>
  )
}
