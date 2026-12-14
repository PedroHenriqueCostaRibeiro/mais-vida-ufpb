import { expect, test } from 'vitest'
import { highlightSegments } from './highlight'

const marked = (t: string, q: string) =>
  highlightSegments(t, q)
    .filter((s) => s.match)
    .map((s) => s.text)

test('destaca sem considerar acentos nem caixa e devolve o texto original', () => {
  expect(marked('O velório é normal', 'velorio')).toEqual(['velório'])
  expect(marked('CARTÓRIO e cartorio', 'Cartório')).toEqual(['CARTÓRIO', 'cartorio'])
  expect(
    highlightSegments('O velório é normal', 'velorio')
      .map((s) => s.text)
      .join(''),
  ).toBe('O velório é normal')
})
test('várias palavras, sobreposição e consulta vazia', () => {
  expect(marked('rim e rins', 'rim rins')).toEqual(['rim', 'rins'])
  expect(marked('abcabc', 'abc bca')).toEqual(['abcabc'])
  expect(highlightSegments('texto', '  ')).toEqual([{ text: 'texto', match: false }])
  expect(marked('texto', 'xyz')).toEqual([])
})
