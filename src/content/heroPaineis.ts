import type { StatId } from './mv/types'

// Cartão "E na Paraíba?": os números vêm de STATS (src/content/mv/stats.ts).
export const heroPaineis = {
  paraiba: {
    titulo: 'E na Paraíba?',
    intro: 'O estado ainda tem menos doadores que a média do país. A boa notícia: informação e conversa em família ajudam a mudar isso.',
    itens: [
      'pbEffectiveDonorsPmp2025',
      'pbFamilyRefusalRate2025',
      'pbKidneyTransplants2025',
      'pbKidneyWaitingList2025',
    ] satisfies StatId[],
  },
}
