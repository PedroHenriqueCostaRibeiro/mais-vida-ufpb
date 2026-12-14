import { describe, expect, it } from 'vitest'
import { cabecalhosSeguranca, hashesDeScriptsInline, politicaCsp, vercelJson } from './seguranca.mjs'

const html = '<script>alert(1)</script><script type="module" src="./a.js"></script>'
const HASH = "'sha256-bhHHL3z2vDgxUt0W3dWQOrprscmda2Y5pLsLg4GF+pI='"

describe('hashesDeScriptsInline', () => {
  it('calcula o sha256 só dos scripts sem src', () => {
    expect(hashesDeScriptsInline(html)).toEqual([HASH])
  })
})

describe('politicaCsp', () => {
  it('libera scripts inline por hash, sem unsafe-inline', () => {
    expect(politicaCsp(html)).toContain(`script-src 'self' ${HASH} https://vlibras.gov.br`)
    expect(politicaCsp(html)).not.toMatch(/script-src[^;]*'unsafe-inline'/)
  })

  it('proíbe o site dentro de frames', () => {
    expect(politicaCsp(html)).toContain("frame-ancestors 'none'")
  })
})

describe('cabecalhosSeguranca', () => {
  it('a CSP vem primeiro, em modo de aplicação ou de relatório', () => {
    expect(cabecalhosSeguranca(html)[0].key).toBe('Content-Security-Policy')
    expect(cabecalhosSeguranca(html, { relatorio: true })[0].key).toBe('Content-Security-Policy-Report-Only')
  })

  it('traz os outros cabeçalhos de segurança', () => {
    expect(cabecalhosSeguranca(html).map((c) => c.key)).toEqual(
      expect.arrayContaining(['X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy', 'X-Frame-Options']),
    )
  })
})

describe('vercelJson', () => {
  it('aplica os cabeçalhos a todas as rotas', () => {
    expect(JSON.parse(vercelJson(html)).headers[0].source).toBe('/(.*)')
  })
})
