// Servidor local que aplica os mesmos cabeçalhos de segurança do vercel.json,
// para testar o build com a CSP antes de publicar.
// Uso: node scripts/servir.mjs [--pasta=dist] [--porta=4174] [--relatorio]
//   --relatorio: CSP em modo Report-Only (só avisa no console, não bloqueia)
import { createServer } from 'node:http'
import { readFileSync, statSync } from 'node:fs'
import { extname, join, resolve, sep } from 'node:path'
import { caminhoDoPedido } from './caminho-pedido.mjs'
import { cabecalhosSeguranca } from './seguranca.mjs'

const arg = (nome, padrao) => process.argv.find((a) => a.startsWith(`--${nome}=`))?.split('=')[1] ?? padrao
const pasta = resolve(arg('pasta', 'dist'))
const porta = Number(arg('porta', '4174'))
const relatorio = process.argv.includes('--relatorio')

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json; charset=utf-8',
}

const cabecalhos = cabecalhosSeguranca(readFileSync(join(pasta, 'index.html'), 'utf8'), { relatorio })

createServer((req, res) => {
  for (const { key, value } of cabecalhos) res.setHeader(key, value)
  const caminho = caminhoDoPedido(req.url)
  if (caminho === null) {
    res.writeHead(400).end('Pedido inválido')
    return
  }
  let arquivo = resolve(pasta, `.${caminho}`)
  if (arquivo !== pasta && !arquivo.startsWith(pasta + sep)) {
    res.writeHead(403).end('Proibido')
    return
  }
  try {
    if (statSync(arquivo).isDirectory()) arquivo = join(arquivo, 'index.html')
    const corpo = readFileSync(arquivo)
    res.writeHead(200, { 'Content-Type': TIPOS[extname(arquivo)] ?? 'application/octet-stream' }).end(corpo)
  } catch {
    res.writeHead(404).end('Não encontrado')
  }
}).listen(porta, () => {
  console.log(`Servindo ${pasta} em http://localhost:${porta}${relatorio ? ' (CSP só em relatório)' : ''}`)
})
