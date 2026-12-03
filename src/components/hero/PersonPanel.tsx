// Teste: modelo de rim no lugar da foto da senhora (a anterior continua em assets/img/pessoa.webp).
import fotoPadrao from '../../assets/img/rim.webp'
import { site } from '../../content/site'
import { Chip } from '../ui/Chip'

type Props = { foto?: string }

/** Painel 1: pessoa sorrindo, com o chip "Vida que continua". */
export function PersonPanel({ foto = fotoPadrao }: Props) {
  const p = site.hero.painelPessoa
  return (
    <div className="painel painel-pessoa">
      <img src={foto} alt={p.alt} className="painel-pessoa-foto" decoding="async" />
      <Chip className="painel-pessoa-chip">{p.chip}</Chip>
    </div>
  )
}
