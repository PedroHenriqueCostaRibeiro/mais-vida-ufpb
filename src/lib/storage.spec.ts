import { afterEach, describe, expect, it, vi } from 'vitest'
import { apagarLocal, gravarLocal, lerLocal } from './storage'

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
})

describe('lerLocal / gravarLocal', () => {
  it('grava e lê um valor JSON', () => {
    gravarLocal('mv:teste', { a: 1 })
    expect(lerLocal('mv:teste', null)).toEqual({ a: 1 })
  })

  it('devolve o padrão quando a chave não existe', () => {
    expect(lerLocal('mv:inexistente', 7)).toBe(7)
  })

  it('devolve o padrão com JSON inválido', () => {
    localStorage.setItem('mv:quebrado', '{não é json')
    expect(lerLocal('mv:quebrado', 'padrão')).toBe('padrão')
  })

  it('não lança quando getItem e setItem lançam erro', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('cota')
    })
    expect(lerLocal('x', 1)).toBe(1)
    expect(() => gravarLocal('x', 2)).not.toThrow()
  })

  it('não lança quando o próprio acesso a localStorage lança erro', () => {
    const original = Object.getOwnPropertyDescriptor(window, 'localStorage')!
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new DOMException('negado', 'SecurityError')
      },
    })
    try {
      expect(lerLocal('x', 'p')).toBe('p')
      expect(() => gravarLocal('x', 'v')).not.toThrow()
    } finally {
      Object.defineProperty(window, 'localStorage', original)
    }
  })
})

describe('apagarLocal', () => {
  it('remove a chave', () => {
    localStorage.setItem('mv:avaliacao', '3')
    apagarLocal('mv:avaliacao')
    expect(localStorage.getItem('mv:avaliacao')).toBeNull()
  })

  it('não lança quando o próprio acesso a localStorage lança erro', () => {
    const original = Object.getOwnPropertyDescriptor(window, 'localStorage')!
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new DOMException('negado', 'SecurityError')
      },
    })
    try {
      expect(() => apagarLocal('mv:avaliacao')).not.toThrow()
    } finally {
      Object.defineProperty(window, 'localStorage', original)
    }
  })
})
