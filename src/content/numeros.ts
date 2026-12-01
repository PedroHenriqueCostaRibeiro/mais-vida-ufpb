import { fontes } from './fontes'
import type { Numero } from './types'

const filaTotal: Numero = {
  id: 'fila-total',
  valor: 73877,
  rotulo: 'pessoas na fila por um órgão ou córnea',
  fonte: fontes.rbtDez2025,
}

const filaRim: Numero = {
  id: 'fila-rim',
  valor: 38925,
  rotulo: 'delas aguardam um rim',
  fonte: fontes.rbtDez2025,
}

const transplantesRim: Numero = {
  id: 'transplantes-rim',
  valor: 6697,
  rotulo: 'transplantes de rim em 2025 — recorde no Brasil',
  fonte: fontes.rbt2025,
}

const recusaFamiliar: Numero = {
  id: 'recusa-familiar',
  valor: 45,
  sufixo: '%',
  rotulo: 'das famílias recusaram a doação em 2025 (4.200 de 9.261 entrevistas)',
  fonte: fontes.rbt2025,
}

const dialise: Numero = {
  id: 'dialise',
  valor: 173408,
  rotulo: 'pessoas fazem diálise no Brasil',
  fonte: fontes.censoSbn2025,
}

const ateOitoVidas: Numero = {
  id: 'ate-8-vidas',
  valor: 8,
  rotulo: 'vidas podem ser salvas por um único doador',
  fonte: fontes.abtoNews2025,
}

export const numeros = {
  eyebrow: 'Em números',
  titulo: 'Números que importam',
  intro:
    'Por trás de cada número há uma pessoa e uma família. Os dados abaixo mostram por que falar sobre doação faz diferença.',

  destaques: [filaTotal, filaRim, transplantesRim, recusaFamiliar, dialise],

  // usados nos painéis do hero
  hero: { transplantesRim, recusaFamiliar, ateOitoVidas },

  paraiba: {
    titulo: 'E na Paraíba?',
    intro: 'O estado ainda tem menos doadores que a média do país. A boa notícia: informação e conversa em família ajudam a mudar isso.',
    itens: [
      {
        id: 'pb-doadores',
        valor: 11,
        casas: 1,
        rotulo: 'doadores por milhão de habitantes (Brasil: 20,3)',
        fonte: fontes.rbt2025,
      },
      {
        id: 'pb-recusa',
        valor: 49,
        sufixo: '%',
        rotulo: 'de recusa familiar nas entrevistas',
        fonte: fontes.rbt2025,
      },
      {
        id: 'pb-transplantes-rim',
        valor: 8,
        rotulo: 'transplantes de rim feitos no estado em 2025',
        fonte: fontes.rbt2025,
      },
      {
        id: 'pb-fila-rim',
        valor: 132,
        rotulo: 'pessoas na fila do rim no estado',
        fonte: fontes.rbtDez2025,
      },
    ] satisfies Numero[],
  },

  rotuloFonte: 'Fonte:',
}
