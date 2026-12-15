import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { arquivosDoBuild } from './arvore-build.mjs'

let pasta
beforeEach(() => {
  pasta = mkdtempSync(join(tmpdir(), 'mv-build-'))
  mkdirSync(join(pasta, 'assets', 'sub'), { recursive: true })
  mkdirSync(join(pasta, '.vite'))
  for (const f of ['index.html', 'assets/index-A.js', 'assets/sub/x.webp', '.vite/manifest.json', '.algo']) {
    writeFileSync(join(pasta, f), 'x')
  }
})
afterEach(() => rmSync(pasta, { recursive: true, force: true }))

describe('arquivosDoBuild', () => {
  it('lista todos os arquivos com caminho relativo e barra /, menos a pasta .vite', () => {
    expect(arquivosDoBuild(pasta)).toEqual(['.algo', 'assets/index-A.js', 'assets/sub/x.webp', 'index.html'])
  })
})
