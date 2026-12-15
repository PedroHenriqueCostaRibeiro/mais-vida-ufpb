// Publica o build web (dist/, em partes) na Vercel e no GitHub Pages (os dois servem a branch gh-pages).
// Grava um commit na branch gh-pages com o conteúdo de dist/ (menos dist/.vite), o .nojekyll e o vercel.json,
// sem mexer na pasta de trabalho nem no índice do repositório (usa um índice temporário), e envia para o origin.
// Os arquivos entram byte a byte (hash-object --no-filters): autocrlf, .gitattributes e ignores não mexem neles.
// Mantém os assets que a publicação anterior usava (scripts/assets-vivos.mjs), para abas já abertas e páginas em
// cache continuarem achando os chunks delas.
// O vercel.json traz os cabeçalhos de segurança calculados sobre o build (scripts/seguranca.mjs) e o cache
// longo dos assets: a Vercel os aplica; o GitHub Pages não aceita cabeçalhos.
// Uso: npm run publicar   (guarda + check antes)
//      node scripts/publicar.mjs --simular   (monta a árvore e lista os arquivos; sem commit nem push)
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { arquivosDoBuild } from './arvore-build.mjs'
import { assetsParaManter } from './assets-vivos.mjs'
import { errosDoCarimbo, lerCarimbo } from './carimbo.mjs'
import { verificarPublicacao } from './guarda-publicacao.mjs'
import { vercelJson } from './seguranca.mjs'

const BRANCH = 'gh-pages'
const PASTA = 'dist'
const INDICE_HTML = join(PASTA, 'index.html')
const simular = process.argv.includes('--simular')

const git = (args, input) =>
  execFileSync('git', args, {
    input,
    encoding: 'utf8',
    stdio: ['pipe', 'pipe', 'inherit'],
    maxBuffer: 64 * 2 ** 20,
  }).trim()

if (!existsSync(INDICE_HTML)) {
  console.error(`ERRO: ${INDICE_HTML} não existe. Rode "npm run check" antes.`)
  process.exit(1)
}

// só da main limpa e igual a origin/main (de novo aqui, caso o script seja rodado direto)
if (!simular) verificarPublicacao()

// e só um dist/ gerado (e aprovado pelo check) a partir deste commit, com a árvore limpa
const errosCarimbo = errosDoCarimbo(lerCarimbo(PASTA), git(['rev-parse', 'HEAD']))
if (!simular && errosCarimbo.length) {
  for (const e of errosCarimbo) console.error('ERRO:', e)
  process.exit(1)
}

// pai: a gh-pages remota, se já existir (na simulação, a cópia local dela, sem fetch)
if (!simular) git(['fetch', '--quiet', 'origin'])
let pai = null
try {
  pai = git(['rev-parse', '--verify', '--quiet', `refs/remotes/origin/${BRANCH}`])
} catch {
  pai = null
}

// assets da publicação anterior: modo, blob e caminho de cada um
const assetsDoPai = new Map()
if (pai) {
  for (const linha of git(['ls-tree', '-r', pai, '--', 'assets']).split('\n').filter(Boolean)) {
    const [info, caminho] = linha.split('\t')
    const [modo, , blob] = info.split(' ')
    assetsDoPai.set(caminho, { modo, blob })
  }
}
const lerDoPai = (caminho) => {
  if (caminho !== 'index.html' && !assetsDoPai.has(caminho)) return undefined
  try {
    return git(['show', `${pai}:${caminho}`])
  } catch {
    return undefined
  }
}

// árvore: dist/ inteiro (menos .vite), os assets mantidos da publicação anterior, .nojekyll e vercel.json,
// num índice temporário
const novos = arquivosDoBuild(PASTA)
const blobsNovos = git(
  ['hash-object', '-w', '--no-filters', '--stdin-paths'],
  novos.map((caminho) => resolve(PASTA, caminho)).join('\n'),
).split('\n')
const mantidos = assetsParaManter([...assetsDoPai.keys()], lerDoPai, novos)
const entradas = [
  ...novos.map((caminho, i) => `100644 ${blobsNovos[i]}\t${caminho}`),
  ...mantidos.map((caminho) => `${assetsDoPai.get(caminho).modo} ${assetsDoPai.get(caminho).blob}\t${caminho}`),
  `100644 ${git(['hash-object', '-w', '--stdin'], '')}\t.nojekyll`,
  `100644 ${git(['hash-object', '-w', '--stdin'], vercelJson(readFileSync(INDICE_HTML, 'utf8')))}\tvercel.json`,
]

const env = { ...process.env, GIT_INDEX_FILE: join(tmpdir(), `mv-indice-${process.pid}`) }
let arvore
try {
  execFileSync('git', ['update-index', '--add', '--index-info'], { env, input: entradas.join('\n') + '\n' })
  arvore = execFileSync('git', ['write-tree'], { env, encoding: 'utf8' }).trim()
} finally {
  rmSync(env.GIT_INDEX_FILE, { force: true })
}
const total = git(['ls-tree', '-r', '--name-only', arvore]).split('\n').length
if (blobsNovos.length !== novos.length || total !== entradas.length) {
  console.error(`ERRO: a árvore tem ${total} arquivos; esperado ${entradas.length} (${novos.length} do dist/).`)
  process.exit(1)
}

if (simular) {
  console.log(git(['ls-tree', '-r', '--name-only', arvore]))
  console.log(`(simulação: árvore ${arvore.slice(0, 7)}, nada foi publicado)`)
  process.exit(0)
}

if (pai && git(['rev-parse', `${pai}^{tree}`]) === arvore) {
  console.log('Nada mudou desde a última publicação.')
  process.exit(0)
}

const origem = git(['rev-parse', '--short', 'HEAD'])
const mensagem = `publica site (build de ${origem})`
const commit = git(['commit-tree', arvore, ...(pai ? ['-p', pai] : []), '-m', mensagem])

git(['push', '--quiet', 'origin', `${commit}:refs/heads/${BRANCH}`])
console.log(`OK: publicado em ${BRANCH} (${commit.slice(0, 7)})`)
console.log('Site: https://maisvida-ufpb.vercel.app/ (atualiza em ~1 min)')
