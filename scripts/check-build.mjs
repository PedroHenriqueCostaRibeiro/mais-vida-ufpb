// Confere o build. Uso: node scripts/check-build.mjs <web|arquivo-unico>
// - arquivo-unico: dist-arquivo/index.html é um único HTML autocontido. Falha (exit 1) se: houver outro
//   arquivo na pasta; o HTML passar de 6 MB; existir <script src> ou <link href> externo que não seja do
//   VLibras; existir <script type="module" src=...>.
// - web: dist/index.html existe (as conferências do build em partes vêm em scripts/manifesto.mjs).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const MODO = process.argv[2]
if (MODO !== 'web' && MODO !== 'arquivo-unico') {
  console.error('Uso: node scripts/check-build.mjs <web|arquivo-unico>')
  process.exit(1)
}

if (MODO === 'web') {
  if (!existsSync(join('dist', 'index.html'))) {
    console.error('ERRO: dist/index.html não foi gerado. Rode "vite build" antes.')
    process.exit(1)
  }
  console.log('OK: dist/index.html (build web)')
  process.exit(0)
}

const DIST = 'dist-arquivo'
const LIMITE = 6 * 1024 * 1024
const PERMITIDO = 'https://vlibras.gov.br'
const erros = []

function listar(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name)
    return e.isDirectory() ? listar(p) : [p]
  })
}

let arquivos
try {
  arquivos = listar(DIST).map((p) => relative(DIST, p).split(sep).join('/'))
} catch {
  console.error('ERRO: dist-arquivo/ não existe. Rode "npm run build:arquivo" antes.')
  process.exit(1)
}

const extras = arquivos.filter((a) => a !== 'index.html')
if (!arquivos.includes('index.html')) erros.push('dist-arquivo/index.html não foi gerado')
if (extras.length) erros.push(`arquivos extras em dist-arquivo/: ${extras.join(', ')}`)

let tamanho = 0
if (arquivos.includes('index.html')) {
  const caminho = join(DIST, 'index.html')
  tamanho = statSync(caminho).size
  if (tamanho > LIMITE) erros.push(`index.html tem ${(tamanho / 1024 / 1024).toFixed(2)} MB (limite 6 MB)`)

  const html = readFileSync(caminho, 'utf8')
  const externoOk = (url) => url.startsWith(PERMITIDO) || url.startsWith('data:') || url.startsWith('#')

  for (const m of html.matchAll(/<script\b[^>]*?\bsrc\s*=\s*["']([^"']*)["']/gi)) {
    if (!externoOk(m[1])) erros.push(`<script src="${m[1]}"> externo não permitido`)
  }
  for (const m of html.matchAll(/<link\b[^>]*?\bhref\s*=\s*["']([^"']*)["']/gi)) {
    if (!externoOk(m[1])) erros.push(`<link href="${m[1]}"> externo não permitido`)
  }
  if (/<script\b[^>]*\btype\s*=\s*["']module["'][^>]*\bsrc\s*=/i.test(html)) {
    erros.push('existe <script type="module" src=...> (JS não foi embutido)')
  }
}

if (erros.length) {
  for (const e of erros) console.error('ERRO:', e)
  process.exit(1)
}

const kb = tamanho / 1024
console.log(`OK: dist-arquivo/index.html (${kb > 1024 ? (kb / 1024).toFixed(2) + ' MB' : kb.toFixed(1) + ' KB'})`)
