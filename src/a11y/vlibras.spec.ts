import { afterEach, describe, expect, it, vi } from 'vitest'
import { carregarVLibras } from './vlibras'

const SRC = 'https://vlibras.gov.br/app/vlibras-plugin.js'

afterEach(() => {
  document.querySelectorAll('script').forEach((s) => s.remove())
  Reflect.deleteProperty(window, 'VLibras')
})

describe('carregarVLibras', () => {
  it('acrescenta o script do VLibras uma vez só', () => {
    carregarVLibras()
    carregarVLibras()
    const scripts = document.querySelectorAll(`script[src="${SRC}"]`)
    expect(scripts).toHaveLength(1)
    expect((scripts[0] as HTMLScriptElement).async).toBe(true)
  })

  it('no load, cria o widget apontando para o gov.br', () => {
    const Widget = vi.fn()
    window.VLibras = { Widget }
    carregarVLibras()
    document.querySelector(`script[src="${SRC}"]`)!.dispatchEvent(new Event('load'))
    expect(Widget).toHaveBeenCalledWith('https://vlibras.gov.br/app')
  })

  it('sem window.VLibras, o load não lança erro', () => {
    carregarVLibras()
    const script = document.querySelector(`script[src="${SRC}"]`)!
    expect(() => script.dispatchEvent(new Event('load'))).not.toThrow()
  })
})
