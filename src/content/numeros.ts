import { fontes } from './fontes'
import { transplantesRim, recusaFamiliar } from './heroPaineis'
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

const dialise: Numero = {
  id: 'dialise',
  valor: 173408,
  rotulo: 'pessoas fazem diálise no Brasil',
  fonte: fontes.censoSbn2025,
}

export const numeros = {
  eyebrow: 'Em números',
  titulo: 'Números que importam',
  intro:
    'Por trás de cada número há uma pessoa e uma família. Os dados abaixo mostram por que falar sobre doação faz diferença.',

  destaques: [filaTotal, filaRim, transplantesRim, recusaFamiliar, dialise],

  rotuloFonte: 'Fonte:',
}
