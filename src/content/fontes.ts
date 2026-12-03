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
} satisfies Record<string, Fonte>
