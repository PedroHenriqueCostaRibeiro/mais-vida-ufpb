// Guarda de publicação: só publica da main, sem mudanças pendentes e igual a origin/main.
// Uso direto: node scripts/guarda-publicacao.mjs (sai com código 1 e "ERRO: ..." se não puder publicar).
// O scripts/publicar.mjs também chama verificarPublicacao() antes de montar a árvore.
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

/** Lista os motivos que impedem a publicação (vazia = pode publicar). */
export function errosDePublicacao({ branch, status, head, origemMain }) {
  const erros = []
  if (branch !== 'main') erros.push(`Publique a partir da main (branch atual: ${branch}).`)
  if (status.trim()) erros.push(`Há mudanças não commitadas:\n${status.trimEnd()}`)
  if (origemMain === null) erros.push('origin/main não existe: faça push da main antes de publicar.')
  else if (origemMain !== head)
    erros.push('A main local é diferente de origin/main: faça push ou pull antes de publicar.')
  return erros
}

const git = (args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })

function lerEstado() {
  git(['fetch', '--quiet', 'origin'])
  let origemMain = null
  try {
    origemMain = git(['rev-parse', '--verify', '--quiet', 'refs/remotes/origin/main']).trim() || null
  } catch {
    origemMain = null
  }
  return {
    branch: git(['rev-parse', '--abbrev-ref', 'HEAD']).trim(),
    status: git(['status', '--porcelain']),
    head: git(['rev-parse', 'HEAD']).trim(),
    origemMain,
  }
}

/** Lê o estado do git e encerra o processo com código 1 se não puder publicar. */
export function verificarPublicacao() {
  const erros = errosDePublicacao(lerEstado())
  if (erros.length === 0) return
  for (const e of erros) console.error(`ERRO: ${e}`)
  process.exit(1)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) verificarPublicacao()
