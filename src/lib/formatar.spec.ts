import { describe, expect, it } from 'vitest'
import { formatarNumero, formatarPercentual, formatarVariacao } from './formatar'

describe('formatarNumero', () => {
  it('usa ponto como separador de milhar', () => {
    expect(formatarNumero(73877)).toBe('73.877')
    expect(formatarNumero(173408)).toBe('173.408')
  })

  it('usa vírgula decimal com casas fixas', () => {
    expect(formatarNumero(11, 1)).toBe('11,0')
    expect(formatarNumero(20.3, 1)).toBe('20,3')
    expect(formatarNumero(20.2, 1)).toBe('20,2')
  })

  it('arredonda valores intermediários (contadores)', () => {
    expect(formatarNumero(6696.6)).toBe('6.697')
  })
})

describe('formatarVariacao', () => {
  it('mostra o sinal e uma casa decimal', () => {
    expect(formatarVariacao(6697 / 6325 - 1)).toBe('+5,9%')
    expect(formatarVariacao(-0.02)).toBe('-2,0%')
  })

  it('zero sem sinal', () => {
    expect(formatarVariacao(0)).toBe('0,0%')
  })
})

describe('formatarPercentual', () => {
  it('converte a razão em percentual com uma casa por padrão', () => {
    expect(formatarPercentual(38925 / 73877)).toBe('52,7%')
  })

  it('aceita o número de casas', () => {
    expect(formatarPercentual(4200 / 9261, 0)).toBe('45%')
  })
})
