import { describe, expect, it } from 'vitest'
import { assetsParaManter, assetsVivos } from './assets-vivos.mjs'

// árvore publicada antes: index.html -> index.js -> (consentDocx.js -> dist.js), rim.webp; index.css -> inter.woff2
// velho.js ficou de uma publicação mais antiga e ninguém mais o referencia
const anterior = {
  'index.html': '<script type="module" src="./assets/index-A.js"></script><link href="./assets/index-A.css">',
  'assets/index-A.js': 'import("./consentDocx-A.js"); const r = "rim-A.webp"',
  'assets/consentDocx-A.js': 'import { x } from "./dist-A.js"; import "./index-A.js"',
  'assets/dist-A.js': 'export const x = 1',
  'assets/index-A.css': '@font-face { src: url(./inter-A.woff2) }',
  'assets/inter-A.woff2': '\u0000binario',
  'assets/rim-A.webp': '\u0000binario',
  'assets/velho-Z.js': 'import "./index-Z.js"',
}
const ler = (caminho) => anterior[caminho]
const nomes = Object.keys(anterior).filter((c) => c.startsWith('assets/'))

describe('assetsVivos', () => {
  it('segue as referências a partir do index.html, inclusive dentro de JS e CSS', () => {
    expect([...assetsVivos(nomes, ler)].sort()).toEqual([
      'assets/consentDocx-A.js',
      'assets/dist-A.js',
      'assets/index-A.css',
      'assets/index-A.js',
      'assets/inter-A.woff2',
      'assets/rim-A.webp',
    ])
  })

  it('deixa de fora o que só uma publicação mais antiga usava', () => {
    expect(assetsVivos(nomes, ler).has('assets/velho-Z.js')).toBe(false)
  })

  it('sem index.html não há nada vivo', () => {
    expect(assetsVivos(nomes, () => undefined).size).toBe(0)
  })
})

describe('assetsParaManter', () => {
  it('mantém os vivos da publicação anterior que o build novo não tem', () => {
    const novos = ['assets/index-B.js', 'assets/index-A.css', 'assets/inter-A.woff2', 'assets/rim-A.webp']
    expect(assetsParaManter(nomes, ler, novos).sort()).toEqual([
      'assets/consentDocx-A.js',
      'assets/dist-A.js',
      'assets/index-A.js',
    ])
  })

  it('republicar o mesmo build não acrescenta nada', () => {
    const iguais = [...assetsVivos(nomes, ler)]
    expect(assetsParaManter(nomes, ler, iguais)).toEqual([])
  })
})
