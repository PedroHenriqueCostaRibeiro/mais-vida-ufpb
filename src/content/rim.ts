import type { StatId } from './mv/types'
import type { Bloco } from './types'

export const rim = {
  dialise: {
    titulo: 'Os tipos de diálise',
    tipos: [
      {
        id: 'hemodialise',
        titulo: 'Hemodiálise',
        texto: 'Uma máquina filtra o sangue numa clínica. Em geral, são sessões de cerca de 4 horas, 3 vezes por semana.',
      },
      {
        id: 'peritoneal',
        titulo: 'Diálise peritoneal',
        texto:
          'Feita em casa, todos os dias. Usa a membrana que reveste a barriga por dentro (peritônio) como filtro.',
      },
    ] satisfies Bloco[],
  },

  doadores: {
    titulo: 'De onde vieram os rins transplantados em 2025',
    itens: ['kidneyTransplantsDeceased2025', 'kidneyTransplantsLiving2025'] satisfies StatId[],
  },
}
