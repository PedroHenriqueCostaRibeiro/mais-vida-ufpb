// Copia o build de arquivo único (dist-arquivo/index.html) para entrega/MaisVida.html.
// Uso: npm run entrega (gera o arquivo único, confere e copia)
import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const origem = join('dist-arquivo', 'index.html')
const destinoDir = 'entrega'
const destino = join(destinoDir, 'MaisVida.html')

if (!existsSync(origem)) {
  console.error('ERRO: dist-arquivo/index.html não existe. Rode "npm run build:arquivo" antes.')
  process.exit(1)
}

mkdirSync(destinoDir, { recursive: true })
copyFileSync(origem, destino)
console.log(`OK: ${destino} (${(statSync(destino).size / 1024).toFixed(1)} KB)`)
