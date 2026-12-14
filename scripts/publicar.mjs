// Publica o build web (dist/, em partes) na Vercel e no GitHub Pages (os dois servem a branch gh-pages).
// Grava um commit na branch gh-pages com o conteúdo de dist/ (menos dist/.vite), o .nojekyll e o vercel.json,
// sem mexer na pasta de trabalho nem no índice do repositório (usa um índice temporário), e envia para o origin.
// O vercel.json traz os cabeçalhos de segurança calculados sobre o build (scripts/seguranca.mjs) e o cache
// longo dos assets: a Vercel os aplica; o GitHub Pages não aceita cabeçalhos.
// Uso: npm run publicar   (guarda + check antes)
//      node scripts/publicar.mjs --simular   (monta a árvore e lista os arquivos; sem commit nem push)
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { verificarPublicacao } from './guarda-publicacao.mjs'
import { vercelJson } from './seguranca.mjs'

const BRANCH = 'gh-pages'
const PASTA = 'dist'
const INDICE_HTML = join(PASTA, 'index.html')
const simular = process.argv.includes('--simular')

const git = (args, input) =>
  execFileSync('git', args, { input, encoding: 'utf8', stdio: ['pipe', 'pipe', 'inherit'] }).trim()

if (!existsSync(INDICE_HTML)) {
  console.error(`ERRO: ${INDICE_HTML} não existe. Rode "npm run check" antes.`)
  process.exit(1)
}

// só da main limpa e igual a origin/main (de novo aqui, caso o script seja rodado direto)
if (!simular) verificarPublicacao()

// árvore: dist/ inteiro (menos .vite), .nojekyll e vercel.json, num índice temporário
const blobNoJekyll = git(['hash-object', '-w', '--stdin'], '')
const blobVercel = git(['hash-object', '-w', '--stdin'], vercelJson(readFileSync(INDICE_HTML, 'utf8')))
const env = { ...process.env, GIT_INDEX_FILE: join(tmpdir(), `mv-indice-${process.pid}`) }
const gitDist = (args) =>
  execFileSync('git', ['--git-dir', resolve('.git'), '--work-tree', '.', ...args], {
    cwd: PASTA,
    env,
    encoding: 'utf8',
  }).trim()

let arvore
try {
  gitDist(['add', '-A', '--', '.', ':!.vite'])
  gitDist(['update-index', '--add', '--cacheinfo', `100644,${blobNoJekyll},.nojekyll`])
  gitDist(['update-index', '--add', '--cacheinfo', `100644,${blobVercel},vercel.json`])
  arvore = gitDist(['write-tree'])
} finally {
  rmSync(env.GIT_INDEX_FILE, { force: true })
}

if (simular) {
  console.log(git(['ls-tree', '-r', '--name-only', arvore]))
  console.log(`(simulação: árvore ${arvore.slice(0, 7)}, nada foi publicado)`)
  process.exit(0)
}

// pai: a gh-pages remota, se já existir
git(['fetch', '--quiet', 'origin'])
let pai = null
try {
  pai = git(['rev-parse', '--verify', '--quiet', `refs/remotes/origin/${BRANCH}`])
} catch {
  pai = null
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
