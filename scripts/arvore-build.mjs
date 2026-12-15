// Arquivos do build que vão para a gh-pages: tudo em dist/, menos dist/.vite (manifesto, só para o check).
// A publicação grava cada um com `git hash-object --no-filters`, byte a byte, sem passar por autocrlf nem ignores.
import { readdirSync } from 'node:fs'
import { join } from 'node:path'

export function arquivosDoBuild(pasta, prefixo = '') {
  const arquivos = []
  for (const item of readdirSync(join(pasta, prefixo), { withFileTypes: true })) {
    const caminho = prefixo ? `${prefixo}/${item.name}` : item.name
    if (caminho === '.vite') continue
    if (item.isDirectory()) arquivos.push(...arquivosDoBuild(pasta, caminho))
    else arquivos.push(caminho)
  }
  return arquivos.sort()
}
