import { describe, expect, it } from 'vitest'
import { formatarNumero } from './formatar'

describe('formatarNumero', () => {
  it('usa ponto como separador de milhar', () => {
    expect(formatarNumero(73877)).toBe('73.877')
    expect(formatarNumero(173408)).toBe('173.408')
  })

  it('usa vírgula decimal com casas fixas', () => {
    expect(formatarNumero(11, 1)).toBe('11,0')
    expect(formatarNumero(20.3, 1)).toBe('20,3')
  })

  it('arredonda valores intermediários (contadores)', () => {
    expect(formatarNumero(6696.6)).toBe('6.697')
  })
})
