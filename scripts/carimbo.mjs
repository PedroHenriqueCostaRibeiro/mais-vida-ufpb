// Carimbo do build web: de qual commit o dist/ saiu e se a árvore estava sem mudanças pendentes.
// O check-build (modo web) grava o carimbo depois de aprovar o build; o publicar só aceita um dist/ do HEAD atual.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const ARQUIVO = join('.vite', 'carimbo.json')
const git = (args) => execFileSync('git', args, { encoding: 'utf8' }).trim()

export function gravarCarimbo(pasta) {
  const carimbo = { head: git(['rev-parse', 'HEAD']), limpo: git(['status', '--porcelain']) === '' }
  writeFileSync(join(pasta, ARQUIVO), JSON.stringify(carimbo) + '\n')
}

export function lerCarimbo(pasta) {
  const caminho = join(pasta, ARQUIVO)
  return existsSync(caminho) ? JSON.parse(readFileSync(caminho, 'utf8')) : null
}

export function errosDoCarimbo(carimbo, head) {
  if (!carimbo) return ['dist/ sem carimbo: rode "npm run check" (ou use "npm run publicar").']
  const erros = []
  if (carimbo.head !== head) {
    erros.push(`dist/ foi gerado em ${carimbo.head.slice(0, 7)}, mas o HEAD é ${head.slice(0, 7)}: refaça o build.`)
  }
  if (!carimbo.limpo) erros.push('dist/ foi gerado com mudanças não commitadas: refaça o build com a árvore limpa.')
  return erros
}
