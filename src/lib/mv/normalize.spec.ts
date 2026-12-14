import { expect, test } from 'vitest'
import { normalizeText } from './normalize'

test('tira acentos, caixa e espaços das pontas', () => {
  expect(normalizeText('  Velório CARTÓRIO ')).toBe('velorio cartorio')
})
