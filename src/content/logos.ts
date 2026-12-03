import logoCcm from '../assets/logos/ccm.webp'
import logoSbnPb from '../assets/logos/sbn-pb.webp'
import logoUfpb from '../assets/logos/ufpb.webp'

export type Logo = {
  id: string
  /** Texto mostrado no espaço enquanto o arquivo da logo não chega. */
  sigla: string
  alt: string
  /** Arquivo da logo (import de src/assets/logos/). `null` mostra só a sigla. */
  src: string | null
  /** Nome ao lado ou embaixo da imagem, para logos que vieram sem texto (só a partir de 640px). */
  legenda?: { texto: string; posicao: 'lado' | 'abaixo' }
}

// Um espaço por instituição, mostrados no fim do bloco "Sobre" (components/sections/sobre/Instituicoes.tsx).
// Os originais ficam em assets-originais/logos/ e passam por scripts/otimizar-logos.mjs.
export const logos: Logo[] = [
  {
    id: 'ufpb',
    sigla: 'UFPB',
    alt: 'Logo da Universidade Federal da Paraíba (UFPB)',
    src: logoUfpb,
    legenda: { texto: 'UFPB', posicao: 'lado' },
  },
  { id: 'ccm', sigla: 'CCM/UFPB', alt: 'Logo do Centro de Ciências Médicas da UFPB (CCM)', src: logoCcm },
  { id: 'sbn-pb', sigla: 'SBN-PB', alt: 'Logo da Sociedade Paraibana de Nefrologia', src: logoSbnPb },
]
