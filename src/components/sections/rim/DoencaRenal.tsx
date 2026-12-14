import { Hourglass } from 'lucide-react'
import { KIDNEY, KIDNEY_SECTION } from '../../../content/kidney'
import { Subsecao } from '../../ui/Subsecao'
import { ListenButton } from '../../../a11y/ListenButton'
import { RimFiltro } from './RimFiltro'

/** Doença renal crônica: texto, destaque com o número da fila e o rim-filtro. */
export function DoencaRenal() {
  const [primeiro, segundo, fila] = KIDNEY.ckdParagraphs
  return (
    <Subsecao id="doenca-renal" eyebrow={KIDNEY_SECTION.eyebrow} titulo={KIDNEY_SECTION.title}>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="min-w-0 space-y-5 text-lg leading-relaxed text-pretty text-ink">
          <p>{primeiro}</p>
          <p>{segundo}</p>
          <div className="flex gap-4 rounded-[16px] bg-page p-5 sm:p-6">
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-lavender-2 text-violet-text"
            >
              <Hourglass className="size-6" />
            </span>
            <p className="min-w-0 font-medium">{fila}</p>
          </div>
          <ListenButton text={KIDNEY.ckdParagraphs.join(' ')} label={KIDNEY.listenLabel} />
        </div>
        <RimFiltro />
      </div>
    </Subsecao>
  )
}
