import type { Fonte } from './types'

// Fontes reutilizadas pelos números do site (ver docs/PLANO.md, A6).
export const fontes = {
  rbt2025: {
    rotulo: 'RBT/ABTO 2025',
    ano: 2025,
    url: 'https://site.abto.org.br/wp-content/uploads/2026/05/RBT-2025-Populacao.pdf',
  },
  rbtDez2025: {
    rotulo: 'RBT/ABTO, dez/2025',
    ano: 2025,
    url: 'https://site.abto.org.br/wp-content/uploads/2026/05/RBT-2025-Populacao.pdf',
  },
  rbt2024: {
    rotulo: 'RBT/ABTO 2024',
    ano: 2024,
    url: 'https://site.abto.org.br/wp-content/uploads/2025/05/rbt-n4-2024-populacao.pdf',
  },
  censoSbn2025: {
    rotulo: 'Censo Brasileiro de Diálise, SBN 2025',
    ano: 2025,
  },
  abtoNews2025: {
    rotulo: 'ABTO News nº 9/2025',
    ano: 2025,
    url: 'https://site.abto.org.br/wp-content/uploads/2025/10/ABTO-News-N9_2025-setembro.pdf',
  },
} satisfies Record<string, Fonte>
