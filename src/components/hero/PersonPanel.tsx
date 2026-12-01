import { site } from '../../content/site'
import { Chip } from '../ui/Chip'
import { CELULAS_CORACAO } from '../ui/PixelHeart'

type Props = { foto?: string }

/** Painel 1: pessoa sorrindo sobre o gradiente menta → céu, com o chip "Vida que continua". */
export function PersonPanel({ foto }: Props) {
  const p = site.hero.painelPessoa
  return (
    <div className="painel painel-pessoa">
      {foto ? (
        <img src={foto} alt={p.alt} className="painel-pessoa-foto" />
      ) : (
        <svg aria-hidden="true" viewBox="0 0 7 6" className="painel-pessoa-coracao">
          {CELULAS_CORACAO.map(({ col, lin }) => (
            <rect key={`${col}-${lin}`} x={col + 0.12} y={lin + 0.12} width={0.76} height={0.76} rx={0.1} />
          ))}
        </svg>
      )}
      <Chip className="painel-pessoa-chip">{p.chip}</Chip>
    </div>
  )
}
