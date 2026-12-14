import foto from '../../assets/img/rim.webp'
import { site } from '../../content/site'
import { Chip } from '../ui/Chip'

/** Painel 1: modelo anatômico de rim, com o chip "Vida que continua". */
export function PersonPanel() {
  const p = site.hero.painelPessoa
  return (
    <div className="painel painel-pessoa">
      <img src={foto} alt={p.alt} className="painel-pessoa-foto" decoding="async" />
      <Chip className="painel-pessoa-chip">{p.chip}</Chip>
    </div>
  )
}
