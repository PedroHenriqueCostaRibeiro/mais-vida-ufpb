import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { AVISO_CARREGANDO, ATRASO_WEB, avisoSemJsWeb } from './avisoSemJs'

const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')
const web = avisoSemJsWeb(html)
const ler = (h: string) => new DOMParser().parseFromString(h, 'text/html')

describe('avisoSemJsWeb (só no build web)', () => {
  it('troca a instrução do WhatsApp por um aviso de carregamento', () => {
    const texto = ler(web).getElementById('sem-js')!.textContent ?? ''
    expect(texto).toContain(AVISO_CARREGANDO)
    expect(texto).not.toMatch(/Este aplicativo|Abra o arquivo/)
  })

  it('mantém o nome do site e os telefones', () => {
    const texto = ler(web).getElementById('sem-js')!.textContent ?? ''
    expect(texto).toMatch(/Mais Vida/)
    expect(texto).toMatch(/\(83\) 3225-6409/)
  })

  it(`espera ${ATRASO_WEB} antes de mostrar o aviso, para não aparecer enquanto o JS baixa numa rede lenta`, () => {
    expect(ler(web).getElementById('sem-js')!.getAttribute('style')).toContain(`linear ${ATRASO_WEB} both`)
  })

  it('o resto do HTML não muda', () => {
    const semAviso = (h: string) => {
      const d = ler(h)
      d.getElementById('sem-js')!.remove()
      return d.documentElement.outerHTML
    }
    expect(semAviso(web)).toBe(semAviso(html))
  })

  it('falha alto se o aviso não for achado (index.html mudou)', () => {
    expect(() => avisoSemJsWeb('<div id="root"></div>')).toThrow()
  })
})
