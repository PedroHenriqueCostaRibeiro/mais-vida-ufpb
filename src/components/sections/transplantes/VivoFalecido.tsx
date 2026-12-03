import { useState } from 'react'
import { DONOR_TYPES, DONOR_TYPES_SECTION } from '../../../content/mv/organs'
import { SegmentedToggle } from '../../ui/SegmentedToggle'
import { Subsecao } from '../../ui/Subsecao'

type Tipo = keyof typeof DONOR_TYPES
const ORDEM: Tipo[] = ['living', 'deceased']

/** Doador vivo × falecido: só o painel ativo fica na árvore. */
export function VivoFalecido() {
  const [tipo, setTipo] = useState<Tipo>('living')
  const d = DONOR_TYPES[tipo]
  return (
    <Subsecao id="vivo-falecido" titulo={DONOR_TYPES_SECTION.title} intro={DONOR_TYPES_SECTION.intro}>
      <SegmentedToggle
        label={DONOR_TYPES_SECTION.title}
        options={ORDEM.map((t) => ({ id: t, label: DONOR_TYPES[t].label }))}
        value={tipo}
        onChange={setTipo}
      />
      <div role="tabpanel" aria-label={d.label} className="mt-6 min-w-0 rounded-[16px] bg-panel p-6 sm:p-8">
        <h4 className="text-2xl font-medium tracking-[-0.02em] text-balance">{d.title}</h4>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-pretty text-muted">{d.text}</p>
        <p className="mt-5 inline-flex rounded-full bg-lavender-2 px-4 py-2 text-base font-medium text-violet-text">
          {d.highlight}
        </p>
      </div>
    </Subsecao>
  )
}
