import { expect, test } from 'vitest'
import { formatNumber, formatPercent } from './format'
import { normalizeText } from './normalize'

test('formata no padrão brasileiro', () => {
  expect(formatNumber(73877)).toBe('73.877')
  expect(formatNumber(20.2, 1)).toBe('20,2')
  expect(formatPercent(38925 / 73877)).toBe('52,7%')
  expect(normalizeText('  Velório CARTÓRIO ')).toBe('velorio cartorio')
})
