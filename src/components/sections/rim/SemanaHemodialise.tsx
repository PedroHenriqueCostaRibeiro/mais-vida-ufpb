import { CalendarCheck, Clock } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { DIALYSIS_SCHEDULE, WEEK_COPY, WEEK_DAYS, type WeekDayId } from '../../../content/kidney'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { EASE } from '../../ui/entrada'
import { SegmentedToggle, abaId, painelId } from '../../ui/SegmentedToggle'

type Modo = 'hemodialise' | 'transplante'
const OPCOES: { id: Modo; label: string }[] = [
  { id: 'hemodialise', label: WEEK_COPY.dialysisLabel },
  { id: 'transplante', label: WEEK_COPY.transplantLabel },
]
const DIAS_SESSAO: readonly WeekDayId[] = DIALYSIS_SCHEDULE.days

/** Posição ilustrativa do bloco na faixa de 24 h do dia (a sessão começa às 7 h). */
const ESTILO_SESSAO = {
  top: `${(7 / 24) * 100}%`,
  height: `${(DIALYSIS_SCHEDULE.hoursPerSession / 24) * 100}%`,
}
const BLOCO =
  'absolute inset-x-1 flex items-center justify-center rounded-lg bg-violet-text text-xs leading-none font-bold text-white sm:inset-x-2'

/** Semana em 7 colunas (Seg…Dom) com hemodiálise × transplante. A grade é visual; a frase com os dias é para leitores de tela. */
export function SemanaHemodialise() {
  const idBase = useId()
  const reduz = usePrefersReducedMotion()
  const [modo, setModo] = useState<Modo>('hemodialise')
  const dialise = modo === 'hemodialise'
  const Icone = dialise ? Clock : CalendarCheck

  return (
    <div className="rounded-[16px] bg-page p-4 sm:p-8">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <h4 className="text-xl font-medium tracking-[-0.02em] sm:text-2xl">{WEEK_COPY.title}</h4>
        <SegmentedToggle
          idBase={idBase}
          label={WEEK_COPY.toggleLabel}
          options={OPCOES}
          value={modo}
          onChange={setModo}
        />
      </div>
      <div
        role="tabpanel"
        id={painelId(idBase)}
        aria-labelledby={abaId(idBase, modo)}
        tabIndex={0}
        className="mt-8 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <p className="sr-only">{dialise ? WEEK_COPY.dialysisDays : WEEK_COPY.transplantDays}</p>
        <div className="overflow-x-auto">
          <div className="min-w-[560px]">
            <ol aria-hidden="true" className="grid grid-cols-7 gap-3">
              {WEEK_DAYS.map((dia) => {
                const ordem = DIAS_SESSAO.indexOf(dia.id)
                const sessao = dialise && ordem >= 0
                return (
                  <li key={dia.id} className="flex min-w-0 flex-col items-center gap-2">
                    <span className="text-sm font-semibold text-muted">{dia.short}</span>
                    <div
                      className={`relative h-56 w-full overflow-hidden rounded-xl transition-colors duration-500 ${
                        dialise ? 'bg-panel' : 'bg-mint'
                      }`}
                    >
                      <span className="absolute inset-x-0 top-1/4 border-t border-dashed border-black/20" />
                      <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-black/20" />
                      <span className="absolute inset-x-0 top-3/4 border-t border-dashed border-black/20" />
                      {reduz ? (
                        sessao && (
                          <div data-session="" className={BLOCO} style={ESTILO_SESSAO}>
                            {WEEK_COPY.sessionLabel}
                          </div>
                        )
                      ) : (
                        <AnimatePresence>
                          {sessao && (
                            <motion.div
                              key="sessao"
                              data-session=""
                              className={`${BLOCO} origin-top`}
                              style={ESTILO_SESSAO}
                              initial={{ scaleY: 0, opacity: 0 }}
                              animate={{
                                scaleY: 1,
                                opacity: 1,
                                transition: { delay: ordem * 0.14, duration: 0.5, ease: EASE },
                              }}
                              exit={{ scaleY: 0, opacity: 0, transition: { duration: 0.3 } }}
                            >
                              {WEEK_COPY.sessionLabel}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
        <p aria-live="polite" className="mt-8 flex min-h-14 items-center gap-4">
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-lavender-2 text-violet-text"
          >
            <Icone className="size-5" />
          </span>
          <span className="min-w-0 text-lg leading-snug font-medium text-balance wrap-break-word sm:text-2xl">
            {dialise ? WEEK_COPY.dialysisSummary : WEEK_COPY.transplantSummary}
          </span>
        </p>
        <p className="mt-4 text-sm text-muted">{WEEK_COPY.note}</p>
      </div>
    </div>
  )
}
