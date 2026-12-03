import { Activity, ShieldCheck } from 'lucide-react'
import { KIDNEY, WEEK_COPY } from '../../../content/mv/kidney'
import { Subsecao } from '../../ui/Subsecao'
import { SemanaHemodialise } from './SemanaHemodialise'

const [CRITERIO, DIALISE, TRANSPLANTE] = KIDNEY.comparisonColumns

/** Hemodiálise × transplante: a semana em grade e a tabela comparativa (cartões no celular). */
export function DialiseTransplante() {
  const linhas = KIDNEY.comparison
  return (
    <Subsecao id="dialise-transplante" titulo={KIDNEY.comparisonTitle} intro={WEEK_COPY.intro}>
      <SemanaHemodialise />

      <div className="mt-10 hidden overflow-hidden rounded-[16px] bg-page md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{KIDNEY.comparisonTitle}</caption>
          <thead>
            <tr>
              <th scope="col" className="w-1/5 p-4 text-sm font-semibold text-muted">
                {CRITERIO}
              </th>
              <th scope="col" className="p-4 text-lg font-medium">
                <span className="inline-flex items-center gap-2">
                  <Activity aria-hidden="true" className="size-5 text-violet-text" />
                  {DIALISE}
                </span>
              </th>
              <th scope="col" data-highlight="true" className="bg-lavender-1 p-4 text-lg font-medium">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck aria-hidden="true" className="size-5 text-coral-ink" />
                  {TRANSPLANTE}
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.08]">
            {linhas.map((l) => (
              <tr key={l.aspect}>
                <th scope="row" className="p-4 align-top font-medium">
                  {l.aspect}
                </th>
                <td className="p-4 align-top leading-relaxed">{l.dialysis}</td>
                <td data-highlight="true" className="bg-lavender-1 p-4 align-top leading-relaxed font-medium">
                  {l.transplant}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 space-y-4 md:hidden">
        {[DIALISE, TRANSPLANTE].map((coluna, c) => (
          <div
            key={coluna}
            data-comparison-card
            className={`min-w-0 rounded-[16px] p-5 ${c === 1 ? 'bg-lavender-1' : 'bg-page'}`}
          >
            <h4 className="text-lg font-medium">{coluna}</h4>
            <dl className="mt-4 space-y-4">
              {linhas.map((l) => (
                <div key={l.aspect}>
                  <dt className="text-sm font-semibold tracking-[0.06em] text-muted uppercase">{l.aspect}</dt>
                  <dd className="mt-1 leading-relaxed">{c === 0 ? l.dialysis : l.transplant}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </Subsecao>
  )
}
