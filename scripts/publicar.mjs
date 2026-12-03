// Publica o build único (dist/index.html) na Vercel e no GitHub Pages
// (os dois servem a branch gh-pages).
// Grava um commit na branch gh-pages contendo só index.html e .nojekyll
// (sem mexer na pasta de trabalho) e envia para o origin.
// Uso: npm run publicar   (roda o check antes)
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'

const BRANCH = 'gh-pages'
const ARQUIVO = 'dist/index.html'

const git = (args, input) =>
  execFileSync('git', args, { input, encoding: 'utf8', stdio: ['pipe', 'pipe', 'inherit'] }).trim()

if (!existsSync(ARQUIVO)) {
  console.error(`ERRO: ${ARQUIVO} não existe. Rode "npm run check" antes.`)
  process.exit(1)
}

// blobs do site
const blobSite = git(['hash-object', '-w', ARQUIVO])
const blobNoJekyll = git(['hash-object', '-w', '--stdin'], '')
const arvore = git(
  ['mktree'],
  `100644 blob ${blobNoJekyll}\t.nojekyll\n100644 blob ${blobSite}\tindex.html\n`,
)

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
