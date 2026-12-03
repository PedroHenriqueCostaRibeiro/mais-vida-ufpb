import { BRAIN_DEATH } from '../../../content/mv/brainDeath'

const DESTAQUE = 0 // a coluna da Morte Encefálica (a primeira comparada)

/** Tabela (md+) e um cartão <dl> por coluna (abaixo de md). A coluna ME é destacada; o nome dela no cabeçalho a identifica sem depender da cor. */
export function TabelaComparativa() {
  const [rotuloCriterio, ...colunas] = BRAIN_DEATH.comparison.columns
  const linhas = BRAIN_DEATH.comparison.rows
  return (
    <>
      <div className="hidden overflow-hidden rounded-[16px] border border-black/10 bg-page md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr>
              <th scope="col" className="w-1/5 p-4 text-sm font-semibold text-muted">
                {rotuloCriterio}
              </th>
              {colunas.map((c, i) => (
                <th
                  key={c}
                  scope="col"
                  data-highlight={i === DESTAQUE ? 'true' : undefined}
                  className={`p-4 text-base font-semibold ${i === DESTAQUE ? 'bg-lavender-1 text-violet-text' : 'text-ink'}`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {linhas.map((l) => (
              <tr key={l.criterion} className="border-t border-black/10">
                <th scope="row" className="p-4 align-top text-sm font-semibold text-ink">
                  {l.criterion}
                </th>
                {l.values.map((v, i) => (
                  <td
                    key={i}
                    data-highlight={i === DESTAQUE ? 'true' : undefined}
                    className={`p-4 align-top text-sm leading-relaxed text-ink ${i === DESTAQUE ? 'bg-lavender-1/60 font-medium' : ''}`}
                  >
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-4 md:hidden">
        {colunas.map((c, ci) => (
          <div
            key={c}
            data-comparison-card
            data-highlight={ci === DESTAQUE ? 'true' : undefined}
            className={`min-w-0 rounded-[16px] p-5 ${ci === DESTAQUE ? 'bg-lavender-1 ring-2 ring-violet-text/40' : 'border border-black/10 bg-page'}`}
          >
            <h5 className="text-lg font-medium tracking-[-0.02em] text-ink">{c}</h5>
            <dl className="mt-4 space-y-4">
              {linhas.map((l) => (
                <div key={l.criterion}>
                  <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{l.criterion}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink">{l.values[ci]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  )
}
