// Copia o build único (dist/index.html) para entrega/MaisVida.html.
// Uso: npm run check && node scripts/entrega.mjs
import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const origem = join('dist', 'index.html')
const destinoDir = 'entrega'
const destino = join(destinoDir, 'MaisVida.html')

if (!existsSync(origem)) {
  console.error('ERRO: dist/index.html não existe. Rode "npm run check" antes.')
  process.exit(1)
}

mkdirSync(destinoDir, { recursive: true })
copyFileSync(origem, destino)
console.log(`OK: ${destino} (${(statSync(destino).size / 1024).toFixed(1)} KB)`)
