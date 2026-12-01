import { describe, expect, it } from 'vitest'
import type { PerguntaQuiz } from '../content/types'
import { contarAcertos, faixaResultado } from './quiz'

const p = (id: string, correta: 0 | 1 | 2): PerguntaQuiz => ({
  id,
  enunciado: id,
  opcoes: ['a', 'b', 'c'],
  correta,
  explicacao: '',
})

describe('contarAcertos', () => {
  it('conta só as respostas iguais à correta e ignora null', () => {
    const perguntas = [p('1', 0), p('2', 1), p('3', 2), p('4', 0)]
    expect(contarAcertos(perguntas, [0, null, 2, 1])).toBe(2)
    expect(contarAcertos(perguntas, [null, null, null, null])).toBe(0)
  })
})

describe('faixaResultado', () => {
  it('≥ 80% é "Mandou bem!"', () => {
    expect(faixaResultado(7, 8).titulo).toBe('Mandou bem!')
    expect(faixaResultado(8, 8).titulo).toBe('Mandou bem!')
  })

  it('≥ 50% é "Quase lá!"', () => {
    expect(faixaResultado(4, 8).titulo).toBe('Quase lá!')
    expect(faixaResultado(6, 8).titulo).toBe('Quase lá!')
  })

  it('abaixo de 50% é "Bora revisar?"', () => {
    expect(faixaResultado(1, 8).titulo).toBe('Bora revisar?')
    expect(faixaResultado(0, 8).titulo).toBe('Bora revisar?')
  })

  it('traz um texto junto com o título', () => {
    expect(faixaResultado(7, 8).texto.length).toBeGreaterThan(10)
  })
})
