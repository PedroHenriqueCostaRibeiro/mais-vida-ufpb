import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { site } from './content/site'

const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')
const doc = new DOMParser().parseFromString(html, 'text/html')

describe('index.html', () => {
  it('tem um aviso dentro de #root para quando o JavaScript não roda (visualizador do WhatsApp)', () => {
    const root = doc.getElementById('root')!
    const texto = root.textContent ?? ''
    expect(texto).toMatch(/Mais Vida/)
    expect(texto).toMatch(/Chrome/)
    expect(texto).toMatch(/Safari/)
    expect(texto).toMatch(/\(83\) 3225-6409/)
  })

  it('a meta description é a descrição do site', () => {
    expect(doc.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(site.descricao)
  })

  it('sem handlers inline (on...=), para a CSP não precisar de unsafe-inline', () => {
    expect(html).not.toMatch(/\son[a-z]+\s*=/i)
  })

  it('nenhum script externo: o VLibras entra pelo bundle', () => {
    expect(doc.querySelector('script[src^="http"]')).toBeNull()
  })

  it('sem a marcação antiga do VLibras (div[vw]): desde a v7.12 o script cria o próprio botão', () => {
    expect(doc.querySelector('[vw], [vw-access-button], [vw-plugin-wrapper]')).toBeNull()
  })

  it('o aviso só aparece depois de um atraso (não pisca quando o site carrega)', () => {
    const aviso = doc.getElementById('sem-js')!
    expect(aviso.getAttribute('style') ?? '').toMatch(/animation:[^;]*\ds/)
  })
})
