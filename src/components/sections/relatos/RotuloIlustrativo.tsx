import { Info } from 'lucide-react'
import { DISCLAIMERS } from '../../../content/mv/site'

/** Aviso de que relatos e cartas são ilustrativos (nos relatos e nas cartas de gratidão). */
export function RotuloIlustrativo() {
  return (
    <p className="inline-flex max-w-full items-start gap-2 rounded-[12px] bg-lavender-1 px-4 py-3 text-[0.95rem] font-medium text-violet-text">
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <span className="min-w-0">{DISCLAIMERS.storiesLabel}</span>
    </p>
  )
}
