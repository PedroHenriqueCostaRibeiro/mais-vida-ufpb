import { describe, expect, it } from 'vitest'
import type { PerguntaFaq } from '../content/types'
import { filtrarFaq, normalizar } from './busca'

const itens: PerguntaFaq[] = [
  { id: 'a', pergunta: 'Como doar um órgão?', resposta: 'Converse com a família.' },
  { id: 'b', pergunta: 'Quanto tempo dura o rim?', resposta: 'Varia.', tags: ['transplante'] },
  { id: 'c', pergunta: 'O velório atrasa?', resposta: 'Não.', tags: ['Remédio'] },
]

describe('normalizar', () => {
  it('remove acentos, caixa e espaços das pontas', () => {
    expect(normalizar('  Órgão  REMÉDIO ç ')).toBe('orgao remedio c')
  })
})

describe('filtrarFaq', () => {
  it('encontra "órgão" buscando "orgao"', () => {
    expect(filtrarFaq(itens, 'orgao').map((i) => i.id)).toEqual(['a'])
  })

  it('devolve todos com consulta vazia ou só espaços', () => {
    expect(filtrarFaq(itens, '')).toHaveLength(3)
    expect(filtrarFaq(itens, '   ')).toHaveLength(3)
  })

  it('busca também nas tags', () => {
    expect(filtrarFaq(itens, 'transplante').map((i) => i.id)).toEqual(['b'])
    expect(filtrarFaq(itens, 'remedio').map((i) => i.id)).toEqual(['c'])
  })

  it('busca na resposta e exige todas as palavras', () => {
    expect(filtrarFaq(itens, 'familia converse').map((i) => i.id)).toEqual(['a'])
    expect(filtrarFaq(itens, 'familia velorio')).toEqual([])
  })
})
