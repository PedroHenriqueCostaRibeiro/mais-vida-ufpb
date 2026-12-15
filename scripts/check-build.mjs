// Confere o build. Uso: node scripts/check-build.mjs <web|arquivo-unico>
// - arquivo-unico: dist-arquivo/index.html é um único HTML autocontido. Falha (exit 1) se: houver outro
//   arquivo na pasta; o HTML passar de 6 MB; existir <script src> ou <link href> externo que não seja do
//   VLibras; existir <script type="module" src=...>.
// - web: dist/ em partes; ver conferirWeb() abaixo.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { gravarCarimbo } from './carimbo.mjs'
import { importsEstaticos } from './manifesto.mjs'

// JS da primeira carga do build web. Medido em 14/12/2026: 579.535 bytes; limite = medida + 10%.
const LIMITE_JS_INICIAL = Math.ceil(579535 * 1.1)

const MODO = process.argv[2]
if (MODO !== 'web' && MODO !== 'arquivo-unico') {
  console.error('Uso: node scripts/check-build.mjs <web|arquivo-unico>')
  process.exit(1)
}

if (MODO === 'web') conferirWeb()

/**
 * Build web (dist/), em partes. Falha se: alguma URL de <script src> ou <link href> do index.html não for
 * relativa (./), data: ou #; o termo .docx não for carregado sob demanda; o JS da primeira carga passar do limite.
 */
function conferirWeb() {
  const indice = join('dist', 'index.html')
  const caminhoManifesto = join('dist', '.vite', 'manifest.json')
  if (!existsSync(indice) || !existsSync(caminhoManifesto)) {
    console.error('ERRO: dist/index.html ou dist/.vite/manifest.json não existe. Rode "vite build" antes.')
    process.exit(1)
  }
  const html = readFileSync(indice, 'utf8')
  const manifesto = JSON.parse(readFileSync(caminhoManifesto, 'utf8'))
  const errosWeb = []

  const relativa = (url) => url.startsWith('./') || url.startsWith('data:') || url.startsWith('#')
  for (const m of html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)\s*=\s*["']([^"']*)["']/gi)) {
    if (!relativa(m[1])) errosWeb.push(`URL não relativa no index.html: ${m[1]} (quebra no subcaminho do GitHub Pages)`)
  }

  if (!manifesto['src/lib/consentDocx.ts']?.isDynamicEntry) {
    errosWeb.push('src/lib/consentDocx.ts não é carregado sob demanda (isDynamicEntry)')
  }

  const jsInicial = importsEstaticos(manifesto)
    .map((chave) => manifesto[chave].file)
    .filter((arquivo) => arquivo.endsWith('.js'))
    .reduce((soma, arquivo) => soma + statSync(join('dist', arquivo)).size, 0)
  if (jsInicial > LIMITE_JS_INICIAL) {
    errosWeb.push(
      `JS inicial com ${(jsInicial / 1024).toFixed(1)} KB (limite ${(LIMITE_JS_INICIAL / 1024).toFixed(1)} KB)`,
    )
  }

  if (errosWeb.length) {
    for (const e of errosWeb) console.error('ERRO:', e)
    process.exit(1)
  }
  // aprovado: carimba o build com o commit de origem (o publicar recusa dist/ de outro commit)
  gravarCarimbo('dist')
  console.log(`OK: dist/index.html (build web, JS inicial ${(jsInicial / 1024).toFixed(1)} KB)`)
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
